import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const commentStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  // Header Styles
  header: {
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerBack: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  headerBackText: {
    fontSize: 14,
    color: "#0095f6",
    fontWeight: "400",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
    position: "absolute",
    left: width / 2,
    transform: [{ translateX: -40 }], // Approximate center based on text width
  },

  headerSpacer: {
    width: 50,
  },

  // Comments Container
  commentsContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  commentsContent: {
    paddingBottom: 20,
  },

  // Comment Item
  commentItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },

  profilePic: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },

  commentContent: {
    flex: 1,
  },

  commentUsername: {
    fontWeight: "600",
    fontSize: 14,
    color: "#262626",
    marginBottom: 4,
  },

  commentText: {
    fontSize: 14,
    color: "#262626",
    marginBottom: 4,
    lineHeight: 18,
  },

  commentTimestamp: {
    fontSize: 12,
    color: "#8e8e8e",
  },

  // Comment Input Container
  commentInputContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#dbdbdb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  commentInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 20,
    fontSize: 14,
    backgroundColor: "#fafafa",
    color: "#262626",
  },

  commentSendBtn: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },

  commentSendBtnText: {
    color: "#0095f6",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default commentStyles;
