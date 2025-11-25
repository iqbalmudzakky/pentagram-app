const { ObjectId } = require("mongodb");
const FollowModel = require("../models/FollowModel");

const typeDefs = `#graphql
  type Follow {
    followingId: ID
    followerId: ID
    createdAt: String
    updatedAt: String
  }

  type Mutation {
    follow (followingId: ID): String
  }
`;

const resolvers = {
  Mutation: {
    follow: async (_, args, { auth }) => {
      // check authentication
      const { userId, username } = auth();

      const { followingId } = args;
      const newFollow = {
        followingId: new ObjectId(followingId),
        followerId: new ObjectId(userId),
        createdAt: new Date().toISOString().split("T")[0],
        updatedAt: new Date().toISOString().split("T")[0],
      };
      await FollowModel.create(newFollow);
      return "Follow created successfully";
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
