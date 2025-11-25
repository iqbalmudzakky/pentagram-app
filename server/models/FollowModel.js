const { database } = require("../config/mongodb");

class FollowModel {
  static collection() {
    return database.collection("follows");
  }

  static async create(followData) {
    return await this.collection().insertOne(followData);
  }
}

module.exports = FollowModel;
