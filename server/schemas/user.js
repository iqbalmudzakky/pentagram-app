const { hashPassword, comparePassword } = require("../helpers/bcrypt");
const { generateToken } = require("../helpers/jwt");
const UserModel = require("../models/UserModel");

const typeDefs = `#graphql
  type User {
    _id: ID
    name: String
    username: String
    email: String
    avatarUrl: String
    follower: [Follower]
    following: [Following]
  }

  type Follower {
    _id: ID
    name: String
    username: String
    avatarUrl: String
  }

  type Following {
    _id: ID
    name: String
    username: String
    avatarUrl: String
  }

  type AuthPayload {
    user: User
    token: String
  }

  type Query {
    getUsers(name: String, username: String): [User]

    getUserById(_id: ID): User
  }

  type Mutation {
    register (
      name: String, 
      username: String, 
      email: String, 
      password: String, 
      avatarUrl: String ) : String

    login (username: String, password: String): AuthPayload
  }
`;

const resolvers = {
  Query: {
    getUsers: async (_, args, { auth }) => {
      // check authentication
      auth();

      const { name, username } = args;

      // build query object based on provided arguments
      const query = {};
      if (name) {
        query.name = { $regex: new RegExp(name, "i") };
      }
      if (username) {
        query.username = { $regex: new RegExp(username, "i") };
      }

      const allUsers = await UserModel.findAll(query);

      return allUsers;
    },

    getUserById: async (_, args, { auth }) => {
      // check authentication
      auth();

      // validate _id
      const { _id } = args;
      if (!_id) {
        throw new Error("_id is required");
      }

      const user = await UserModel.findById(_id);

      return user;
    },
  },

  Mutation: {
    register: async (_, args) => {
      const { name, username, email, password, avatarUrl } = args;

      // validate required fields
      if (!username || !email || !password || !avatarUrl) {
        throw new Error(
          "Username, email, password, and avatarUrl are required"
        );
      }

      // validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@\.]+(?:\.[^\s@\.]+)*$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      // validate password length
      if (password.length < 5) {
        throw new Error("Password must be at least 5 characters long");
      }

      // validate uniqueness of username
      const existingUser = await UserModel.findByUsername(username);
      if (existingUser) {
        throw new Error("Username already exists");
      }

      // validate uniqueness of email
      const existingEmail = await UserModel.findByEmail(email);
      if (existingEmail) {
        throw new Error("Email already exists");
      }

      // create new user
      const hashed = hashPassword(password);
      const newUser = {
        name,
        username,
        email,
        password: hashed,
        avatarUrl,
      };

      await UserModel.create(newUser);
      return "User registered successfully";
    },

    login: async (_, args) => {
      const { username, password } = args;

      // validate required fields
      if (!username || !password) {
        throw new Error("Username and password are required");
      }

      // validate user existence
      const user = await UserModel.findByUsername(username);
      if (!user) {
        throw new Error("User not found");
      }

      // validate password
      const isPasswordValid = comparePassword(password, user.password);
      if (!isPasswordValid) {
        throw new Error("Invalid password");
      }

      // Login successful
      const token = generateToken({ id: user._id, username: user.username });

      return { user, token };
    },
  },
};

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers,
};
