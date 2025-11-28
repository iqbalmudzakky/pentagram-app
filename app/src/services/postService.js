import { gql } from "@apollo/client";

export const CREATE_POST = gql`
  mutation CreatePost($content: String, $tags: [String], $imgUrl: String) {
    createPost(content: $content, tags: $tags, imgUrl: $imgUrl)
  }
`;

export const GET_ALL_POSTS = gql`
  query GetAllPost {
    getAllPost {
      _id
      authorDetail {
        _id
        username
        avatarUrl
        name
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

export const GET_POST_BY_ID = gql`
  query GetPostById($id: ID!) {
    getPostById(id: $id) {
      _id
      content
      tags
      imgUrl
      comments {
        content
        createdAt
        updatedAt
        username
        avatarUrl
      }
      likes {
        username
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
      timeAgo
      authorDetail {
        _id
        username
        name
        avatarUrl
      }
    }
  }
`;

export const COMMENT_POST = gql`
  mutation CommentPost($postId: ID!, $content: String!) {
    commentPost(postId: $postId, content: $content)
  }
`;

export const LIKE_POST = gql`
  mutation LikePost($postId: ID) {
    likePost(postId: $postId)
  }
`;

export const GET_VIEW_LIKES = gql`
  query GetViewLikes($getViewLikesId: ID) {
    getViewLikes(id: $getViewLikesId) {
      userLike {
        _id
        avatarUrl
        name
        username
      }
    }
  }
`;
