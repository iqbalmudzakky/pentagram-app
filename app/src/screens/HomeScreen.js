// import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { homeStyles } from "../styles/homeStyles";

export default function HomeScreen() {
  // Mock data for posts
  const posts = [
    {
      id: 1,
      username: "johndoe",
      profilePic: "https://via.placeholder.com/32",
      postImage: "https://via.placeholder.com/400x300",
      likes: 234,
      caption: "Amazing sunset today! 🌅",
      comments: 42,
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      username: "janedoe",
      profilePic: "https://via.placeholder.com/32",
      postImage: "https://via.placeholder.com/400x400",
      likes: 1523,
      caption: "Coffee time ☕ #morningvibes",
      comments: 89,
      timestamp: "5 hours ago",
    },
    {
      id: 3,
      username: "traveler_mike",
      profilePic: "https://via.placeholder.com/32",
      postImage: "https://via.placeholder.com/400x500",
      likes: 856,
      caption: "Exploring the mountains 🏔️ Best trip ever!",
      comments: 67,
      timestamp: "1 day ago",
    },
  ];

  const handleLike = (postId) => {
    console.log("Like post:", postId);
  };

  const handleComment = (postId) => {
    console.log("Comment on post:", postId);
  };

  const handleShare = (postId) => {
    console.log("Share post:", postId);
  };

  const handleViewLikes = (postId) => {
    console.log("View likes for post:", postId);
  };

  const handleViewComments = (postId) => {
    console.log("View comments for post:", postId);
  };

  const handleAddPost = () => {
    console.log("Navigate to Add Post");
  };

  const renderPost = (post) => (
    <View key={post.id} style={homeStyles.postContainer}>
      {/* Post Header */}
      <View style={homeStyles.postHeader}>
        <Image
          source={{ uri: post.profilePic }}
          style={homeStyles.profilePic}
          resizeMode="cover"
        />
        <Text style={homeStyles.postUsername}>{post.username}</Text>
      </View>

      {/* Post Image */}
      <Image
        source={{ uri: post.postImage }}
        style={homeStyles.postImage}
        resizeMode="cover"
      />

      {/* Post Actions */}
      <View style={homeStyles.postActions}>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleLike(post.id)}
        >
          <Ionicons name="heart-outline" size={24} color="#262626" />
        </TouchableOpacity>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleComment(post.id)}
        >
          <Ionicons name="chatbubble-outline" size={24} color="#262626" />
        </TouchableOpacity>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleShare(post.id)}
        >
          <Ionicons name="paper-plane-outline" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Post Likes */}
      <TouchableOpacity
        style={homeStyles.postLikes}
        onPress={() => handleViewLikes(post.id)}
      >
        <Text style={homeStyles.postLikesText}>
          {post.likes.toLocaleString()} likes
        </Text>
      </TouchableOpacity>

      {/* Post Caption */}
      <View style={homeStyles.postCaption}>
        <Text style={homeStyles.captionUsername}>{post.username}</Text>
        <Text style={homeStyles.captionText}>{post.caption}</Text>
      </View>

      {/* Post Comments Link */}
      <TouchableOpacity
        style={homeStyles.postCommentsLink}
        onPress={() => handleViewComments(post.id)}
      >
        <Text style={homeStyles.postCommentsText}>
          View all {post.comments} comments
        </Text>
      </TouchableOpacity>

      {/* Post Timestamp */}
      <Text style={homeStyles.postTimestamp}>{post.timestamp}</Text>
    </View>
  );

  return (
    <SafeAreaView style={homeStyles.container} edges={["top"]}>
      {/* Header */}
      <View style={homeStyles.header}>
        <Text style={homeStyles.headerTitle}>Pentagram</Text>
        <TouchableOpacity onPress={handleAddPost}>
          <Text style={homeStyles.headerBack}>+ Add Post</Text>
        </TouchableOpacity>
      </View>

      {/* Posts Feed */}
      <ScrollView style={homeStyles.homeContainer}>
        <View style={homeStyles.postsFeed}>
          {posts.map((post) => renderPost(post))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
