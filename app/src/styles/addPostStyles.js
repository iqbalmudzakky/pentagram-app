import { StyleSheet } from "react-native";

export const addPostStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  headerAddPost: {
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
  headerTitleCentered: {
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
  addPostContainer: {
    backgroundColor: "#ffffff",
    flex: 1,
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1,
  },
  addPostForm: {
    flexDirection: "column",
    gap: 16,
  },
  formGroup: {
    flexDirection: "column",
    gap: 8,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#262626",
  },
  inputFieldAddPost: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    backgroundColor: "#fafafa",
    fontSize: 14,
    color: "#262626",
  },
  inputFieldFocused: {
    borderColor: "#a8a8a8",
    backgroundColor: "#ffffff",
  },
  uploadPreview: {
    width: "100%",
    height: 300,
    backgroundColor: "#fafafa",
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  captionTextarea: {
    width: "100%",
    minHeight: 100,
    padding: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    backgroundColor: "#fafafa",
    fontSize: 14,
    color: "#262626",
    textAlignVertical: "top",
  },
  captionTextareaFocused: {
    borderColor: "#a8a8a8",
    backgroundColor: "#ffffff",
  },
  btnPrimary: {
    width: "100%",
    padding: 12,
    backgroundColor: "#0095f6",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  btnPrimaryText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
