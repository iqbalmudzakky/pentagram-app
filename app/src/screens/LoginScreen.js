import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { loginStyles } from "../styles/loginStyles";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    emailOrUsername: "",
    password: "",
  });

  const handleLogin = () => {
    // TODO: Implement login logic
    console.log("Login pressed");
    console.log(form);
    navigation.navigate("Main");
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
                placeholder="Email or Username"
                value={form.emailOrUsername}
                onChangeText={(value) =>
                  setForm({ ...form, emailOrUsername: value })
                }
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
