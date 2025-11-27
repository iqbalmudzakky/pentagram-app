import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useContext } from "react";

import MainNavigation from "./MainNavigation";
import AddPostScreen from "../screens/AddPostScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import AuthNavigation from "./AuthNavigation";
import { AuthContext } from "../contexts/authContext";
import SubMainNavigation from "./SubMainNavigation";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  const { isLoggedIn } = useContext(AuthContext);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Main" component={MainNavigation} />
            <Stack.Screen name="SubMain" component={SubMainNavigation} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigation} />
        )}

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
