const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static async findAll() {
    const agg = [
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "authorDetail",
        },
      },
      {
        $unwind: {
          path: "$authorDetail",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          authorId: 0,
          "authorDetail.password": 0,
          "authorDetail.email": 0,
        },
      },
    ];
    return await this.collection()
      .aggregate(agg)
      .sort({ createdAt: -1 })
      .toArray();
  }

  static async findById(id) {
    const agg = [
      { $match: { _id: new ObjectId(id) } },
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "authorDetail",
        },
      },
      {
        $unwind: {
          path: "$authorDetail",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          authorId: 0,
          "authorDetail.password": 0,
          "authorDetail.email": 0,
        },
      },
    ];
    return await this.collection().aggregate(agg).next();
  }

  static async commentPost(id, newComment) {
    return await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $push: { comments: newComment } }
    );
  }

  static async likePost(id, newLike) {
    return await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $push: { likes: newLike } }
    );
  }

  static async unlikePost(id, username) {
    return await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $pull: { likes: { username } } }
    );
  }

  static async create(newPost) {
    return await this.collection().insertOne(newPost);
  }
}

module.exports = PostModel;
