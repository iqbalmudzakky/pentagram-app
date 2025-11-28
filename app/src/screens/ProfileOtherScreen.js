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
import { useNavigation, useRoute } from "@react-navigation/native";
import { useQuery, useMutation } from "@apollo/client/react";

import { profileOtherStyles } from "../styles/profileOtherStyles";
import { AuthContext } from "../contexts/authContext";
import { GET_USER_BY_ID } from "../services/userServices";
import { FOLLOW_USER, UNFOLLOW_USER } from "../services/userServices";
import { GET_USER_POSTS } from "../services/userServices";

export default function ProfileOtherScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // Get userId from route params (REQUIRED for this screen)
  const { userId } = route.params || {};

  // Get logged-in user from AuthContext
  const { user: loggedUser } = useContext(AuthContext);

  // Fetch user profile by ID
  const {
    data: userData,
    loading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useQuery(GET_USER_BY_ID, {
    variables: { _id: userId },
    skip: !userId,
    fetchPolicy: "network-only",
  });

  // Fetch all posts (will filter by author client-side)
  const {
    data: postsData,
    loading: postsLoading,
    error: postsError,
  } = useQuery(GET_USER_POSTS, {
    fetchPolicy: "network-only",
  });

  // Follow mutation
  const [followUser, { loading: followLoading }] = useMutation(FOLLOW_USER, {
    onCompleted: () => {
      refetchUser();
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  // Unfollow mutation
  const [unfollowUser, { loading: unfollowLoading }] = useMutation(
    UNFOLLOW_USER,
    {
      onCompleted: () => {
        refetchUser();
      },
      onError: (error) => {
        Alert.alert("Error", error.message);
      },
    }
  );

  // Extract user data
  const profileUser = userData?.getUserById;
  const allPosts = postsData?.getAllPost || [];

  // Filter posts by current profile user
  const userPosts = useMemo(() => {
    if (!profileUser || !allPosts.length) return [];
    return allPosts.filter(
      (post) => post.authorDetail?._id === profileUser._id
    );
  }, [allPosts, profileUser]);

  // Check if logged-in user is following this profile
  const isFollowing = useMemo(() => {
    if (!profileUser || !loggedUser) return false;
    return profileUser.follower?.some((f) => f._id === loggedUser._id) || false;
  }, [profileUser, loggedUser]);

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
    // Navigate to another ProfileOther screen (can nest)
    navigation.push("ProfileOther", { userId });
  };

  const handleFollowToggle = async () => {
    if (!profileUser) return;

    try {
      if (isFollowing) {
        // Unfollow
        console.log("🔄 Unfollowing user...");
        await unfollowUser({
          variables: { followingId: profileUser._id },
        });
        console.log("✅ Unfollowed successfully");
        // Alert.alert("Success", `Unfollowed ${profileUser.username}`);
      } else {
        // Follow
        console.log("🔄 Following user...");
        await followUser({
          variables: { followingId: profileUser._id },
        });
        console.log("✅ Followed successfully");
        // Alert.alert("Success", `Now following ${profileUser.username}`);
      }
    } catch (error) {
      console.error("❌ Follow/Unfollow error:", error);
      Alert.alert("Error", error.message || "Failed to update follow status");
    }
  };

  const renderGridItem = (post) => (
    <TouchableOpacity
      key={post._id}
      style={profileOtherStyles.gridItem}
      onPress={() => handlePostPress(post._id)}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: post.imgUrl || "https://via.placeholder.com/130" }}
        style={profileOtherStyles.gridItemImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderFollowerItem = (user) => (
    <TouchableOpacity
      key={user._id}
      style={profileOtherStyles.profileListItem}
      onPress={() => handleUserPress(user._id)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: user.avatarUrl || "https://via.placeholder.com/40" }}
        style={profileOtherStyles.profileListPic}
        resizeMode="cover"
      />
      <View style={profileOtherStyles.profileListInfo}>
        <Text style={profileOtherStyles.profileListUsername}>
          {user.username}
        </Text>
        <Text style={profileOtherStyles.profileListName}>{user.name}</Text>
      </View>
    </TouchableOpacity>
  );

  // Loading state
  if (userLoading || postsLoading) {
    return (
      <SafeAreaView style={profileOtherStyles.container}>
        <View style={profileOtherStyles.headerProfile}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={profileOtherStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={profileOtherStyles.headerTitleProfile}>Profile</Text>
          <View style={profileOtherStyles.headerSpacer} />
        </View>
        <View style={profileOtherStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#0095f6" />
          <Text style={profileOtherStyles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (userError) {
    return (
      <SafeAreaView style={profileOtherStyles.container}>
        <View style={profileOtherStyles.headerProfile}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={profileOtherStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={profileOtherStyles.headerTitleProfile}>Profile</Text>
          <View style={profileOtherStyles.headerSpacer} />
        </View>
        <View style={profileOtherStyles.errorContainer}>
          <Text style={profileOtherStyles.errorText}>
            Error loading profile
          </Text>
          <Text style={profileOtherStyles.errorMessage}>
            {userError.message}
          </Text>
          <TouchableOpacity
            style={profileOtherStyles.retryButton}
            onPress={() => refetchUser()}
          >
            <Text style={profileOtherStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // No user found
  if (!profileUser) {
    return (
      <SafeAreaView style={profileOtherStyles.container}>
        <View style={profileOtherStyles.headerProfile}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={profileOtherStyles.headerBack}>← Back</Text>
          </TouchableOpacity>
          <Text style={profileOtherStyles.headerTitleProfile}>Profile</Text>
          <View style={profileOtherStyles.headerSpacer} />
        </View>
        <View style={profileOtherStyles.errorContainer}>
          <Text style={profileOtherStyles.errorText}>User not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Extract data
  const followers = profileUser.follower || [];
  const following = profileUser.following || [];

  return (
    <SafeAreaView style={profileOtherStyles.container}>
      {/* Header */}
      <View style={profileOtherStyles.headerProfile}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={profileOtherStyles.headerBack}>← Back</Text>
        </TouchableOpacity>
        <Text style={profileOtherStyles.headerTitleProfile}>
          {profileUser.username}
        </Text>
        <View style={profileOtherStyles.headerSpacer} />
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={profileOtherStyles.scrollContent}>
        {/* Profile Info Section */}
        <View style={profileOtherStyles.profileInfoSection}>
          <View style={profileOtherStyles.profilePhotoWrapper}>
            <Image
              source={{
                uri: profileUser.avatarUrl || "https://via.placeholder.com/100",
              }}
              style={profileOtherStyles.profilePhotoLarge}
              resizeMode="cover"
            />
          </View>
          <View style={profileOtherStyles.profileDetails}>
            <Text style={profileOtherStyles.profileUsernameLarge}>
              {profileUser.username}
            </Text>
            <Text style={profileOtherStyles.profileFullname}>
              {profileUser.name || profileUser.username}
            </Text>
            <Text style={profileOtherStyles.profileBio}>
              {profileUser.email || "No bio available"}
            </Text>

            {/* Follow/Unfollow Button */}
            <TouchableOpacity
              style={[
                profileOtherStyles.followButton,
                isFollowing && profileOtherStyles.followingButton,
                (followLoading || unfollowLoading) &&
                  profileOtherStyles.buttonDisabled,
              ]}
              onPress={handleFollowToggle}
              activeOpacity={0.7}
              disabled={followLoading || unfollowLoading}
            >
              {followLoading || unfollowLoading ? (
                <ActivityIndicator
                  size="small"
                  color={isFollowing ? "#262626" : "#ffffff"}
                />
              ) : (
                <Text
                  style={[
                    profileOtherStyles.followButtonText,
                    isFollowing && profileOtherStyles.followingButtonText,
                  ]}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View style={profileOtherStyles.profileStatsRow}>
          <View style={profileOtherStyles.statItemProfile}>
            <Text style={profileOtherStyles.statNumber}>
              {userPosts.length}
            </Text>
            <Text style={profileOtherStyles.statLabel}>Posts</Text>
          </View>
          <TouchableOpacity
            style={profileOtherStyles.statItemProfile}
            onPress={handleViewFollowers}
          >
            <Text style={profileOtherStyles.statNumber}>
              {followers.length}
            </Text>
            <Text style={profileOtherStyles.statLabel}>Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={profileOtherStyles.statItemProfile}
            onPress={handleViewFollowing}
          >
            <Text style={profileOtherStyles.statNumber}>
              {following.length}
            </Text>
            <Text style={profileOtherStyles.statLabel}>Following</Text>
          </TouchableOpacity>
        </View>

        {/* Posts Grid */}
        <View style={profileOtherStyles.postsGridSection}>
          <Text style={profileOtherStyles.postsGridHeader}>
            Posts ({userPosts.length})
          </Text>
          {userPosts.length === 0 ? (
            <Text style={profileOtherStyles.noPostsText}>No posts yet</Text>
          ) : (
            <View style={profileOtherStyles.postsGrid}>
              {userPosts.map((post) => renderGridItem(post))}
            </View>
          )}
        </View>

        {/* Followers List */}
        <View style={profileOtherStyles.profileListSection}>
          <Text style={profileOtherStyles.profileListHeader}>
            Followers ({followers.length})
          </Text>
          {followers.length === 0 ? (
            <Text style={profileOtherStyles.noFollowersText}>
              No followers yet
            </Text>
          ) : (
            <View style={profileOtherStyles.profileList}>
              {followers.map((user) => renderFollowerItem(user))}
            </View>
          )}
        </View>

        {/* Following List */}
        <View style={profileOtherStyles.profileListSection}>
          <Text style={profileOtherStyles.profileListHeader}>
            Following ({following.length})
          </Text>
          {following.length === 0 ? (
            <Text style={profileOtherStyles.noFollowingText}>
              Not following anyone yet
            </Text>
          ) : (
            <View style={profileOtherStyles.profileList}>
              {following.map((user) => renderFollowerItem(user))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
