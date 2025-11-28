const { ObjectId } = require("mongodb");

const PostModel = require("../models/PostModel");
const UserModel = require("../models/UserModel");
const redis = require("../config/redis");
const { timeAgo } = require("../helpers/timeAgo");

const typeDefs = `#graphql
  type Post {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    comments: [Comment]
    likes: [Like]
    createdAt: String
    updatedAt: String
    authorDetail: Author
    timeAgo: String
  }

  type Author {
    _id: ID
    username: String
    name: String
    avatarUrl: String
  }

  type Comment {
    content: String
    username: String
    createdAt: String
    updatedAt: String
    avatarUrl: String
  }

  type Like {
    _id: ID
    username: String
    createdAt: String
    updatedAt: String
    avatarUrl: String
  }

  type LikeView {
    likes: [Like]
    userLike: [Author]

  }

  type Query {
    getAllPost: [Post]

    getPostById(id: ID): Post 

    getViewLikes(id: ID): LikeView
  }

  type Mutation {
    createPost (content: String, tags: [String], imgUrl: String): String

    commentPost (postId: ID, content: String): String

    likePost (postId: ID): String
  }
`;

const resolvers = {
  Query: {
    getAllPost: async (_, __, { auth }) => {
      // check authentication
      auth();

      // impletement caching with redis
      const cachedPosts = await redis.get("posts");
      if (cachedPosts) {
        return JSON.parse(cachedPosts);
      }

      // get all posts
      let posts = await PostModel.findAll();
      posts = posts.map((el) => {
        el.createdAt = el.createdAt.toISOString();
        el.updatedAt = el.updatedAt.toISOString();
        el.timeAgo = timeAgo(new Date(el.createdAt));
        return el;
      });

      await redis.set("posts", JSON.stringify(posts));

      // validate posts
      if (!posts || posts.length === 0) {
        throw new Error("no posts available");
      }

      return posts;
    },

    getPostById: async (_, { id }, { auth }) => {
      // check authentication
      auth();

      // validate id
      if (!id) {
        throw new Error("post id is required");
      }

      // get post by id
      let post = await PostModel.findById(id);
      post.createdAt = post.createdAt.toISOString();
      post.updatedAt = post.updatedAt.toISOString();
      post.timeAgo = timeAgo(new Date(post.createdAt));
      post.comments = post.comments.map((el) => {
        el.createdAt = el.createdAt.toISOString();
        el.updatedAt = el.updatedAt.toISOString();
        return el;
      });

      // validate post
      if (!post) {
        throw new Error("post not found");
      }

      return post;
    },

    getViewLikes: async (_, { id }, { auth }) => {
      // check authentication
      auth();

      // validate id
      if (!id) {
        throw new Error("post id is required");
      }

      const post = await PostModel.getViewLikes(id);

      if (!post) {
        throw new Error("post not found");
      }
      return post;
    },
  },

  Mutation: {
    createPost: async (_, args, { auth }) => {
      // check authentication
      const { userId } = auth();

      const { content, tags, imgUrl } = args;
      // validation content
      if (!content || content.trim() === "") {
        throw new Error("post content cannot be empty");
      }

      // validate imgUrl
      if (!imgUrl || imgUrl.trim() === "") {
        throw new Error("imgUrl cannot be empty");
      }

      // validate input tag empty string
      if (tags && tags.some((tag) => tag.trim() === "")) {
        throw new Error("tags cannot contain empty");
      }

      // create new post
      const newPost = {
        content,
        tags: tags || [],
        imgUrl: imgUrl || "",
        authorId: new ObjectId(userId),
        comments: [],
        likes: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await PostModel.create(newPost);

      // invalidate cache
      await redis.del("posts");

      return "Post created successfully";
    },

    commentPost: async (_, { postId, content }, { auth }) => {
      // check authentication
      const { username } = auth();

      const user = await UserModel.findByUsername(username);
      const avatarUrl = user ? user.avatarUrl : null;

      // validate inputs
      if (!postId) {
        throw new Error("post id is required");
      }
      if (!content || content.trim() === "") {
        throw new Error("comment content cannot be empty");
      }

      // get post by id
      const post = await PostModel.findById(postId);

      // validate post
      if (!post) {
        throw new Error("post not found");
      }

      // create new comment
      const newComment = {
        avatarUrl,
        content,
        username,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // add comment to post
      await PostModel.commentPost(postId, newComment);

      // invalidate cache
      await redis.del("posts");

      return "Comment added successfully";
    },

    likePost: async (_, { postId }, { auth }) => {
      // check authentication
      const { userId } = auth();

      const user = await UserModel.findById(userId);

      // validate inputs
      if (!postId) {
        throw new Error("post id is required");
      }

      // get post by id
      const post = await PostModel.findById(postId);

      // validate post
      if (!post) {
        await redis.del("posts");
        throw new Error("post not found");
      }

      // check if user already liked the post, if yes, unlike it
      const alreadyLiked = post.likes.some(
        (like) => like.username === user.username
      );
      if (alreadyLiked) {
        // remove like from post
        await PostModel.unlikePost(postId, user.username);
        await redis.del("posts");
        return "Post unliked successfully";
      }

      // create new like
      const newLike = {
        _id: new ObjectId(user._id),
        username: user.username,
        avatarUrl: user.avatarUrl,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // add like to post
      await PostModel.likePost(postId, newLike);

      // invalidate cache
      await redis.del("posts");

      return "Post liked successfully";
    },
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
