import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { addPostStyles } from "../styles/addPostStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@apollo/client/react";
import { CREATE_POST } from "../services/postService";

export default function AddPostScreen() {
  const navigate = useNavigation();
  const [createPost, { loading, error }] = useMutation(CREATE_POST);

  const [form, setForm] = useState({
    imageUrl: "",
    content: "",
    tag: "",
  });

  const [isFocusedImageUrl, setIsFocusedImageUrl] = useState(false);
  const [isFocusedContent, setIsFocusedContent] = useState(false);
  const [isFocusedTag, setIsFocusedTag] = useState(false);

  const defaultPlaceholder = "https://via.placeholder.com/400x300";

  const handleCancel = () => {
    navigate.goBack();
  };

  const handlePost = async () => {
    // TODO: Submit post logic
    console.log("press submit post");

    try {
      // handling tag biar menjadi array
      console.log(form);
      // form.tag = form.tag.split(" ");

      // await createPost({ variables: { ...form } });
      // navigate.goBack();
    } catch (err) {
      Alert.alert("Post Error", err.message);
    }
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
                value={form.imageUrl}
                onChangeText={(text) => setForm({ ...form, imageUrl: text })}
                onFocus={() => setIsFocusedImageUrl(true)}
                onBlur={() => setIsFocusedImageUrl(false)}
                autoCapitalize="none"
                keyboardType="url"
              />
            </View>

            {/* Image Preview */}
            <View style={addPostStyles.uploadPreview}>
              <Image
                source={{ uri: form.imageUrl || defaultPlaceholder }}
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
                value={form.content}
                onChangeText={(text) => setForm({ ...form, content: text })}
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
                value={form.tag}
                onChangeText={(text) => setForm({ ...form, tag: text })}
                onFocus={() => setIsFocusedTag(true)}
                onBlur={() => setIsFocusedTag(false)}
                autoCapitalize="none"
              />
            </View>
            {/* Submit Button */}
            {loading ? (
              <>
                <Text>Submitting Post...</Text>
                <ActivityIndicator size="large" color="#0000ff" />
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={addPostStyles.btnPrimary}
                  onPress={handlePost}
                  activeOpacity={0.8}
                >
                  <Text style={addPostStyles.btnPrimaryText}>Post</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
