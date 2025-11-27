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
    
    unfollow (followingId: ID): String
  }
`;

const resolvers = {
  Mutation: {
    follow: async (_, args, { auth }) => {
      // check authentication
      const { userId } = auth();

      const { followingId } = args;
      const newFollow = {
        followingId: new ObjectId(followingId),
        followerId: new ObjectId(userId),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await FollowModel.create(newFollow);
      return "Follow created successfully";
    },

    unfollow: async (_, args, { auth }) => {
      // check authentication
      const { userId } = auth();

      const { followingId } = args;
      
      // Delete the follow relationship
      await FollowModel.delete({
        followingId: new ObjectId(followingId),
        followerId: new ObjectId(userId),
      });
      
      return "Unfollow successful";
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
