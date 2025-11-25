const PostModel = require("../models/PostModel");

const typeDefs = `#graphql
  type Post {
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comment]
    likes: [Like]
    createdAt: String
    updatedAt: String
  }

  type Comment {
    content: String
    username: String
    createdAt: String
    updatedAt: String
  }

  type Like {
    username: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    getPost: [Post]

    getPostById(id: ID): Post 
  }

  type Mutation {
    createPost (content: String, tags: [String], imgUrl: String): Post

    commentPost (postId: ID, content: String): String

    likePost (postId: ID): String
  }
`;

const resolvers = {
  Query: {
    getPost: async (_, __, { auth }) => {
      // check authentication
      auth();

      // get all posts
      const posts = await PostModel.findAll();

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
      const post = await PostModel.findById(id);

      // validate post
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

      // validation content
      const { content, tags, imgUrl } = args;
      if (!content || content.trim() === "") {
        throw new Error("post content cannot be empty");
      }

      // create new post
      const newPost = {
        content,
        tags: tags || [],
        imgUrl: imgUrl || "",
        authorId: userId,
        comments: [],
        likes: [],
        createdAt: new Date().toISOString().replace("T", " ").substring(0, 19),
        updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
      };

      await PostModel.create(newPost);
      return newPost;
    },

    commentPost: async (_, { postId, content }, { auth }) => {
      // check authentication
      const { username } = auth();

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
        content,
        username,
        createdAt: new Date().toISOString().replace("T", " ").substring(0, 19),
        updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
      };

      // add comment to post
      await PostModel.commentPost(postId, newComment);

      return "Comment added successfully";
    },

    likePost: async (_, { postId }, { auth }) => {
      // check authentication
      const { username } = auth();

      // validate inputs
      if (!postId) {
        throw new Error("post id is required");
      }

      // get post by id
      const post = await PostModel.findById(postId);

      // validate post
      if (!post) {
        throw new Error("post not found");
      }

      // check if user already liked the post, if yes, unlike it
      const alreadyLiked = post.likes.some(
        (like) => like.username === username
      );
      if (alreadyLiked) {
        // remove like from post
        await PostModel.unlikePost(postId, username);
        return "Post unliked successfully";
      }

      // create new like
      const newLike = {
        username,
        createdAt: new Date().toISOString().replace("T", " ").substring(0, 19),
        updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
      };

      // add like to post
      await PostModel.likePost(postId, newLike);

      return "Post liked successfully";
    },
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
