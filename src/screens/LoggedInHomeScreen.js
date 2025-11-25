// src/screens/LoggedInHomeScreen.js
import React, { useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LoggedInHeader from "../components/LoggedInHeader";
import LogoutTimer from "../components/LogoutTimer";
import ChatBox from "../components/ChatBox";
import ChatMenuModal from "../components/ChatMenuModal";

export default function LoggedInHomeScreen() {
  const isIOS = Platform.OS === "ios";
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* 상단 헤더 */}
      <SafeAreaView edges={["top"]} style={{ backgroundColor: "#fff" }}>
        <LoggedInHeader onOpenMenu={() => setMenuVisible(true)} />
        <LogoutTimer />
      </SafeAreaView>

      {/* 채팅 영역 */}
      {isIOS ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior="padding"
          keyboardVerticalOffset={0}
        >
          <ChatBox />
        </KeyboardAvoidingView>
      ) : (
        <View style={{ flex: 1 }}>
          <ChatBox />
        </View>
      )}

      {/* 채팅 메뉴 모달 */}
      <ChatMenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
      />
    </View>
  );
}
