import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import commentStyles from "../styles/commentStyles";

export default function CommentScreen() {
  const navigation = useNavigation();

  // State for new comment input
  const [commentText, setCommentText] = useState("");

  // State for comments list with initial dummy data
  const [comments, setComments] = useState([
    {
      id: 1,
      username: "sarah_smith",
      avatarUrl: "https://via.placeholder.com/32",
      text: "This is absolutely stunning! 😍",
      timestamp: "2h ago",
    },
    {
      id: 2,
      username: "mike_jones",
      avatarUrl: "https://via.placeholder.com/32",
      text: "Where is this place? I need to visit!",
      timestamp: "3h ago",
    },
    {
      id: 3,
      username: "emma_wilson",
      avatarUrl: "https://via.placeholder.com/32",
      text: "Amazing shot! 📸",
      timestamp: "5h ago",
    },
    {
      id: 4,
      username: "alex_photo",
      avatarUrl: "https://via.placeholder.com/32",
      text: "The colors are so vibrant! What camera did you use?",
      timestamp: "6h ago",
    },
    {
      id: 5,
      username: "travel_lover",
      avatarUrl: "https://via.placeholder.com/32",
      text: "Added to my bucket list! 🌍",
      timestamp: "8h ago",
    },
  ]);

  // Handle sending a new comment
  const handleSendComment = () => {
    if (commentText.trim() === "") {
      return;
    }

    // Create new comment object
    const newComment = {
      id: comments.length + 1,
      username: "current_user", // In real app, this would be the logged-in user
      avatarUrl: "https://via.placeholder.com/32",
      text: commentText,
      timestamp: "Just now",
    };

    // Add new comment to the list
    setComments([newComment, ...comments]);

    // Clear input
    setCommentText("");
  };

  return (
    <KeyboardAvoidingView
      style={commentStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={commentStyles.header}>
        <TouchableOpacity
          style={commentStyles.headerBack}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#0095f6" />
          <Text style={commentStyles.headerBackText}>Back</Text>
        </TouchableOpacity>

        <Text style={commentStyles.headerTitle}>Comments</Text>

        <View style={commentStyles.headerSpacer} />
      </View>

      {/* Comments List */}
      <ScrollView
        style={commentStyles.commentsContainer}
        contentContainerStyle={commentStyles.commentsContent}
      >
        {comments.map((comment) => (
          <View key={comment.id} style={commentStyles.commentItem}>
            <Image
              source={{ uri: comment.avatarUrl }}
              style={commentStyles.profilePic}
            />
            <View style={commentStyles.commentContent}>
              <Text style={commentStyles.commentUsername}>
                {comment.username}
              </Text>
              <Text style={commentStyles.commentText}>{comment.text}</Text>
              <Text style={commentStyles.commentTimestamp}>
                {comment.timestamp}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Comment Input Container */}
      <View style={commentStyles.commentInputContainer}>
        <Image
          source={{ uri: "https://via.placeholder.com/32" }}
          style={commentStyles.profilePic}
        />
        <TextInput
          style={commentStyles.commentInput}
          placeholder="Add a comment..."
          placeholderTextColor="#8e8e8e"
          value={commentText}
          onChangeText={setCommentText}
          multiline={false}
        />
        <TouchableOpacity
          style={commentStyles.commentSendBtn}
          onPress={handleSendComment}
        >
          <Text style={commentStyles.commentSendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
