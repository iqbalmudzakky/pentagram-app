import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import RegisterScreen from "../screens/RegisterScreen";
import LoginScreen from "../screens/LoginScreen";
import TabNavigation from "./TabNavigation";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={TabNavigation} />

        {/* disini implementasi tab navigation, isinya:
          1. HomeScreen (done)
          2. SearchScreen
          3. ProfileScreenUser (belum dibuat)
        */}
        {/* di bawah tab nav, nanti akan input component:
          1. AddPostScreen
          2. PostDetailScreen (belum dibuat)
          3. CommentScreen
          4. ProfileScreenAnotherUser (belum dibuat)
          5. FollowersListScreen (belum dibuat)
          6. FollowingListScreen (belum dibuat)
        */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
