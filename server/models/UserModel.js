const { database } = require("../config/mongodb");

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static findAll() {
    return this.collection().find().toArray();
  }

  static findByUsername(username) {
    return this.collection().findOne({ username });
  }

  static findByEmail(email) {
    return this.collection().findOne({ email });
  }

  static create(newUser) {
    return this.collection().insertOne(newUser);
  }
}

module.exports = UserModel;
