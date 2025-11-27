import { gql } from "@apollo/client";

export const REGISTER_USER = gql`
  mutation Register(
    $name: String
    $username: String
    $email: String
    $password: String
    $avatarUrl: String
  ) {
    register(
      name: $name
      username: $username
      email: $email
      password: $password
      avatarUrl: $avatarUrl
    )
  }
`;

export const LOGIN_USER = gql`
  mutation Login($username: String, $password: String) {
    login(username: $username, password: $password) {
      token
      user {
        _id
        username
        name
        email
      }
    }
  }
`;
