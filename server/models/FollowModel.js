const { database } = require("../config/mongodb");

class FollowModel {
  static collection() {
    return database.collection("follows");
  }

  static create(followData) {
    return this.collection().insertOne(followData);
  }
}

module.exports = FollowModel;
