import { StyleSheet } from "react-native";

export const loginStyles = StyleSheet.create({
  authContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100%",
    padding: 20,
    backgroundColor: "#fafafa",
  },
  authBox: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    padding: 40,
    paddingHorizontal: 24,
    width: "100%",
    maxWidth: 350,
  },
  authLogo: {
    fontSize: 36,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 32,
    fontFamily: "Courier",
    color: "#262626",
  },
  authForm: {
    flexDirection: "column",
    gap: 8,
  },
  inputField: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 4,
    backgroundColor: "#fafafa",
    fontSize: 14,
    marginBottom: 8,
    color: "#262626",
  },
  inputFieldFocused: {
    borderColor: "#a8a8a8",
    backgroundColor: "#ffffff",
  },
  btnPrimary: {
    width: "100%",
    padding: 12,
    backgroundColor: "#0095f6",
    borderRadius: 8,
    marginTop: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPrimaryText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  btnPrimaryActive: {
    backgroundColor: "#0084e0",
  },
  authLink: {
    textAlign: "center",
    marginTop: 24,
    fontSize: 14,
    color: "#262626",
  },
  authLinkText: {
    color: "#0095f6",
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
});
