import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { postDetailStyles } from "../styles/postDetailStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_POST_BY_ID, COMMENT_POST } from "../services/postService";

export default function PostDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // Get postId from navigation params
  const { postId } = route.params || {};

  const [newComment, setNewComment] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Fetch post detail by ID
  const { data, loading, error, refetch } = useQuery(GET_POST_BY_ID, {
    variables: { id: postId },
    skip: !postId,
    fetchPolicy: "network-only",
  });

  // Comment mutation
  const [commentPost, { loading: commentLoading }] = useMutation(COMMENT_POST);

  // Handle back navigation
  const handleBack = () => {
    navigation.goBack();
  };

  const handleViewLikes = () => {
    console.log("View likes");
    // TODO: Navigate to likes screen if needed
  };

  const handlePostComment = async () => {
    if (!newComment.trim()) {
      return;
    }

    try {
      console.log("🔄 Posting comment...");
      console.log("📝 Comment:", newComment);
      console.log("📌 Post ID:", postId);

      await commentPost({
        variables: {
          postId: postId,
          content: newComment.trim(),
        },
      });

      console.log("✅ Comment posted successfully");

      // Clear input
      setNewComment("");

      // Refetch post to get updated comments
      await refetch();
      console.log("✅ Post refetched with new comment");

      // Alert.alert("Success", "Comment posted successfully!");
    } catch (err) {
      console.error("❌ Error posting comment:", err);

      let errorMessage = "Failed to post comment";
      if (err.graphQLErrors && err.graphQLErrors.length > 0) {
        errorMessage = err.graphQLErrors[0].message;
      } else if (err.message) {
        errorMessage = err.message;
      }

      Alert.alert("Error", errorMessage);
    }
  };

  const renderComment = (comment, index) => {
    // Format timestamp
    const formatTimestamp = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      return date.toLocaleDateString();
    };

    return (
      <View key={index} style={postDetailStyles.commentItemDetail}>
        <Image
          source={{
            uri: comment.avatarUrl || "https://via.placeholder.com/32",
          }}
          style={postDetailStyles.profilePicSmall}
          resizeMode="cover"
        />
        <View style={postDetailStyles.commentContentDetail}>
          <Text style={postDetailStyles.commentUsernameDetail}>
            {comment.username}
          </Text>
          <Text style={postDetailStyles.commentTextDetail}>
            {comment.content}
          </Text>
          <Text style={postDetailStyles.commentTimestampDetail}>
            {formatTimestamp(comment.createdAt)}
          </Text>
        </View>
      </View>
    );
  };

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={postDetailStyles.container}>
        <View style={postDetailStyles.headerDetail}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={postDetailStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={postDetailStyles.headerTitleDetail}>Post</Text>
          <View style={postDetailStyles.headerSpacer} />
        </View>
        <View style={postDetailStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#0095f6" />
          <Text style={postDetailStyles.loadingText}>Loading post...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (error) {
    return (
      <SafeAreaView style={postDetailStyles.container}>
        <View style={postDetailStyles.headerDetail}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={postDetailStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={postDetailStyles.headerTitleDetail}>Post</Text>
          <View style={postDetailStyles.headerSpacer} />
        </View>
        <View style={postDetailStyles.errorContainer}>
          <Text style={postDetailStyles.errorText}>Error loading post</Text>
          <Text style={postDetailStyles.errorMessage}>{error.message}</Text>
          <TouchableOpacity
            style={postDetailStyles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={postDetailStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // No post found
  if (!data || !data.getPostById) {
    return (
      <SafeAreaView style={postDetailStyles.container}>
        <View style={postDetailStyles.headerDetail}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={postDetailStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={postDetailStyles.headerTitleDetail}>Post</Text>
          <View style={postDetailStyles.headerSpacer} />
        </View>
        <View style={postDetailStyles.errorContainer}>
          <Text style={postDetailStyles.errorText}>Post not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Extract post data
  const post = data.getPostById;
  const author = post.authorDetail || {};

  const comments = post.comments || [];
  const likes = post.likes || [];

  return (
    <SafeAreaView style={postDetailStyles.container}>
      {/* Header */}
      <View style={postDetailStyles.headerDetail}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={postDetailStyles.headerBack}>← Back</Text>
        </TouchableOpacity>
        <Text style={postDetailStyles.headerTitleDetail}>Post</Text>
        <View style={postDetailStyles.headerSpacer} />
      </View>

      {/* Content */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView
          style={postDetailStyles.postDetailContainer}
          contentContainerStyle={postDetailStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Post Header */}
          <View style={postDetailStyles.postHeader}>
            <Image
              source={{
                uri: author.avatarUrl || "https://via.placeholder.com/32",
              }}
              style={postDetailStyles.profilePic}
              resizeMode="cover"
            />
            <Text style={postDetailStyles.postUsername}>
              {author.username || "Unknown"}
            </Text>
          </View>

          {/* Post Image */}
          {post.imgUrl && (
            <Image
              source={{ uri: post.imgUrl }}
              style={postDetailStyles.postImageDetail}
              resizeMode="cover"
            />
          )}

          {/* Post Likes */}
          <TouchableOpacity
            style={postDetailStyles.postLikesDetail}
            onPress={handleViewLikes}
          >
            <Text style={postDetailStyles.postLikesText}>
              {likes.length} {likes.length === 1 ? "like" : "likes"}
            </Text>
          </TouchableOpacity>

          {/* Post Caption */}
          {post.content && (
            <View style={postDetailStyles.postCaptionDetail}>
              <Text>
                <Text style={postDetailStyles.captionUsername}>
                  {author.username || "Unknown"}{" "}
                </Text>
                <Text style={postDetailStyles.captionText}>{post.content}</Text>
              </Text>
            </View>
          )}

          {/* Post Timestamp */}
          {post.timeAgo && (
            <Text style={postDetailStyles.postTimestamp}>{post.timeAgo}</Text>
          )}

          {/* Comments Section */}
          <View style={postDetailStyles.commentsSection}>
            <Text style={postDetailStyles.commentsHeader}>
              Comments ({comments.length})
            </Text>
            {comments.length === 0 ? (
              <Text style={postDetailStyles.noCommentsText}>
                No comments yet. Be the first to comment!
              </Text>
            ) : (
              comments.map((comment, index) => renderComment(comment, index))
            )}
          </View>
        </ScrollView>

        {/* Add Comment Form (Fixed Bottom) */}
        <View style={postDetailStyles.addCommentContainer}>
          <TextInput
            style={[
              postDetailStyles.commentInputDetail,
              isFocused && postDetailStyles.commentInputFocused,
            ]}
            placeholder="Add a comment..."
            placeholderTextColor="#8e8e8e"
            value={newComment}
            onChangeText={setNewComment}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            editable={!commentLoading}
          />
          <TouchableOpacity
            style={[
              postDetailStyles.commentPostBtn,
              commentLoading && postDetailStyles.commentPostBtnDisabled,
            ]}
            onPress={handlePostComment}
            activeOpacity={0.7}
            disabled={commentLoading || !newComment.trim()}
          >
            {commentLoading ? (
              <ActivityIndicator size="small" color="#0095f6" />
            ) : (
              <Text style={postDetailStyles.commentPostBtnText}>Post</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
