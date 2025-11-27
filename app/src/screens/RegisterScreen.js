import { useState } from "react";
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

import { registerStyles } from "../styles/registerStyles";
import { REGISTER_USER } from "../services/authService";

export default function RegisterScreen() {
  const navigation = useNavigation();

  const [register, { loading }] = useMutation(REGISTER_USER, {
    errorPolicy: "all", // Important: capture errors in result
  });

  const [form, setForm] = useState({
    avatarUrl: "",
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = async () => {
    console.log("🔐 Register attempt:", form);
    setErrorMessage("");

    try {
      const result = await register({
        variables: {
          name: form.name,
          username: form.username,
          email: form.email,
          password: form.password,
          avatarUrl: form.avatarUrl,
        },
      });

      console.log("✅ Register result:", result);
      console.log("✅ Register result.error:", result.error);
      console.log("✅ Register result.data:", result.data);

      // Check for errors in result (singular: result.error)
      if (result.error) {
        const errorMsg = result.error.message;
        console.log("📝 Error from result.error:", errorMsg);
        setErrorMessage(errorMsg);
        return;
      }

      if (result.data && result.data.register) {
        Alert.alert("Success", "Account created successfully! Please login.", [
          {
            text: "OK",
            onPress: () => navigation.navigate("Login"),
          },
        ]);
      }
    } catch (err) {
      console.log("❌ Register error:", err);
      console.log("❌ GraphQL Errors:", err.graphQLErrors);
      console.log("❌ Network Error:", err.networkError);

      let errorMsg = "Registration failed";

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
      <View style={registerStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#0095f6" />
        <Text style={{ marginTop: 10, color: "#8e8e8e" }}>
          Creating account...
        </Text>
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
        <View style={registerStyles.authContainer}>
          <View style={registerStyles.authBox}>
            <Text style={registerStyles.authLogo}>Pentagram</Text>

            <View style={registerStyles.authForm}>
              {/* Error Message Display */}
              {errorMessage !== "" && (
                <View style={registerStyles.errorContainer}>
                  <Text style={registerStyles.errorText}>{errorMessage}</Text>
                </View>
              )}

              <TextInput
                style={registerStyles.inputField}
                placeholder="Avatar URL"
                value={form.avatarUrl}
                onChangeText={(value) => {
                  setForm({ ...form, avatarUrl: value });
                  setErrorMessage(""); // Clear error on input
                }}
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Full Name"
                value={form.name}
                onChangeText={(value) => {
                  setForm({ ...form, name: value });
                  setErrorMessage("");
                }}
                autoCapitalize="words"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Username"
                value={form.username}
                onChangeText={(value) => {
                  setForm({ ...form, username: value });
                  setErrorMessage("");
                }}
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Email"
                value={form.email}
                onChangeText={(value) => {
                  setForm({ ...form, email: value });
                  setErrorMessage("");
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
                editable={!loading}
              />

              <TextInput
                style={registerStyles.inputField}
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
                style={[registerStyles.btnPrimary, loading && { opacity: 0.6 }]}
                onPress={handleRegister}
                activeOpacity={0.8}
                disabled={loading}
              >
                <Text style={registerStyles.btnPrimaryText}>
                  {loading ? "Creating Account..." : "Register"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={registerStyles.authLink}>
              <Text style={{ fontSize: 14, color: "#262626" }}>
                Already have an account?{" "}
                <Text
                  style={registerStyles.authLinkText}
                  onPress={() => !loading && navigation.navigate("Login")}
                >
                  Login
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
