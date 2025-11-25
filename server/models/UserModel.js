const { ObjectId } = require("mongodb");

const { database } = require("../config/mongodb");

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async findAll(query = {}) {
    const agg = [
      {
        $match: {
          ...query,
        },
      },

      // remove password from user
      {
        $project: {
          password: 0,
        },
      },

      // ======================================
      // 1️⃣ GET FOLLOWERS
      // ======================================
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followingId",
          as: "followersJoin",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followersJoin.followerId",
          foreignField: "_id",
          as: "follower",
        },
      },
      {
        $project: {
          "follower.password": 0,
          "follower.email": 0,
        },
      },

      // ======================================
      // 2️⃣ GET FOLLOWING
      // ======================================
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followerId",
          as: "followingJoin",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followingJoin.followingId",
          foreignField: "_id",
          as: "following",
        },
      },
      {
        $project: {
          "following.password": 0,
          "following.email": 0,
        },
      },

      // ======================================
      // 3️⃣ Clean up structure, remove intermediate joins
      // ======================================
      {
        $project: {
          followersJoin: 0,
          followingJoin: 0,
        },
      },
    ];
    return await this.collection().aggregate(agg).toArray();
  }

  static async findByUsername(username) {
    return await this.collection().findOne({ username });
  }

  static async findByEmail(email) {
    return await this.collection().findOne({ email });
  }

  static async findById(_id) {
    const agg = [
      {
        $match: {
          _id: new ObjectId(_id),
        },
      },

      // remove password from user
      {
        $project: {
          password: 0,
        },
      },

      // ======================================
      // 1️⃣ GET FOLLOWERS
      // ======================================
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followingId",
          as: "followersJoin",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followersJoin.followerId",
          foreignField: "_id",
          as: "follower",
        },
      },
      {
        $project: {
          "follower.password": 0,
          "follower.email": 0,
        },
      },

      // ======================================
      // 2️⃣ GET FOLLOWING
      // ======================================
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followerId",
          as: "followingJoin",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followingJoin.followingId",
          foreignField: "_id",
          as: "following",
        },
      },
      {
        $project: {
          "following.password": 0,
        },
      },

      // ======================================
      // 3️⃣ Clean up structure, remove intermediate joins
      // ======================================
      {
        $project: {
          followersJoin: 0,
          followingJoin: 0,
        },
      },
    ];

    return await this.collection().aggregate(agg).next();
  }

  static async create(newUser) {
    return await this.collection().insertOne(newUser);
  }
}

module.exports = UserModel;
