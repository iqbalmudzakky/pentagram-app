import React, { use, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { addPostStyles } from "../styles/addPostStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function AddPostScreen() {
  const navigate = useNavigation();

  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("");
  const [isFocusedImageUrl, setIsFocusedImageUrl] = useState(false);
  const [isFocusedContent, setIsFocusedContent] = useState(false);
  const [isFocusedTag, setIsFocusedTag] = useState(false);

  const defaultPlaceholder = "https://via.placeholder.com/400x300";

  const handleCancel = () => {
    // TODO: Navigate back to home
    console.log("Cancel pressed");
    navigate.goBack();
  };

  const handlePost = () => {
    // TODO: Submit post logic
    console.log("Post pressed");
    console.log({ imageUrl, content, tag });
    navigate.goBack();
  };

  return (
    <SafeAreaView style={addPostStyles.container}>
      {/* Header */}
      <View style={addPostStyles.headerAddPost}>
        <TouchableOpacity onPress={handleCancel}>
          <Text style={addPostStyles.headerBack}>Cancel</Text>
        </TouchableOpacity>
        <Text style={addPostStyles.headerTitleCentered}>New Post</Text>
        <View style={addPostStyles.headerSpacer} />
      </View>

      {/* Form Content */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView
          style={addPostStyles.addPostContainer}
          contentContainerStyle={addPostStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={addPostStyles.addPostForm}>
            {/* Image URL Input */}
            <View style={addPostStyles.formGroup}>
              <Text style={addPostStyles.formLabel}>Image URL</Text>
              <TextInput
                style={[
                  addPostStyles.inputFieldAddPost,
                  isFocusedImageUrl && addPostStyles.inputFieldFocused,
                ]}
                placeholder="Enter image URL"
                placeholderTextColor="#8e8e8e"
                value={imageUrl}
                onChangeText={setImageUrl}
                onFocus={() => setIsFocusedImageUrl(true)}
                onBlur={() => setIsFocusedImageUrl(false)}
                autoCapitalize="none"
                keyboardType="url"
              />
            </View>

            {/* Image Preview */}
            <View style={addPostStyles.uploadPreview}>
              <Image
                source={{ uri: imageUrl || defaultPlaceholder }}
                style={addPostStyles.previewImage}
                resizeMode="cover"
              />
            </View>

            {/* Content (Caption) */}
            <View style={addPostStyles.formGroup}>
              <Text style={addPostStyles.formLabel}>Content</Text>
              <TextInput
                style={[
                  addPostStyles.captionTextarea,
                  isFocusedContent && addPostStyles.captionTextareaFocused,
                ]}
                placeholder="Write a caption..."
                placeholderTextColor="#8e8e8e"
                value={content}
                onChangeText={setContent}
                onFocus={() => setIsFocusedContent(true)}
                onBlur={() => setIsFocusedContent(false)}
                multiline
                numberOfLines={4}
              />
            </View>

            {/* Tag Input */}
            <View style={addPostStyles.formGroup}>
              <Text style={addPostStyles.formLabel}>Tag</Text>
              <TextInput
                style={[
                  addPostStyles.inputFieldAddPost,
                  isFocusedTag && addPostStyles.inputFieldFocused,
                ]}
                placeholder="e.g., travel, food, photography"
                placeholderTextColor="#8e8e8e"
                value={tag}
                onChangeText={setTag}
                onFocus={() => setIsFocusedTag(true)}
                onBlur={() => setIsFocusedTag(false)}
                autoCapitalize="none"
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={addPostStyles.btnPrimary}
              onPress={handlePost}
              activeOpacity={0.8}
            >
              <Text style={addPostStyles.btnPrimaryText}>Post</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
