import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { getItem } from "expo-secure-store";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";

const Stack = createNativeStackNavigator();

export default function AuthNavigation() {
  const navigation = useNavigation();

  useEffect(() => {
    const checkToken = () => {
      const token = getItem("token");
      if (token) {
        navigation.replace("Main");
      }
    };

    checkToken();
  }, [navigation]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
