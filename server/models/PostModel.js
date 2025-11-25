const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static findAll() {
    return this.collection().find({}).sort({ createdAt: -1 }).toArray();
  }

  static findById(id) {
    return this.collection().findOne({ _id: new ObjectId(id) });
  }

  static create(newPost) {
    return this.collection().insertOne(newPost);
  }
}

module.exports = PostModel;
