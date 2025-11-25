// src/components/MessageList.js
import React, { useRef, useEffect } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";

const MessageList = ({ messages }) => {
  const flatListRef = useRef(null);

  // 메시지가 바뀔 때마다 맨 아래로 스크롤
  useEffect(() => {
    if (!flatListRef.current || messages.length === 0) return;

    flatListRef.current.scrollToEnd({ animated: true });
  }, [messages]);

  const renderItem = ({ item }) => {
    const isUser = item.sender === "user";

    return (
      <View
        style={[
          styles.messageRow,
          isUser ? styles.messageRowUser : styles.messageRowBot,
        ]}
      >
        <View
          style={[
            styles.bubble,
            isUser ? styles.bubbleUser : styles.bubbleBot,
          ]}
        >
          <Text style={isUser ? styles.textUser : styles.textBot}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      data={messages}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      contentContainerStyle={styles.contentContainer}
      onContentSizeChange={() => {
        // 내용 크기가 바뀔 때(첫 렌더, 응답 도착 등)도 맨 아래로
        flatListRef.current?.scrollToEnd({ animated: true });
      }}
    />
  );
};

export default MessageList;

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  messageRow: {
    marginVertical: 4,
    flexDirection: "row",
  },
  messageRowUser: {
    justifyContent: "flex-end",
  },
  messageRowBot: {
    justifyContent: "flex-start",
  },
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  bubbleUser: {
    backgroundColor: "#2563EB",
    borderBottomRightRadius: 2,
  },
  bubbleBot: {
    backgroundColor: "#E5E7EB",
    borderBottomLeftRadius: 2,
  },
  textUser: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  textBot: {
    color: "#111827",
    fontSize: 14,
  },
});
