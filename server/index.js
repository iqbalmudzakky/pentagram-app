if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

const { userTypeDefs, userResolvers } = require("./schemas/user");
const { followTypeDefs, followResolvers } = require("./schemas/follow");
const { postTypeDefs, postResolvers } = require("./schemas/post");

const authentication = require("./middlewares/authentication");

const server = new ApolloServer({
  typeDefs: [userTypeDefs, followTypeDefs, postTypeDefs],
  resolvers: [userResolvers, followResolvers, postResolvers],
  introspection: true,
});

startStandaloneServer(server, {
  listen: { port: process.env.PORT || 4000 },
  context: async ({ req }) => {
    return {
      auth: () => authentication({ req }),
    };
  },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
