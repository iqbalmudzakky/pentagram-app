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

    getPostById(id: ID!): Post 
  }

  type Mutation {
    createPost (content: String, tags: [String], imgUrl: String): Post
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
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
