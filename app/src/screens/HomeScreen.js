import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { homeStyles } from "../styles/homeStyles";
import CardPost from "../components/CardPost";
import { useQuery } from "@apollo/client/react";
import { GET_ALL_POSTS } from "../services/postService";

export default function HomeScreen() {
  const navigate = useNavigation();
  const { data, loading, error } = useQuery(GET_ALL_POSTS);

  // Mock data for posts
  const posts = [
    {
      id: 1,
      username: "johndoe",
      profilePic:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVe88A77vOpTzUjVqQf2Zq2lqdyB6KtHIwUg&s",
      postImage:
        "https://upload-os-bbs.hoyolab.com/upload/2024/12/16/385397755/37d7f878087b51fa88158a72785f8f06_6107442507013250646.webp?x-oss-process=image%2Fresize%2Cs_1000%2Fauto-orient%2C0%2Finterlace%2C1%2Fformat%2Cwebp%2Fquality%2Cq_70",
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
    navigate.navigate("PostDetail");
  };

  const handleAddPost = () => {
    console.log("Navigate to Add Post");
    navigate.navigate("AddPost");
  };

  if (loading) {
    return (
      <SafeAreaView style={homeStyles.container} edges={["top"]}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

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
        {/* nanti ubah ke FlatList */}
        <View style={homeStyles.postsFeed}>
          {data.getAllPost.map((post, index) => (
            <CardPost
              key={index}
              post={post}
              handleLike={handleLike}
              handleComment={handleComment}
              handleShare={handleShare}
              handleViewLikes={handleViewLikes}
              handleViewComments={handleViewComments}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
