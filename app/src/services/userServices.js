import { gql } from "@apollo/client";

// Query to get all users with their followers and following
export const GET_ALL_USERS = gql`
  query GetUsers($name: String, $username: String) {
    getUsers(name: $name, username: $username) {
      _id
      name
      username
      email
      avatarUrl
      follower {
        _id
        name
        username
        avatarUrl
      }
      following {
        _id
        name
        username
        avatarUrl
      }
    }
  }
`;

// Query to get user profile by ID with followers, following, and posts
export const GET_USER_PROFILE = gql`
  query GetUserById($_id: ID!) {
    getUserById(_id: $_id) {
      _id
      name
      username
      email
      avatarUrl
      follower {
        _id
        name
        username
        avatarUrl
      }
      following {
        _id
        name
        username
        avatarUrl
      }
    }
  }
`;

// Query to get user's posts
export const GET_USER_POSTS = gql`
  query GetAllPost {
    getAllPost {
      _id
      content
      imgUrl
      createdAt
      authorDetail {
        _id
        username
      }
    }
  }
`;

// Query to get a specific user by ID with all their data
export const GET_USER_BY_ID = gql`
  query GetUserById($_id: ID!) {
    getUserById(_id: $_id) {
      _id
      name
      username
      email
      avatarUrl
      follower {
        _id
        name
        username
        avatarUrl
      }
      following {
        _id
        name
        username
        avatarUrl
      }
    }
  }
`;

export const FOLLOW_USER = gql`
  mutation Follow($followingId: ID!) {
    follow(followingId: $followingId)
  }
`;

export const UNFOLLOW_USER = gql`
  mutation Unfollow($followingId: ID!) {
    unfollow(followingId: $followingId)
  }
`;
