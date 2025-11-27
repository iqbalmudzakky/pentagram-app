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
} from "react-native";
import { postDetailStyles } from "../styles/postDetailStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function PostDetailScreen() {
  const navigate = useNavigation();

  const [newComment, setNewComment] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Dummy post data
  const post = {
    id: 1,
    username: "johndoe",
    profilePic: "https://via.placeholder.com/32",
    postImage: "https://via.placeholder.com/400x300",
    likes: 234,
    caption: "Amazing sunset today! 🌅 #sunset #nature #photography",
  };

  // Dummy comments data with state
  const [comments, setComments] = useState([
    {
      id: 1,
      username: "sarah_smith",
      profilePic: "https://via.placeholder.com/32",
      text: "This is absolutely stunning! 😍",
      timestamp: "2h ago",
    },
    {
      id: 2,
      username: "mike_jones",
      profilePic: "https://via.placeholder.com/32",
      text: "Where is this place? I need to visit!",
      timestamp: "3h ago",
    },
    {
      id: 3,
      username: "emma_wilson",
      profilePic: "https://via.placeholder.com/32",
      text: "Amazing shot! 📸",
      timestamp: "5h ago",
    },
    {
      id: 4,
      username: "alex_photo",
      profilePic: "https://via.placeholder.com/32",
      text: "The colors are so vibrant! What camera did you use?",
      timestamp: "6h ago",
    },
    {
      id: 5,
      username: "travel_lover",
      profilePic: "https://via.placeholder.com/32",
      text: "Added to my bucket list! 🌍",
      timestamp: "8h ago",
    },
  ]);

  const handleBack = () => {
    console.log("Navigate back");
    // TODO: Navigation back to home
    navigate.goBack();
  };

  const handleViewLikes = () => {
    console.log("View likes");
    // TODO: Navigate to likes screen
  };

  const handlePostComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        username: "current_user", // Current user
        profilePic: "https://via.placeholder.com/32",
        text: newComment,
        timestamp: "Just now",
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  const renderComment = (comment) => (
    <View key={comment.id} style={postDetailStyles.commentItemDetail}>
      <Image
        source={{ uri: comment.profilePic }}
        style={postDetailStyles.profilePicSmall}
        resizeMode="cover"
      />
      <View style={postDetailStyles.commentContentDetail}>
        <Text style={postDetailStyles.commentUsernameDetail}>
          {comment.username}
        </Text>
        <Text style={postDetailStyles.commentTextDetail}>{comment.text}</Text>
        <Text style={postDetailStyles.commentTimestampDetail}>
          {comment.timestamp}
        </Text>
      </View>
    </View>
  );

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
              source={{ uri: post.profilePic }}
              style={postDetailStyles.profilePic}
              resizeMode="cover"
            />
            <Text style={postDetailStyles.postUsername}>{post.username}</Text>
          </View>

          {/* Post Image */}
          <Image
            source={{ uri: post.postImage }}
            style={postDetailStyles.postImageDetail}
            resizeMode="cover"
          />

          {/* Post Likes */}
          <TouchableOpacity
            style={postDetailStyles.postLikesDetail}
            onPress={handleViewLikes}
          >
            <Text style={postDetailStyles.postLikesText}>
              {post.likes} likes
            </Text>
          </TouchableOpacity>

          {/* Post Caption */}
          <View style={postDetailStyles.postCaptionDetail}>
            <Text>
              <Text style={postDetailStyles.captionUsername}>
                {post.username}{" "}
              </Text>
              <Text style={postDetailStyles.captionText}>{post.caption}</Text>
            </Text>
          </View>

          {/* Comments Section */}
          <View style={postDetailStyles.commentsSection}>
            <Text style={postDetailStyles.commentsHeader}>Comments</Text>
            {comments.map((comment) => renderComment(comment))}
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
          />
          <TouchableOpacity
            style={postDetailStyles.commentPostBtn}
            onPress={handlePostComment}
            activeOpacity={0.7}
          >
            <Text style={postDetailStyles.commentPostBtnText}>Post</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
