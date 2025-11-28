import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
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
  headerTitle: {
    fontSize: 24,
    fontWeight: "600",
    fontFamily: "Courier",
    color: "#262626",
  },
  headerBack: {
    fontSize: 14,
    color: "#0095f6",
    fontWeight: "500",
  },
  homeContainer: {
    backgroundColor: "#fafafa",
    paddingBottom: 20,
  },
  postsFeed: {
    paddingTop: 8,
  },
  postContainer: {
    backgroundColor: "#ffffff",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    overflow: "hidden",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  profilePic: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },
  postUsername: {
    fontWeight: "600",
    fontSize: 14,
    color: "#262626",
  },
  postImage: {
    width: "100%",
    height: 400,
  },
  postActions: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 16,
    gap: 16,
    alignItems: "center",
  },
  actionBtn: {
    padding: 4,
  },
  actionBtnText: {
    fontSize: 24,
    color: "#262626",
  },
  postLikes: {
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  postLikesText: {
    color: "#262626",
    fontWeight: "600",
    fontSize: 14,
  },
  postCaption: {
    paddingHorizontal: 16,
    fontSize: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  captionUsername: {
    fontWeight: "600",
    marginRight: 6,
    color: "#262626",
  },
  captionText: {
    color: "#262626",
    fontSize: 14,
  },
  postCommentsLink: {
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#8e8e8e",
    marginBottom: 8,
  },
  postCommentsText: {
    color: "#8e8e8e",
    fontSize: 14,
  },
  postTimestamp: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    fontSize: 10,
    color: "#8e8e8e",
    textTransform: "uppercase",
  },
  postTags: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  tagText: {
    marginRight: 8,
    color: "#0095f6",
  },
});
