const { MongoClient } = require("mongodb");
// const uri = `${process.env.DB_CONNECTION_STRING}`;
const uri = process.env.DB_CONNECTION_STRING;

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000,
});

async function connect() {
  try {
    await client.connect();
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

connect();

const database = client.db("gc-01");

module.exports = { database };
