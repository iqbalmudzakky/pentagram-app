import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AddPostScreen from "../screens/AddPostScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import CommentScreen from "../screens/CommentScreen";

const Stack = createNativeStackNavigator();

export default function SubMainNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddPost" component={AddPostScreen} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} />
    </Stack.Navigator>
  );
}
