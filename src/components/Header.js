// src/components/Header.js
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles/commonStyles";

export default function Header() {
  const navigation = useNavigation();

  return (
    <View style={styles.HeaderContainer}>
      {/* 왼쪽(지금은 비어있는 버튼) */}
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Text style={styles.HeaderNav}></Text>
      </TouchableOpacity>

      {/* 가운데: 로고 */}
      <Image
        source={require("../../assets/서원대시그니처_가로형_투명.png")}
        style={[styles.HeaderLogo, { height: 28, aspectRatio: 5 }]}
        resizeMode="contain"
      />

      {/* 오른쪽: 로그인 아이콘 */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={{ paddingHorizontal: 8, paddingVertical: 6 }}
          accessibilityRole="button"
          accessibilityLabel="로그인"
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Image
            source={require("../../assets/free-icon-font-sign-out-alt5.png")}
            style={{ width: 22, height: 22, resizeMode: "contain" }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
