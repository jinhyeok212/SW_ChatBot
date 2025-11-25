import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MessageBubble = ({ text, sender }) => {
  const isUser = sender === 'user';

  return (
    <View style={[styles.messageContainer, isUser ? styles.user : styles.bot]}>
      <Text style={styles.messageText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
    maxWidth: '80%',
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#7CBBFFFF',
  },
  bot: {
    alignSelf: 'flex-start',
    backgroundColor: '#E6E6E6',
  },
  messageText: {
    fontSize: 16,
  },
});

export default MessageBubble;
