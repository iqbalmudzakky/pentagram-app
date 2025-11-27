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
  const [loginMutation, { loading }] = useMutation(LOGIN_USER, {
    errorPolicy: "all", // Important: capture errors in result
  });
  const navigation = useNavigation();
  const authContext = useContext(AuthContext);

  const { login: authLogin } = authContext;

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
    console.log("🔐 Login attempt:", form.username);
    setErrorMessage("");

    try {
      const result = await loginMutation({
        variables: {
          username: form.username,
          password: form.password,
        },
      });

      console.log("✅ Login result:", result);
      console.log("✅ Login result.error:", result.error);

      // Check for errors in result (singular: result.error)
      if (result.error) {
        const errorMsg = result.error.message;
        console.log("📝 Error from result.error:", errorMsg);
        setErrorMessage(errorMsg);
        return;
      }

      const { token, user } = result.data.login;
      await authLogin(token, user);
      await client.resetStore();

      console.log("✅ Login successful");
    } catch (err) {
      console.log("❌ Login error:", err);
      console.log("❌ GraphQL Errors:", err.graphQLErrors);
      console.log("❌ Network Error:", err.networkError);

      let errorMsg = "Login failed";

      if (err.graphQLErrors && err.graphQLErrors.length > 0) {
        errorMsg = err.graphQLErrors[0].message;
      } else if (err.networkError && err.networkError.result) {
        if (
          err.networkError.result.errors &&
          err.networkError.result.errors.length > 0
        ) {
          errorMsg = err.networkError.result.errors[0].message;
        }
      } else if (err.message) {
        errorMsg = err.message;
      }

      console.log("📝 Error message to display:", errorMsg);
      setErrorMessage(errorMsg);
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
              {/* Error Message Display */}
              {errorMessage !== "" && (
                <View style={loginStyles.errorContainer}>
                  <Text style={loginStyles.errorText}>{errorMessage}</Text>
                </View>
              )}

              <TextInput
                style={loginStyles.inputField}
                placeholder="Username"
                value={form.username}
                onChangeText={(value) => {
                  setForm({ ...form, username: value });
                  setErrorMessage(""); // Clear error on input
                }}
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={loginStyles.inputField}
                placeholder="Password"
                value={form.password}
                onChangeText={(value) => {
                  setForm({ ...form, password: value });
                  setErrorMessage("");
                }}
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
