import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { likesStyles } from "../styles/ViewLikeStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { GET_VIEW_LIKES } from "../services/postService";
import { useMutation, useQuery } from "@apollo/client/react";
import { homeStyles } from "../styles/homeStyles";
import { AuthContext } from "../contexts/authContext";
import {
  FOLLOW_USER,
  GET_USER_BY_ID,
  UNFOLLOW_USER,
} from "../services/userServices";

export default function LikesScreen() {
  // Follow mutation
  const [followUser, { loading: followLoading }] = useMutation(FOLLOW_USER, {
    onCompleted: () => {
      refetchLoggedUser();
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
        refetchLoggedUser();
      },
      onError: (error) => {
        Alert.alert("Error", error.message);
      },
    }
  );

  const navigation = useNavigation();
  const route = useRoute();
  const { postId } = route.params || {};

  // get detail data user logged, for follow/unfollow button
  const { user } = useContext(AuthContext);
  const { data: loggedUserData, refetch: refetchLoggedUser } = useQuery(
    GET_USER_BY_ID,
    {
      variables: { _id: user?._id },
      skip: !user?._id,
      fetchPolicy: "network-only",
    }
  );
  const idUserLiked =
    loggedUserData?.getUserById.following.map((user) => user._id) || [];

  // fetch post details to get likes
  const { data, loading, error } = useQuery(GET_VIEW_LIKES, {
    variables: { getViewLikesId: postId },
    skip: !postId,
    fetchPolicy: "network-only",
  });

  // const [likes, setLikes] = useState([
  //   {
  //     id: 1,
  //     username: "sarah_smith",
  //     name: "Sarah Smith",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: false,
  //   },
  //   {
  //     id: 2,
  //     username: "mike_jones",
  //     name: "Mike Jones",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: true,
  //   },
  //   {
  //     id: 3,
  //     username: "emma_wilson",
  //     name: "Emma Wilson",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: false,
  //   },
  //   {
  //     id: 4,
  //     username: "alex_photo",
  //     name: "Alex Johnson",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: true,
  //   },
  //   {
  //     id: 5,
  //     username: "travel_lover",
  //     name: "Travel Enthusiast",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: false,
  //   },
  //   {
  //     id: 6,
  //     username: "photo_ninja",
  //     name: "Photography Ninja",
  //     avatar: "https://via.placeholder.com/40",
  //     isFollowing: true,
  //   },
  // ]);

  const handleFollowToggle = async (id) => {
    try {
      if (idUserLiked.includes(id)) {
        // Unfollow
        console.log("🔄 Unfollowing user...");
        await unfollowUser({
          variables: { followingId: id },
        });
        console.log("✅ Unfollowed successfully");
        // Alert.alert("Success", `Unfollowed ${profileUser.username}`);
      } else {
        // Follow
        console.log("🔄 Following user...");
        await followUser({
          variables: { followingId: id },
        });
        console.log("✅ Followed successfully");
        // Alert.alert("Success", `Now following ${profileUser.username}`);
      }
    } catch (error) {
      console.error("❌ Follow/Unfollow error:", error);
      Alert.alert("Error", error.message || "Failed to update follow status");
    }
  };

  const handleToDetailUser = (userId) => {
    console.log("Navigate to Profile Other User:", userId);
    navigation.navigate("SubMain", {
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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={likesStyles.container}>
        {/* Header */}
        <View style={likesStyles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#0095f6" />
          </TouchableOpacity>

          <Text style={likesStyles.headerTitle}>Likes</Text>

          <View style={{ width: 24 }} />
        </View>

        {/* Likes List */}
        <ScrollView style={likesStyles.likesList}>
          {data?.getViewLikes.userLike.map((user) => (
            <View key={user._id} style={likesStyles.userItem}>
              <Image
                source={{ uri: user.avatarUrl }}
                style={likesStyles.profilePic}
              />

              <View style={likesStyles.userInfo}>
                <Text
                  style={likesStyles.userUsername}
                  onPress={() => handleToDetailUser(user._id)}
                >
                  {user.username}
                </Text>
                <Text
                  style={likesStyles.userName}
                  onPress={() => handleToDetailUser(user._id)}
                >
                  {user.name}
                </Text>
              </View>

              <TouchableOpacity
                style={
                  idUserLiked.includes(user._id)
                    ? likesStyles.btnUnfollowSmall
                    : likesStyles.btnFollowSmall
                }
                onPress={() => handleFollowToggle(user._id)}
              >
                <Text
                  style={
                    idUserLiked.includes(user._id)
                      ? likesStyles.btnUnfollowSmallText
                      : likesStyles.btnFollowSmallText
                  }
                >
                  {idUserLiked.includes(user._id) ? "Following" : "Follow"}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Likes List */}
        {/* <ScrollView style={likesStyles.likesList}>
          {likes.map((user) => (
            <View key={user.id} style={likesStyles.userItem}>
              <Image
                source={{ uri: user.avatar }}
                style={likesStyles.profilePic}
              />

              <View style={likesStyles.userInfo}>
                <Text style={likesStyles.userUsername}>{user.username}</Text>
                <Text style={likesStyles.userName}>{user.name}</Text>
              </View>

              <TouchableOpacity
                style={
                  user.isFollowing
                    ? likesStyles.btnUnfollowSmall
                    : likesStyles.btnFollowSmall
                }
                onPress={() => toggleFollow(user.id)}
              >
                <Text
                  style={
                    user.isFollowing
                      ? likesStyles.btnUnfollowSmallText
                      : likesStyles.btnFollowSmallText
                  }
                >
                  {user.isFollowing ? "Following" : "Follow"}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView> */}
      </View>
    </SafeAreaView>
  );
}
