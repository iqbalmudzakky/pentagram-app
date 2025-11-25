const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static async findAll() {
    return await this.collection().find({}).sort({ createdAt: -1 }).toArray();
  }

  static async findById(id) {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  }

  static async updateById(id, updateData) {
    return await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
  }

  static async create(newPost) {
    return await this.collection().insertOne(newPost);
  }
}

module.exports = PostModel;
