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

  type Mutation {
    createPost (content: String, tags: [String], imgUrl: String): Post  
  }
`;

const resolvers = {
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
        createdAt: new Date().toISOString().split("T")[0],
        updatedAt: new Date().toISOString().split("T")[0],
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
