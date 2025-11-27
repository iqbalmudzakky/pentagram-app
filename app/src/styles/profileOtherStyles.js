import { StyleSheet } from "react-native";

export const profileOtherStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  headerProfile: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
    backgroundColor: "#ffffff",
  },
  headerBack: {
    fontSize: 16,
    color: "#0095f6",
    fontWeight: "500",
  },
  headerTitleProfile: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
  },
  headerSpacer: {
    width: 60,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  profileInfoSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
  },
  profilePhotoWrapper: {
    alignItems: "center",
    marginBottom: 16,
  },
  profilePhotoLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#dbdbdb",
  },
  profileDetails: {
    alignItems: "center",
  },
  profileUsernameLarge: {
    fontSize: 20,
    fontWeight: "600",
    color: "#262626",
    marginBottom: 4,
  },
  profileFullname: {
    fontSize: 16,
    color: "#8e8e8e",
    marginBottom: 8,
  },
  profileBio: {
    fontSize: 14,
    color: "#262626",
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  followButton: {
    backgroundColor: "#0095f6",
    paddingVertical: 8,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 8,
  },
  followButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  followingButton: {
    backgroundColor: "#efefef",
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },
  followingButtonText: {
    color: "#262626",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  profileStatsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
  },
  statItemProfile: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: "#262626",
  },
  statLabel: {
    fontSize: 13,
    color: "#8e8e8e",
    marginTop: 4,
  },
  postsGridSection: {
    paddingVertical: 16,
  },
  postsGridHeader: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 1,
  },
  gridItem: {
    width: "33.33%",
    aspectRatio: 1,
    padding: 1,
  },
  gridItemImage: {
    width: "100%",
    height: "100%",
  },
  profileListSection: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#dbdbdb",
  },
  profileListHeader: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  profileList: {
    paddingHorizontal: 16,
  },
  profileListItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  profileListPic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },
  profileListInfo: {
    flex: 1,
  },
  profileListUsername: {
    fontSize: 14,
    fontWeight: "600",
    color: "#262626",
    marginBottom: 2,
  },
  profileListName: {
    fontSize: 14,
    color: "#8e8e8e",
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
  noPostsText: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    marginTop: 20,
    paddingHorizontal: 16,
  },
  noFollowersText: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  noFollowingText: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
