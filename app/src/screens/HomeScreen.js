import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import { useMutation, useQuery } from "@apollo/client/react";

import { homeStyles } from "../styles/homeStyles";
import CardPost from "../components/CardPost";
import { GET_ALL_POSTS, LIKE_POST } from "../services/postService";
import { AuthContext } from "../contexts/authContext";
import client from "../services/api";

export default function HomeScreen() {
  const navigate = useNavigation();
  const { logout: authLogout, user: userLogged } = useContext(AuthContext);
  const { data, loading, error, refetch } = useQuery(GET_ALL_POSTS, {
    fetchPolicy: "network-only", // Always fetch fresh data
  });
  const [likePostMutation] = useMutation(LIKE_POST);

  console.log("🏠 HomeScreen - Loading:", loading);
  console.log("🏠 HomeScreen - Error:", error?.message);
  console.log("🏠 HomeScreen - Data:", data ? "✅ Present" : "❌ Missing");

  const handleLike = async (postId) => {
    console.log("Like post:", postId);
    try {
      await likePostMutation({ variables: { postId } });
      refetch();
    } catch (err) {
      Alert.alert("Error", err.message);
      console.error("Error liking post:", err);
    }
  };

  const handleComment = (postId) => {
    console.log("Comment on post:", postId);
    navigate.navigate("SubMain", { screen: "PostDetail", params: { postId } });
  };

  const handleShare = (postId) => {
    console.log("Share post:", postId);
  };

  const handleViewLikes = (postId) => {
    console.log("View likes for post:", postId);
    navigate.navigate("SubMain", { screen: "Likes", params: { postId } });
    // navigate.navigate("SubMain", { screen: "Likes" });
  };

  const handleViewComments = (postId) => {
    console.log("View comments for post:", postId);
    navigate.navigate("SubMain", { screen: "PostDetail", params: { postId } });
  };

  const handleAddPost = () => {
    console.log("Navigate to Add Post");
    navigate.navigate("SubMain", { screen: "AddPost" });
  };

  const handleToDetailUser = (userId) => {
    console.log("Navigate to Profile Other User:", userId);
    navigate.navigate("SubMain", {
      screen: "ProfileOther",
      params: { userId },
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={homeStyles.container} edges={["top"]}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color="#0095f6" />
          <Text style={{ marginTop: 10, color: "#8e8e8e" }}>
            Loading posts...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    console.error("❌ HomeScreen GraphQL Error:", error);

    const isAuthError =
      error.message.includes("401") ||
      error.message.includes("please login") ||
      error.message.includes("unauthorized");

    return (
      <SafeAreaView style={homeStyles.container} edges={["top"]}>
        <View style={homeStyles.header}>
          <Text style={homeStyles.headerTitle}>Pentagram</Text>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 40,
          }}
        >
          <Text
            style={{
              color: "red",
              marginBottom: 10,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            {isAuthError ? "Authentication Required" : "Error loading posts"}
          </Text>
          <Text
            style={{
              color: "#8e8e8e",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            {error.message}
          </Text>
          {isAuthError && (
            <TouchableOpacity
              style={{
                backgroundColor: "#0095f6",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 8,
                marginBottom: 10,
              }}
              onPress={async () => {
                console.log("🔓 Auth error - logging out...");
                try {
                  // Clear Apollo cache
                  await client.clearStore();
                  console.log("✅ Apollo cache cleared");

                  // Logout via AuthContext (this will switch to Auth stack)
                  await authLogout();
                  console.log("✅ Redirected to login");
                } catch (e) {
                  console.error("❌ Error during logout:", e);
                  // Still attempt logout
                  await authLogout();
                }
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>
                Go to Login
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={{
              backgroundColor: "#efefef",
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 8,
            }}
            onPress={() => refetch()}
          >
            <Text style={{ color: "#262626", fontWeight: "600" }}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!data || !data.getAllPost) {
    return (
      <SafeAreaView style={homeStyles.container} edges={["top"]}>
        <View style={homeStyles.header}>
          <Text style={homeStyles.headerTitle}>Pentagram</Text>
          <TouchableOpacity onPress={handleAddPost}>
            <Text style={homeStyles.headerBack}>+ Add Post</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "#8e8e8e" }}>No posts available</Text>
        </View>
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
          {data?.getAllPost?.map((post, index) => (
            <CardPost
              key={index}
              post={post}
              handleLike={handleLike}
              handleComment={handleComment}
              handleShare={handleShare}
              handleViewLikes={handleViewLikes}
              handleViewComments={handleViewComments}
              handleToDetailUser={handleToDetailUser}
              userLogged={userLogged}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
