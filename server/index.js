require("dotenv").config();

const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

const { userTypeDefs, userResolvers } = require("./schemas/user");
const authentication = require("./middlewares/authentication");

// const typeDefs = `#graphql
//   type Post {
//     content: String
//     tags: [String]
//     imgUrl: String
//     authorId: ID
//     comments: [Comment]
//     likes: [Like]
//     createdAt: String
//     updatedAt: String
//   }

//   type Comment {
//     content: String
//     username: String
//     createdAt: String
//     updatedAt: String
//   }

//   type Like {
//     username: String
//     createdAt: String
//     updatedAt: String
//   }

//   type Follow {
//     followingId: ID
//     followerId: ID
//     createdAt: String
//     updatedAt: String
//   }
// `;

const server = new ApolloServer({
  typeDefs: [userTypeDefs],
  resolvers: [userResolvers],
});

startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async ({ req }) => {
    // You can add authentication logic here if needed
    return {
      auth: () => authentication({ req }),
    };
  },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
