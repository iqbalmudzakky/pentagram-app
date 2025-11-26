import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { searchStyles } from "../styles/searchStyles";

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Mock user data with follow status
  const [users, setUsers] = useState([
    {
      id: 1,
      username: "johndoe",
      name: "John Doe",
      profilePic:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVe88A77vOpTzUjVqQf2Zq2lqdyB6KtHIwUg&s",
      isFollowing: false,
    },
    {
      id: 2,
      username: "janedoe",
      name: "Jane Doe",
      profilePic: "https://via.placeholder.com/40",
      isFollowing: true,
    },
    {
      id: 3,
      username: "traveler_mike",
      name: "Mike Anderson",
      profilePic: "https://via.placeholder.com/40",
      isFollowing: false,
    },
    {
      id: 4,
      username: "sarah_smith",
      name: "Sarah Smith",
      profilePic: "https://via.placeholder.com/40",
      isFollowing: true,
    },
    {
      id: 5,
      username: "emma_wilson",
      name: "Emma Wilson",
      profilePic: "https://via.placeholder.com/40",
      isFollowing: false,
    },
    {
      id: 6,
      username: "alex_photo",
      name: "Alex Johnson",
      profilePic: "https://via.placeholder.com/40",
      isFollowing: false,
    },
  ]);

  const handleFollowToggle = (userId) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  const handleUserPress = (userId) => {
    console.log("Navigate to user profile:", userId);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderUserItem = (user) => (
    <TouchableOpacity
      key={user.id}
      style={searchStyles.userItem}
      onPress={() => handleUserPress(user.id)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: user.profilePic }}
        style={searchStyles.profilePic}
        resizeMode="cover"
      />
      <View style={searchStyles.userInfo}>
        <Text style={searchStyles.userUsername}>{user.username}</Text>
        <Text style={searchStyles.userName}>{user.name}</Text>
      </View>
      <TouchableOpacity
        style={
          user.isFollowing ? searchStyles.btnFollowing : searchStyles.btnFollow
        }
        onPress={() => handleFollowToggle(user.id)}
        activeOpacity={0.8}
      >
        <Text
          style={
            user.isFollowing
              ? searchStyles.btnFollowingText
              : searchStyles.btnFollowText
          }
        >
          {user.isFollowing ? "Following" : "Follow"}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={searchStyles.container}>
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
        {filteredUsers.map((user) => renderUserItem(user))}
      </ScrollView>
    </SafeAreaView>
  );
}
