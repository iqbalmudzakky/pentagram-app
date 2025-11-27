import { useContext, useMemo } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@apollo/client/react";

import { profileStyles } from "../styles/profileStyles";
import { AuthContext } from "../contexts/authContext";
import client from "../services/api";
import { GET_USER_PROFILE, GET_USER_POSTS } from "../services/userServices.js";

export default function ProfileScreen() {
  const navigation = useNavigation();

  // Get logged-in user from AuthContext (THIS SCREEN IS ONLY FOR LOGGED-IN USER)
  const { user: loggedUser, logout: authLogout } = useContext(AuthContext);

  // Fetch ONLY the logged-in user's profile
  const {
    data: userData,
    loading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useQuery(GET_USER_PROFILE, {
    variables: { _id: loggedUser?._id },
    skip: !loggedUser?._id,
    fetchPolicy: "network-only",
  });

  // Fetch all posts (will filter by logged-in user)
  const {
    data: postsData,
    loading: postsLoading,
    error: postsError,
  } = useQuery(GET_USER_POSTS, {
    fetchPolicy: "network-only",
  });

  // Extract logged-in user data
  const profileUser = userData?.getUserById;
  const allPosts = postsData?.getAllPost || [];

  // Filter posts by logged-in user ONLY
  const userPosts = useMemo(() => {
    if (!profileUser || !allPosts.length) return [];
    return allPosts.filter(
      (post) => post.authorDetail?._id === profileUser._id
    );
  }, [allPosts, profileUser]);

  const handleBack = () => {
    navigation.goBack();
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
    navigation.navigate("SubMain", {
      screen: "PostDetail",
      params: { postId },
    });
  };

  const handleUserPress = (userId) => {
    console.log("View user profile:", userId);
    // Navigate to ProfileOther screen (NOT this ProfileScreen)
    navigation.navigate("SubMain", {
      screen: "ProfileOther",
      params: { userId },
    });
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
      key={post._id}
      style={profileStyles.gridItem}
      onPress={() => handlePostPress(post._id)}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: post.imgUrl || "https://via.placeholder.com/130" }}
        style={profileStyles.gridItemImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderFollowerItem = (user) => (
    <TouchableOpacity
      key={user._id}
      style={profileStyles.profileListItem}
      onPress={() => handleUserPress(user._id)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: user.avatarUrl || "https://via.placeholder.com/40" }}
        style={profileStyles.profileListPic}
        resizeMode="cover"
      />
      <View style={profileStyles.profileListInfo}>
        <Text style={profileStyles.profileListUsername}>{user.username}</Text>
        <Text style={profileStyles.profileListName}>{user.name}</Text>
      </View>
    </TouchableOpacity>
  );

  // Loading state
  if (userLoading || postsLoading) {
    return (
      <SafeAreaView style={profileStyles.container}>
        <View style={profileStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#0095f6" />
          <Text style={profileStyles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (userError) {
    return (
      <SafeAreaView style={profileStyles.container}>
        <View style={profileStyles.errorContainer}>
          <Text style={profileStyles.errorText}>Error loading profile</Text>
          <Text style={profileStyles.errorMessage}>{userError.message}</Text>
          <TouchableOpacity
            style={profileStyles.retryButton}
            onPress={() => refetchUser()}
          >
            <Text style={profileStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // No user found
  if (!profileUser) {
    return (
      <SafeAreaView style={profileStyles.container}>
        <View style={profileStyles.errorContainer}>
          <Text style={profileStyles.errorText}>User not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Extract data
  const followers = profileUser.follower || [];
  const following = profileUser.following || [];

  return (
    <SafeAreaView style={profileStyles.container}>
      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={profileStyles.scrollContent}>
        {/* Profile Info Section */}
        <View style={profileStyles.profileInfoSection}>
          <View style={profileStyles.profilePhotoWrapper}>
            <Image
              source={{
                uri: profileUser.avatarUrl || "https://via.placeholder.com/100",
              }}
              style={profileStyles.profilePhotoLarge}
              resizeMode="cover"
            />
          </View>
          <View style={profileStyles.profileDetails}>
            <Text style={profileStyles.profileUsernameLarge}>
              {profileUser.username}
            </Text>
            <Text style={profileStyles.profileFullname}>
              {profileUser.name || profileUser.username}
            </Text>
            <Text style={profileStyles.profileBio}>
              {profileUser.email || "No bio available"}
            </Text>
          </View>

          {/* Logout Button (ONLY for logged-in user) */}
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
            <Text style={profileStyles.statNumber}>{userPosts.length}</Text>
            <Text style={profileStyles.statLabel}>Posts</Text>
          </View>
          <TouchableOpacity
            style={profileStyles.statItemProfile}
            onPress={handleViewFollowers}
          >
            <Text style={profileStyles.statNumber}>{followers.length}</Text>
            <Text style={profileStyles.statLabel}>Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={profileStyles.statItemProfile}
            onPress={handleViewFollowing}
          >
            <Text style={profileStyles.statNumber}>{following.length}</Text>
            <Text style={profileStyles.statLabel}>Following</Text>
          </TouchableOpacity>
        </View>

        {/* Posts Grid */}
        <View style={profileStyles.postsGridSection}>
          <Text style={profileStyles.postsGridHeader}>
            Posts ({userPosts.length})
          </Text>
          {userPosts.length === 0 ? (
            <Text style={profileStyles.noPostsText}>
              You haven't posted yet
            </Text>
          ) : (
            <View style={profileStyles.postsGrid}>
              {userPosts.map((post) => renderGridItem(post))}
            </View>
          )}
        </View>

        {/* Followers List */}
        <View style={profileStyles.profileListSection}>
          <Text style={profileStyles.profileListHeader}>
            Followers ({followers.length})
          </Text>
          {followers.length === 0 ? (
            <Text style={profileStyles.noFollowersText}>
              You don't have any followers yet
            </Text>
          ) : (
            <View style={profileStyles.profileList}>
              {followers.map((user) => renderFollowerItem(user))}
            </View>
          )}
        </View>

        {/* Following List */}
        <View style={profileStyles.profileListSection}>
          <Text style={profileStyles.profileListHeader}>
            Following ({following.length})
          </Text>
          {following.length === 0 ? (
            <Text style={profileStyles.noFollowingText}>
              You're not following anyone yet
            </Text>
          ) : (
            <View style={profileStyles.profileList}>
              {following.map((user) => renderFollowerItem(user))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
