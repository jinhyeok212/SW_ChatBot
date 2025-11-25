// ChatInput.js
import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ChatInput = ({ input, onChangeInput, onSend }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.inputContainer,
        { paddingBottom: Math.max(8, insets.bottom * 0.6) },
      ]}
    >
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={onChangeInput}
        placeholder="메시지를 입력하세요"
        placeholderTextColor="#9aa0a6"
        returnKeyType="send"
        onSubmitEditing={onSend}
      />

      <TouchableOpacity
        style={styles.sendButton}
        onPress={onSend}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.sendButtonText}>전송</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "#F2F2F7",
    fontSize: 15,
  },
  sendButton: {
    marginLeft: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});

export default ChatInput;
