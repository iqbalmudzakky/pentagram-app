import { StyleSheet } from "react-native";

export const searchStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  searchInputWrapper: {
    padding: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
    backgroundColor: "#ffffff",
  },
  searchInputContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingLeft: 36,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    backgroundColor: "#efefef",
    fontSize: 14,
    color: "#262626",
  },
  searchInputFocused: {
    borderColor: "#a8a8a8",
    backgroundColor: "#ffffff",
  },
  searchResults: {
    paddingVertical: 8,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  userItemActive: {
    backgroundColor: "#fafafa",
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },
  userInfo: {
    flex: 1,
  },
  userUsername: {
    fontWeight: "600",
    fontSize: 14,
    color: "#262626",
    marginBottom: 2,
  },
  userName: {
    fontSize: 14,
    color: "#8e8e8e",
  },
  btnFollow: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#0095f6",
    borderRadius: 6,
  },
  btnFollowText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },
  btnFollowing: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#efefef",
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 6,
  },
  btnFollowingText: {
    color: "#262626",
    fontSize: 13,
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#8e8e8e",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#0095f6",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
  },
});
