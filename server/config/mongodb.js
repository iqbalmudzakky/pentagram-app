require("dotenv").config();

const { MongoClient } = require("mongodb");
const uri = `${process.env.DB_CONNECTION_STRING}`;

const client = new MongoClient(uri);
const database = client.db("gc-01");

module.exports = { database };
