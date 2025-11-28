import { StyleSheet } from "react-native";

export const likesStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  /* HEADER */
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
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "Courier New",
  },

  /* LIST SECTION */
  likesList: {
    paddingVertical: 8,
  },

  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },

  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },

  userInfo: {
    flex: 1,
  },

  userUsername: {
    fontWeight: "600",
    fontSize: 14,
  },

  userName: {
    fontSize: 14,
    color: "#8e8e8e",
  },

  /* FOLLOW BUTTON */
  btnFollowSmall: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#0095f6",
    borderRadius: 6,
  },

  btnFollowSmallText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },

  btnUnfollowSmall: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 6,
  },

  btnUnfollowSmallText: {
    color: "#262626",
    fontSize: 13,
    fontWeight: "600",
  },
});
