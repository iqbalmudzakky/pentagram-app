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
import { registerStyles } from "../styles/registerStyles";
import { useNavigation } from "@react-navigation/native";

export default function RegisterScreen() {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = () => {
    // TODO: Implement register logic
    console.log("Register pressed");
    console.log(form);
    navigation.navigate("Login");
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
        <View style={registerStyles.authContainer}>
          <View style={registerStyles.authBox}>
            <Text style={registerStyles.authLogo}>Pentagram</Text>

            <View style={registerStyles.authForm}>
              <TextInput
                style={registerStyles.inputField}
                placeholder="Full Name"
                value={form.name}
                onChangeText={(value) => setForm({ ...form, name: value })}
                autoCapitalize="words"
                placeholderTextColor="#8e8e8e"
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Username"
                value={form.username}
                onChangeText={(value) => setForm({ ...form, username: value })}
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Email"
                value={form.email}
                onChangeText={(value) => setForm({ ...form, email: value })}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
              />

              <TextInput
                style={registerStyles.inputField}
                placeholder="Password"
                value={form.password}
                onChangeText={(value) => setForm({ ...form, password: value })}
                secureTextEntry
                autoCapitalize="none"
                placeholderTextColor="#8e8e8e"
              />

              <TouchableOpacity
                style={registerStyles.btnPrimary}
                onPress={handleRegister}
                activeOpacity={0.8}
              >
                <Text style={registerStyles.btnPrimaryText}>Register</Text>
              </TouchableOpacity>
            </View>

            <View style={registerStyles.authLink}>
              <Text style={{ fontSize: 14, color: "#262626" }}>
                Already have an account?{" "}
                <Text
                  style={registerStyles.authLinkText}
                  onPress={() => navigation.navigate("Login")}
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
