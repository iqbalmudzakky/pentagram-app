const { database } = require("../config/mongodb");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static create(newPost) {
    return this.collection().insertOne(newPost);
  }
}

module.exports = PostModel;
