import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { homeStyles } from "../styles/homeStyles";

export default function CardPost({
  post,
  handleLike,
  handleComment,
  handleShare,
  handleViewLikes,
  handleViewComments,
}) {
  return (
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
}
