const { hashPassword, comparePassword } = require("../helpers/bcrypt");
const { generateToken } = require("../helpers/jwt");
const UserModel = require("../models/UserModel");

const userTypeDefs = `#graphql
  type User {
    name: String
    username: String
    email: String
    password: String
  }

  type AuthPayload {
    user: User
    token: String
  }

  type Query {
    getUsers: [User]
  }

  type Mutation {
    register (name: String, username: String, email: String, password: String ): User

    login (username: String, password: String): AuthPayload
  }
`;

const userResolvers = {
  Query: {
    getUsers: async () => {
      const users = await UserModel.findAll();
      return users;
    },
  },

  Mutation: {
    register: async (_, args) => {
      const { name, username, email, password } = args;

      // validate required fields
      if (!username || !email || !password) {
        throw new Error("Username, email, and password are required");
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
      const hashed = await hashPassword(password);
      const newUser = {
        name,
        username,
        email,
        password: hashed,
      };

      await UserModel.create(newUser);
      return newUser;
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
      const isPasswordValid = await comparePassword(password, user.password);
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
  userTypeDefs,
  userResolvers,
};
