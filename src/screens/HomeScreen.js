// HomeScreen.js
import React from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import styles from "../styles/commonStyles";
import ChatBox from "../components/ChatBox";

export default function HomeScreen() {
  const isIOS = Platform.OS === "ios";

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/*  헤더를 SafeAreaView로만 감싸서 고정 */}
      <SafeAreaView edges={["top"]} style={{ backgroundColor: "#fff" }}>
        <Header />
      </SafeAreaView>

      {/* 아래 채팅 영역만 키보드에 반응 */}
      {isIOS ? (
        <KeyboardAvoidingView
          style={styles.HomeContent} 
          behavior="padding"
          keyboardVerticalOffset={0}
        >
          <ChatBox />
        </KeyboardAvoidingView>
      ) : (
        <View style={styles.HomeContent}>
          <ChatBox />
        </View>
      )}
    </View>
  );
}
