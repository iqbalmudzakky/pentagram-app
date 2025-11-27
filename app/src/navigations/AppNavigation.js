import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import RegisterScreen from "../screens/RegisterScreen";
import LoginScreen from "../screens/LoginScreen";
import TabNavigation from "./TabNavigation";
import AddPostScreen from "../screens/AddPostScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={TabNavigation} />
        <Stack.Screen name="AddPost" component={AddPostScreen} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} />

        {/* disini implementasi tab navigation, isinya:
          1. HomeScreen (done)
          2. SearchScreen (done)
          3. ProfileScreenUser (done)
        */}

        {/* di bawah tab nav, nanti akan input component:
          1. AddPostScreen (done)
          2. PostDetailScreen (done)
          3. CommentScreen
          4. ProfileScreenAnotherUser 
          5. FollowersListScreen 
          6. FollowingListScreen (belum dibuat)
        */}

        {/* 
          Notes:
            1. static follow.html dihapus
        */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
