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
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@apollo/client/react";
import { getItem, setItem } from "expo-secure-store";

import { loginStyles } from "../styles/loginStyles";
import { LOGIN_USER } from "../services/authService";
import { AuthContext } from "../contexts/authContext";

export default function LoginScreen() {
  const [login, { data, loading, error }] = useMutation(LOGIN_USER);
  const navigation = useNavigation();
  const { setIsLoggedIn } = useContext(AuthContext);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleLogin = async () => {
    // TODO: Implement login logic
    try {
      const result = await login({ variables: { ...form } });

      setItem("token", result.data.login.token);
      setIsLoggedIn(true);
    } catch (err) {
      Alert.alert("Login Error", err.message);
    }
  };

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
              />

              <TextInput
                style={loginStyles.inputField}
                placeholder="Password"
                value={form.password}
                onChangeText={(value) => setForm({ ...form, password: value })}
                secureTextEntry
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
              />

              <TouchableOpacity
                style={loginStyles.btnPrimary}
                onPress={handleLogin}
                activeOpacity={0.8}
              >
                <Text style={loginStyles.btnPrimaryText}>Login</Text>
              </TouchableOpacity>
            </View>

            <View style={loginStyles.authLink}>
              <Text style={{ fontSize: 14, color: "#262626" }}>
                Don't have an account?{" "}
                <Text
                  style={loginStyles.authLinkText}
                  onPress={() => navigation.navigate("Register")}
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
