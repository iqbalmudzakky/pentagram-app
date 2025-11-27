// import React from "react";
import { useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { profileStyles } from "../styles/profileStyles";
import { AuthContext } from "../contexts/authContext";
import client from "../services/api";

export default function ProfileScreen() {
  const navigate = useNavigation();
  const { user, logout: authLogout } = useContext(AuthContext);

  // Dummy profile data (logged-in user)
  const profile = {
    username: user?.username || "johndoe",
    fullname: user?.name || "John Doe",
    bio: "Explorer • Photographer • Traveler",
    profilePic: "https://via.placeholder.com/100",
    stats: {
      posts: 12,
      followers: 1200,
      following: 300,
    },
  };

  // Dummy posts grid data
  const posts = [
    { id: 1, image: "https://via.placeholder.com/130" },
    { id: 2, image: "https://via.placeholder.com/130" },
    { id: 3, image: "https://via.placeholder.com/130" },
    { id: 4, image: "https://via.placeholder.com/130" },
    { id: 5, image: "https://via.placeholder.com/130" },
    { id: 6, image: "https://via.placeholder.com/130" },
    { id: 7, image: "https://via.placeholder.com/130" },
    { id: 8, image: "https://via.placeholder.com/130" },
    { id: 9, image: "https://via.placeholder.com/130" },
  ];

  // Dummy followers data
  const followers = [
    {
      id: 1,
      username: "sarah_smith",
      fullname: "Sarah Smith",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      username: "mike_jones",
      fullname: "Mike Jones",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      username: "emma_wilson",
      fullname: "Emma Wilson",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      username: "alex_photo",
      fullname: "Alex Johnson",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 5,
      username: "travel_lover",
      fullname: "Travel Enthusiast",
      profilePic: "https://via.placeholder.com/40",
    },
  ];

  // Dummy following data
  const following = [
    {
      id: 1,
      username: "janedoe",
      fullname: "Jane Doe",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      username: "traveler_mike",
      fullname: "Mike Anderson",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      username: "fitness_guru",
      fullname: "Fitness Expert",
      profilePic: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      username: "foodie_life",
      fullname: "Foodie Adventures",
      profilePic: "https://via.placeholder.com/40",
    },
  ];

  const handleBack = () => {
    console.log("Navigate back");
    // TODO: Navigation logic
    navigate.goBack();
  };

  const handleViewFollowers = () => {
    console.log("View followers");
    // TODO: Navigate to followers screen
  };

  const handleViewFollowing = () => {
    console.log("View following");
    // TODO: Navigate to following screen
  };

  const handlePostPress = (postId) => {
    console.log("View post:", postId);
    // TODO: Navigate to post detail
  };

  const handleUserPress = (userId) => {
    console.log("View user profile:", userId);
    // TODO: Navigate to user profile
  };

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: async () => {
          console.log("🔓 Logging out...");
          try {
            // Clear Apollo cache
            await client.clearStore();
            console.log("✅ Apollo cache cleared");

            // Logout via AuthContext
            await authLogout();
            console.log("✅ Logout complete");
          } catch (error) {
            console.error("❌ Logout error:", error);
            // Still attempt logout even if cache clear fails
            await authLogout();
          }
        },
        style: "destructive",
      },
    ]);
  };

  const renderGridItem = (post) => (
    <TouchableOpacity
      key={post.id}
      style={profileStyles.gridItem}
      onPress={() => handlePostPress(post.id)}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: post.image }}
        style={profileStyles.gridItemImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderFollowerItem = (user) => (
    <TouchableOpacity
      key={user.id}
      style={profileStyles.profileListItem}
      onPress={() => handleUserPress(user.id)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: user.profilePic }}
        style={profileStyles.profileListPic}
        resizeMode="cover"
      />
      <View style={profileStyles.profileListInfo}>
        <Text style={profileStyles.profileListUsername}>{user.username}</Text>
        <Text style={profileStyles.profileListName}>{user.fullname}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={profileStyles.container}>
      {/* Header */}
      <View style={profileStyles.headerProfile}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={profileStyles.headerBack}>← Back</Text>
        </TouchableOpacity>
        <Text style={profileStyles.headerTitleProfile}>{profile.username}</Text>
        <View style={profileStyles.headerSpacer} />
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={profileStyles.scrollContent}>
        {/* Profile Info Section */}
        <View style={profileStyles.profileInfoSection}>
          <View style={profileStyles.profilePhotoWrapper}>
            <Image
              source={{ uri: profile.profilePic }}
              style={profileStyles.profilePhotoLarge}
              resizeMode="cover"
            />
          </View>
          <View style={profileStyles.profileDetails}>
            <Text style={profileStyles.profileUsernameLarge}>
              {profile.username}
            </Text>
            <Text style={profileStyles.profileFullname}>
              {profile.fullname}
            </Text>
            <Text style={profileStyles.profileBio}>{profile.bio}</Text>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            style={profileStyles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Text style={profileStyles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={profileStyles.profileStatsRow}>
          <View style={profileStyles.statItemProfile}>
            <Text style={profileStyles.statNumber}>{profile.stats.posts}</Text>
            <Text style={profileStyles.statLabel}>Posts</Text>
          </View>
          <TouchableOpacity
            style={profileStyles.statItemProfile}
            onPress={handleViewFollowers}
          >
            <Text style={profileStyles.statNumber}>
              {profile.stats.followers.toLocaleString()}
            </Text>
            <Text style={profileStyles.statLabel}>Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={profileStyles.statItemProfile}
            onPress={handleViewFollowing}
          >
            <Text style={profileStyles.statNumber}>
              {profile.stats.following}
            </Text>
            <Text style={profileStyles.statLabel}>Following</Text>
          </TouchableOpacity>
        </View>

        {/* Posts Grid */}
        <View style={profileStyles.postsGridSection}>
          <Text style={profileStyles.postsGridHeader}>Posts</Text>
          <View style={profileStyles.postsGrid}>
            {posts.map((post) => renderGridItem(post))}
          </View>
        </View>

        {/* Followers List */}
        <View style={profileStyles.profileListSection}>
          <Text style={profileStyles.profileListHeader}>Followers</Text>
          <View style={profileStyles.profileList}>
            {followers.map((user) => renderFollowerItem(user))}
          </View>
        </View>

        {/* Following List */}
        <View style={profileStyles.profileListSection}>
          <Text style={profileStyles.profileListHeader}>Following</Text>
          <View style={profileStyles.profileList}>
            {following.map((user) => renderFollowerItem(user))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
