import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AddPostScreen from "../screens/AddPostScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import ProfileOtherScreen from "../screens/ProfileOtherScreen";
import LikesScreen from "../screens/ViewLikeScreen";

const Stack = createNativeStackNavigator();

export default function SubMainNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddPost" component={AddPostScreen} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} />
      <Stack.Screen name="ProfileOther" component={ProfileOtherScreen} />
      {/* <Stack.Screen name="Likes" component={LikesScreen} /> */}
    </Stack.Navigator>
  );
}
