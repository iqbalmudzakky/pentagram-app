import { StyleSheet } from "react-native";

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  headerProfile: {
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
    fontSize: 14,
    color: "#0095f6",
    fontWeight: "500",
  },
  headerTitleProfile: {
    fontSize: 16,
    fontWeight: "600",
    color: "#262626",
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -40 }],
  },
  headerSpacer: {
    width: 60,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  profileInfoSection: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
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
    fontSize: 14,
    color: "#262626",
    marginBottom: 8,
  },
  profileBio: {
    fontSize: 14,
    color: "#262626",
    marginBottom: 16,
    lineHeight: 20,
    textAlign: "center",
  },
  profileStatsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  statItemProfile: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: "#262626",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#8e8e8e",
  },
  postsGridSection: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  postsGridHeader: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontSize: 12,
    fontWeight: "600",
    color: "#8e8e8e",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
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
    backgroundColor: "#fafafa",
  },
  profileListSection: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  profileListHeader: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontSize: 12,
    fontWeight: "600",
    color: "#8e8e8e",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  profileList: {
    flexDirection: "column",
  },
  profileListItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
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
    fontWeight: "600",
    fontSize: 14,
    color: "#262626",
    marginBottom: 2,
  },
  profileListName: {
    fontSize: 14,
    color: "#8e8e8e",
  },
});
