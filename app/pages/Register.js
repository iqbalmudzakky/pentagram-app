import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  return (
    <View style={styles.authContainer}>
      <View style={styles.authBox}>
        <Text style={styles.authLogo}>Instagram</Text>

        <View style={styles.authForm}>
          <TextInput
            type="text"
            style={styles.inputField}
            placeholder="Full Name"
            required=""
          />
          <TextInput
            type="text"
            style={styles.inputField}
            placeholder="Username"
            required=""
          />
          <TextInput
            type="email"
            style={styles.inputField}
            placeholder="Email"
            required=""
          />
          <TextInput
            type="password"
            style={styles.inputField}
            placeholder="Password"
            required=""
          />
          <button type="submit" className="btn-primary">
            Register
          </button>
        </View>

        <View className="auth-link">
          Already have an account? <a href="./login.html">Login</a>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  "*": { margin: "0", padding: "0", boxSizing: "border-box" },
  body: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,\n    Arial, sans-serif',
    backgroundColor: "#fafafa",
    color: "#262626",
    lineHeight: 1.5,
    maxWidth: "430px",
    margin: "0 auto",
    minHeight: "100vh",
  },
  ".header": {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #dbdbdb",
    padding: "12px 16px",
    position: "sticky",
    top: "0",
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ".header-title": {
    fontSize: "24px",
    fontWeight: 600,
    fontFamily: '"Courier New", monospace',
  },
  ".header-back": {
    fontSize: "14px",
    color: "#0095f6",
    textDecoration: "none",
    cursor: "pointer",
  },
  authContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "20px",
    backgroundColor: "#fafafa",
  },
  authBox: {
    backgroundColor: "#ffffff",
    border: "1px solid #dbdbdb",
    borderRadius: "8px",
    padding: "40px 24px",
    width: "100%",
    maxWidth: "350px",
  },
  authLogo: {
    fontSize: "36px",
    fontWeight: 600,
    textAlign: "center",
    marginBottom: "32px",
    fontFamily: '"Courier New", monospace',
  },
  authForm: { display: "flex", flexDirection: "column", gap: "8px" },
  inputField: {
    width: "100%",
    padding: "12px",
    border: "1px solid #dbdbdb",
    borderRadius: "4px",
    backgroundColor: "#fafafa",
    fontSize: "14px",
    outline: "none",
  },
  ".input-field:focus": { borderColor: "#a8a8a8", backgroundColor: "#ffffff" },
  ".btn-primary": {
    width: "100%",
    padding: "12px",
    backgroundColor: "#0095f6",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "12px",
  },
  ".btn-primary:active": { backgroundColor: "#0084e0" },
  ".auth-link": {
    textAlign: "center",
    marginTop: "24px",
    fontSize: "14px",
    color: "#262626",
  },
  ".auth-link a": { color: "#0095f6", textDecoration: "none", fontWeight: 600 },
  ".post-container": {
    backgroundColor: "#ffffff",
    marginBottom: "12px",
    border: "1px solid #dbdbdb",
    borderRadius: "8px",
    overflow: "hidden",
  },
  ".post-header": {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    gap: "12px",
  },
  ".profile-pic": {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "1px solid #dbdbdb",
  },
  ".post-username": { fontWeight: 600, fontSize: "14px", color: "#262626" },
  ".post-image": {
    width: "100%",
    display: "block",
    maxHeight: "500px",
    objectFit: "cover",
  },
  ".post-actions": {
    display: "flex",
    padding: "8px 16px",
    gap: "16px",
    alignItems: "center",
  },
  ".action-btn": {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "24px",
    padding: "4px",
    color: "#262626",
  },
  ".post-likes": {
    padding: "0 16px",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "8px",
  },
  ".post-caption": { padding: "0 16px", fontSize: "14px", marginBottom: "8px" },
  ".caption-username": { fontWeight: 600, marginRight: "6px" },
  ".post-comments-link": {
    padding: "0 16px",
    fontSize: "14px",
    color: "#8e8e8e",
    marginBottom: "8px",
    cursor: "pointer",
  },
  ".post-timestamp": {
    padding: "0 16px 12px",
    fontSize: "10px",
    color: "#8e8e8e",
    textTransform: "uppercase",
  },
  ".home-container": { backgroundColor: "#fafafa", paddingBottom: "20px" },
  ".posts-feed": { paddingTop: "8px" },
  ".add-post-container": {
    backgroundColor: "#ffffff",
    minHeight: "calc(100vh - 60px)",
    padding: "20px",
  },
  ".upload-preview": {
    width: "100%",
    height: "300px",
    backgroundColor: "#fafafa",
    border: "2px dashed #dbdbdb",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
    color: "#8e8e8e",
    fontSize: "14px",
    cursor: "pointer",
  },
  ".upload-preview img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "8px",
  },
  ".caption-textarea": {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    border: "1px solid #dbdbdb",
    borderRadius: "8px",
    backgroundColor: "#fafafa",
    fontSize: "14px",
    fontFamily: "inherit",
    resize: "vertical",
    outline: "none",
    marginBottom: "20px",
  },
  ".caption-textarea:focus": {
    borderColor: "#a8a8a8",
    backgroundColor: "#ffffff",
  },
  ".comments-container": {
    backgroundColor: "#ffffff",
    minHeight: "calc(100vh - 60px)",
    paddingBottom: "70px",
  },
  ".comment-item": {
    padding: "12px 16px",
    display: "flex",
    gap: "12px",
    borderBottom: "1px solid #efefef",
  },
  ".comment-content": { flex: 1 },
  ".comment-username": {
    fontWeight: 600,
    fontSize: "14px",
    marginBottom: "4px",
  },
  ".comment-text": { fontSize: "14px", color: "#262626", marginBottom: "4px" },
  ".comment-timestamp": { fontSize: "12px", color: "#8e8e8e" },
  ".comment-input-container": {
    position: "fixed",
    bottom: "0",
    left: "0",
    right: "0",
    maxWidth: "430px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderTop: "1px solid #dbdbdb",
    padding: "12px 16px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  ".comment-input": {
    flex: 1,
    padding: "10px 12px",
    border: "1px solid #dbdbdb",
    borderRadius: "20px",
    fontSize: "14px",
    outline: "none",
  },
  ".comment-send-btn": {
    background: "none",
    border: "none",
    color: "#0095f6",
    fontWeight: 600,
    fontSize: "14px",
    cursor: "pointer",
    padding: "8px",
  },
  ".search-container": { backgroundColor: "#ffffff", minHeight: "100vh" },
  ".search-input-wrapper": {
    padding: "12px 16px",
    borderBottom: "1px solid #dbdbdb",
    backgroundColor: "#ffffff",
    position: "sticky",
    top: "60px",
    zIndex: 99,
  },
  ".search-input": {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #dbdbdb",
    borderRadius: "8px",
    backgroundColor: "#efefef",
    fontSize: "14px",
    outline: "none",
  },
  ".search-results": { padding: "8px 0" },
  ".user-item": {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    gap: "12px",
    cursor: "pointer",
  },
  ".user-item:active": { backgroundColor: "#fafafa" },
  ".user-info": { flex: 1 },
  ".user-username": { fontWeight: 600, fontSize: "14px", marginBottom: "2px" },
  ".user-name": { fontSize: "14px", color: "#8e8e8e" },
  ".profile-container": { backgroundColor: "#ffffff", minHeight: "100vh" },
  ".profile-header": {
    padding: "24px 16px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  ".profile-pic-large": {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "1px solid #dbdbdb",
  },
  ".profile-info": { flex: 1 },
  ".profile-username-large": {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "8px",
  },
  ".profile-name": { fontSize: "14px", color: "#262626", marginBottom: "4px" },
  ".profile-stats": {
    display: "flex",
    gap: "20px",
    padding: "12px 16px",
    borderTop: "1px solid #dbdbdb",
    borderBottom: "1px solid #dbdbdb",
  },
  ".stat-item": { textAlign: "center", flex: 1 },
  ".stat-count": { fontSize: "16px", fontWeight: 600, display: "block" },
  ".stat-label": { fontSize: "12px", color: "#8e8e8e" },
  ".btn-follow": {
    width: "100%",
    padding: "8px",
    backgroundColor: "#0095f6",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "12px",
  },
  ".btn-unfollow": {
    width: "100%",
    padding: "8px",
    backgroundColor: "#ffffff",
    color: "#262626",
    border: "1px solid #dbdbdb",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "12px",
  },
  ".followers-container": { backgroundColor: "#ffffff", minHeight: "100vh" },
  ".tabs": { display: "flex", borderBottom: "1px solid #dbdbdb" },
  ".tab": {
    flex: 1,
    padding: "12px",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    borderBottom: "2px solid transparent",
  },
  ".tab.active": { borderBottomColor: "#262626" },
  ".followers-list,\n.following-list": { padding: "8px 0" },
  ".user-item .btn-follow-small": {
    padding: "6px 16px",
    backgroundColor: "#0095f6",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },
  ".user-item .btn-unfollow-small": {
    padding: "6px 16px",
    backgroundColor: "#ffffff",
    color: "#262626",
    border: "1px solid #dbdbdb",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },
  ".likes-container": { backgroundColor: "#ffffff", minHeight: "100vh" },
  ".likes-list": { padding: "8px 0" },
  ".container": { maxWidth: "430px", margin: "0 auto" },
  ".text-center": { textAlign: "center" },
  ".mt-1": { marginTop: "8px" },
  ".mt-2": { marginTop: "16px" },
  ".mb-1": { marginBottom: "8px" },
  ".mb-2": { marginBottom: "16px" },
});
