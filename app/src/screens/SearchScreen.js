import React, { useState, useContext, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, useMutation } from "@apollo/client/react";
import { useNavigation } from "@react-navigation/native";

import { searchStyles } from "../styles/searchStyles";
import { AuthContext } from "../contexts/authContext";
import {
  UNFOLLOW_USER,
  FOLLOW_USER,
  GET_ALL_USERS,
} from "../services/userServices.js";

export default function SearchScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Get logged-in user from AuthContext
  const { user: loggedUser } = useContext(AuthContext);

  // Fetch all users from GraphQL backend
  const { data, loading, error, refetch } = useQuery(GET_ALL_USERS, {
    fetchPolicy: "network-only",
  });

  // Follow mutation
  const [followUser, { loading: followLoading }] = useMutation(FOLLOW_USER, {
    onCompleted: () => {
      refetch();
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
        refetch();
      },
      onError: (error) => {
        Alert.alert("Error", error.message);
      },
    }
  );

  // Extract users from GraphQL response
  const allUsers = data?.getUsers || [];

  // Filter out the logged-in user and apply search query
  const filteredUsers = useMemo(() => {
    if (!loggedUser) return [];

    // Remove logged-in user from list
    let users = allUsers.filter((user) => user._id !== loggedUser._id);

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      users = users.filter(
        (user) =>
          user.username?.toLowerCase().includes(query) ||
          user.name?.toLowerCase().includes(query)
      );
    }

    return users;
  }, [allUsers, loggedUser, searchQuery]);

  // Check if logged-in user is following a specific user
  const isFollowingUser = (user) => {
    if (!loggedUser || !user.follower) return false;
    return user.follower.some((follower) => follower._id === loggedUser._id);
  };

  // Handle follow/unfollow toggle
  const handleFollowToggle = async (user) => {
    if (!user) return;

    const isFollowing = isFollowingUser(user);

    try {
      if (isFollowing) {
        // Unfollow
        await unfollowUser({
          variables: { followingId: user._id },
        });
      } else {
        // Follow
        await followUser({
          variables: { followingId: user._id },
        });
      }
    } catch (error) {
      console.error("Follow/Unfollow error:", error);
    }
  };

  // Navigate to user profile (OTHER user, not logged-in user)
  const handleUserPress = (userId) => {
    navigation.navigate("SubMain", {
      screen: "ProfileOther",
      params: { userId },
    });
  };

  // Render individual user item
  const renderUserItem = (user) => {
    const isFollowing = isFollowingUser(user);

    return (
      <TouchableOpacity
        key={user._id}
        style={searchStyles.userItem}
        onPress={() => handleUserPress(user._id)}
        activeOpacity={0.9}
      >
        <Image
          source={{
            uri: user.avatarUrl || "https://via.placeholder.com/40",
          }}
          style={searchStyles.profilePic}
          resizeMode="cover"
        />
        <View style={searchStyles.userInfo}>
          <Text style={searchStyles.userUsername}>{user.username}</Text>
          <Text style={searchStyles.userName}>{user.name || "No name"}</Text>
        </View>
        <TouchableOpacity
          style={
            isFollowing ? searchStyles.btnFollowing : searchStyles.btnFollow
          }
          onPress={() => handleFollowToggle(user)}
          activeOpacity={0.8}
          disabled={followLoading || unfollowLoading}
        >
          {followLoading || unfollowLoading ? (
            <ActivityIndicator
              size="small"
              color={isFollowing ? "#262626" : "#ffffff"}
            />
          ) : (
            <Text
              style={
                isFollowing
                  ? searchStyles.btnFollowingText
                  : searchStyles.btnFollowText
              }
            >
              {isFollowing ? "Following" : "Follow"}
            </Text>
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={searchStyles.container}>
        <View style={searchStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#0095f6" />
          <Text style={searchStyles.loadingText}>Loading users...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (error) {
    return (
      <SafeAreaView style={searchStyles.container}>
        <View style={searchStyles.errorContainer}>
          <Text style={searchStyles.errorText}>Error loading users</Text>
          <Text style={searchStyles.errorMessage}>{error.message}</Text>
          <TouchableOpacity
            style={searchStyles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={searchStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={searchStyles.container} edges={["top"]}>
      {/* Search Input */}
      <View style={searchStyles.searchInputWrapper}>
        <View style={searchStyles.searchInputContainer}>
          <Ionicons
            name="search-outline"
            size={16}
            color="#8e8e8e"
            style={searchStyles.searchIcon}
          />
          <TextInput
            style={[
              searchStyles.searchInput,
              isFocused && searchStyles.searchInputFocused,
            ]}
            placeholder="Search by name or username"
            placeholderTextColor="#8e8e8e"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      {/* Search Results */}
      <ScrollView style={searchStyles.searchResults}>
        {filteredUsers.length === 0 ? (
          <View style={searchStyles.emptyContainer}>
            <Text style={searchStyles.emptyText}>
              {searchQuery.trim() ? "No users found" : "No users to display"}
            </Text>
          </View>
        ) : (
          filteredUsers.map((user) => renderUserItem(user))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
