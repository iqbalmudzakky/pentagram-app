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
  handleToDetailUser,
  userLogged,
}) {
  // adding tag post
  return (
    <View style={homeStyles.postContainer}>
      {/* Post Header */}
      <View style={homeStyles.postHeader}>
        <Image
          source={{
            uri:
              post.authorDetail.avatarUrl || "https://via.placeholder.com/40",
          }}
          style={homeStyles.profilePic}
          resizeMode="cover"
        />
        <Text style={homeStyles.postUsername}>
          {post.authorDetail.username}
        </Text>
      </View>

      {/* Post Image */}
      <Image
        source={{ uri: post.imgUrl }}
        style={homeStyles.postImage}
        resizeMode="cover"
      />

      {/* Post Actions */}
      <View style={homeStyles.postActions}>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleLike(post._id)}
        >
          {post.likes.some((like) => like.username === userLogged.username) ? (
            <Ionicons name="heart" size={24} color="red" />
          ) : (
            <Ionicons name="heart-outline" size={24} color="#262626" />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleComment(post._id)}
        >
          <Ionicons name="chatbubble-outline" size={24} color="#262626" />
        </TouchableOpacity>
        <TouchableOpacity
          style={homeStyles.actionBtn}
          onPress={() => handleShare(post._id)}
        >
          <Ionicons name="paper-plane-outline" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Post Likes */}
      <TouchableOpacity
        style={homeStyles.postLikes}
        onPress={() => handleViewLikes(post._id)}
      >
        <Text style={homeStyles.postLikesText}>
          {post.likes.length.toLocaleString()} likes
        </Text>
      </TouchableOpacity>

      {/* Post Caption */}
      <View style={homeStyles.postCaption}>
        <Text
          style={homeStyles.captionUsername}
          onPress={() => {
            handleToDetailUser(post.authorDetail._id);
          }}
        >
          {post.authorDetail.username}
        </Text>
        <Text style={homeStyles.captionText}>{post.content}</Text>
      </View>

      {/* Post Tags */}
      <View style={homeStyles.postTags}>
        {post.tags &&
          post.tags.map((tag, index) => (
            <Text key={index} style={homeStyles.tagText}>
              {tag}
            </Text>
          ))}
      </View>

      {/* Post Comments Link */}
      <TouchableOpacity
        style={homeStyles.postCommentsLink}
        onPress={() => handleViewComments(post._id)}
      >
        <Text style={homeStyles.postCommentsText}>
          View all {post.comments.length} comments
        </Text>
      </TouchableOpacity>

      {/* Post Timestamp */}
      <Text style={homeStyles.postTimestamp}>{post.timeAgo}</Text>
    </View>
  );
}
