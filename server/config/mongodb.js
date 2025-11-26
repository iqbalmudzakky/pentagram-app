const { MongoClient } = require("mongodb");
// const uri = `${process.env.DB_CONNECTION_STRING}`;
const uri = process.env.DB_CONNECTION_STRING;

// const client = new MongoClient(uri, {
//   serverSelectionTimeoutMS: 5000,
// });

// let database = null;

// async function connect() {
//   let connected = false;

//   while (!connected) {
//     try {
//       await client.connect();
//       console.log("MongoDB connected successfully");
//       connected = true;
//       database = client.db("gc-01");
//     } catch (error) {
//       console.error("MongoDB connection failed:", error.message);
//       console.log("Retrying MongoDB connection in 5 seconds...");
//       await new Promise((resolve) => setTimeout(resolve, 5000));
//     }
//   }
// }

// connect();

const client = new MongoClient(uri);

async function connect() {
  try {
    await client.connect();
    console.log("🚀  Connected to MongoDB");
  } catch (err) {
    console.log("🚀  Error connecting to MongoDB:", err.message);
  }
}
connect();

const database = client.db("gc-01");

module.exports = { database };
