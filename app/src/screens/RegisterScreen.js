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
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@apollo/client/react";

import { registerStyles } from "../styles/registerStyles";
import { REGISTER_USER } from "../services/authService";

export default function RegisterScreen() {
  const navigation = useNavigation();
  // implement function reqgister here
  const [register, { data, loading, error }] = useMutation(REGISTER_USER);

  const [form, setForm] = useState({
    avatarUrl: "",
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    console.log("button register pressed");

    try {
      console.log(form, "<<< login");

      await register({ variables: { ...form } });
      // nanti buatkan notifikasi sukses register pada tampilan client
      navigation.navigate("Login");
    } catch (err) {
      Alert.alert("Register Error", err.message);
    }
  };

  // per cantik tampilan loading nanti
  if (loading) {
    return (
      <View style={registerStyles.loadingContainer}>
        <Text>Loading...</Text>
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
              <TextInput
                style={registerStyles.inputField}
                placeholder="Avatar URL"
                value={form.avatarUrl}
                onChangeText={(value) => setForm({ ...form, avatarUrl: value })}
                autoCapitalize="words"
                placeholderTextColor="#8e8e8e"
              />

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
