import { gql } from "@apollo/client";

export const CREATE_POST = gql`
  mutation CreatePost($content: String, $tags: [String], $imgUrl: String) {
    createPost(content: $content, tags: $tags, imgUrl: $imgUrl)
  }
`;

export const GET_ALL_POSTS = gql`
  query GetAllPost {
    getAllPost {
      authorDetail {
        _id
        username
      }
      comments {
        content
        createdAt
        updatedAt
        username
      }
      content
      createdAt
      imgUrl
      likes {
        createdAt
        updatedAt
        username
      }
      tags
      updatedAt
      timeAgo
    }
  }
`;
