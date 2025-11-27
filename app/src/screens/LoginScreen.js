import { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@apollo/client/react";

import { loginStyles } from "../styles/loginStyles";
import { LOGIN_USER } from "../services/authService";
import { AuthContext } from "../contexts/authContext";
import client from "../services/api";

export default function LoginScreen() {
  const [loginMutation, { loading }] = useMutation(LOGIN_USER);
  const navigation = useNavigation();
  const authContext = useContext(AuthContext);

  // DEBUG: Log the entire context to see what's available
  console.log("🔍 LoginScreen - AuthContext:", authContext);
  console.log("🔍 LoginScreen - login function:", typeof authContext?.login);

  const { login: authLogin } = authContext;

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      // Validate input
      if (!form.username || !form.password) {
        Alert.alert("Validation Error", "Please enter username and password");
        return;
      }

      console.log("🔐 Attempting login...");
      console.log("🔐 Username:", form.username);
      console.log("🔐 authLogin available:", typeof authLogin);

      // Check if authLogin is available
      if (!authLogin || typeof authLogin !== "function") {
        throw new Error(
          "Authentication context not available. Please restart the app."
        );
      }

      // Execute GraphQL login mutation
      console.log(form, "<<< sebelum login");

      const result = await loginMutation({
        variables: {
          username: form.username,
          password: form.password,
        },
      });

      console.log("✅ Login mutation result:", JSON.stringify(result, null, 2));

      // Check if result has data
      if (!result) {
        throw new Error("No response from server");
      }

      if (result.errors && result.errors.length > 0) {
        throw new Error(result.errors[0].message);
      }

      if (!result.data) {
        throw new Error("Invalid response from server - no data field");
      }

      if (!result.data.login) {
        throw new Error("Invalid response from server - no login field");
      }

      // Extract token and user from response
      const { token, user } = result.data.login;

      if (!token) {
        throw new Error("No token received from server");
      }

      console.log("✅ Token received:", token.substring(0, 20) + "...");
      console.log("✅ User data:", user);

      // Save credentials using AuthContext
      const loginSuccess = await authLogin(token, user);

      if (loginSuccess) {
        console.log("✅ Login successful!");

        // Reset Apollo cache to apply new auth headers
        await client.resetStore();
        console.log("✅ Apollo cache reset");

        // Show success message
        // Alert.alert("Success", `Welcome back, ${user?.username || "User"}!`, [
        //   { text: "OK" },
        // ]);
      } else {
        throw new Error("Failed to save login credentials");
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      console.error("❌ Error type:", err.constructor.name);
      console.error("❌ Error message:", err.message);
      console.error("❌ Error details:", {
        message: err.message,
        graphQLErrors: err.graphQLErrors,
        networkError: err.networkError,
        name: err.name,
      });

      let errorMessage = "An error occurred during login";

      // Check for GraphQL errors first
      if (err.graphQLErrors && err.graphQLErrors.length > 0) {
        errorMessage = err.graphQLErrors[0].message;
      }
      // Check for network errors
      else if (err.networkError) {
        if (err.networkError.statusCode === 401) {
          errorMessage =
            "Authentication failed. Please check your credentials.";
        } else {
          errorMessage = `Network error: ${
            err.networkError.message || "Please check your connection"
          }`;
        }
      }
      // Use the error message if available
      else if (err.message) {
        errorMessage = err.message;
      }

      Alert.alert("Login Error", errorMessage);
    }
  };

  if (loading) {
    return (
      <View style={loginStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#0095f6" />
        <Text style={{ marginTop: 10, color: "#8e8e8e" }}>Logging in...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={loginStyles.authContainer}>
          <View style={loginStyles.authBox}>
            <Text style={loginStyles.authLogo}>Pentagram</Text>

            <View style={loginStyles.authForm}>
              <TextInput
                style={loginStyles.inputField}
                placeholder="Username"
                value={form.username}
                onChangeText={(value) => setForm({ ...form, username: value })}
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={loginStyles.inputField}
                placeholder="Password"
                value={form.password}
                onChangeText={(value) => setForm({ ...form, password: value })}
                secureTextEntry
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TouchableOpacity
                style={[loginStyles.btnPrimary, loading && { opacity: 0.6 }]}
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={loading}
              >
                <Text style={loginStyles.btnPrimaryText}>
                  {loading ? "Logging in..." : "Login"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={loginStyles.authLink}>
              <Text style={{ fontSize: 14, color: "#262626" }}>
                Don't have an account?{" "}
                <Text
                  style={loginStyles.authLinkText}
                  onPress={() => !loading && navigation.navigate("Register")}
                >
                  Register
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
