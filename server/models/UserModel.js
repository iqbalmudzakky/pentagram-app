const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async findAll(query = {}) {
    return await this.collection().find(query).toArray();
  }

  static async findByUsername(username) {
    return await this.collection().findOne({ username });
  }

  static async findByEmail(email) {
    return await this.collection().findOne({ email });
  }

  static async findById(_id) {
    return await this.collection().findOne({ _id: new ObjectId(_id) });
  }

  static async create(newUser) {
    return await this.collection().insertOne(newUser);
  }
}

module.exports = UserModel;
