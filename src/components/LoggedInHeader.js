// LoggedInHeader.js
import React, { useState, useContext } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import styles from "../styles/commonStyles";
import ChatMenuModal from "./ChatMenuModal";
import { AuthContext } from "../auth/AuthContext";

const ICON_SIZE = 22;

export default function LoggedInHeader() {
  const navigation = useNavigation();
  const { userToken, setUserToken } = useContext(AuthContext);
  const isLoggedIn = !!userToken;

  const [menuVisible, setMenuVisible] = useState(false);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    setUserToken(null);
  };

  return (
    <View style={styles.HeaderContainer}>
      {/* 좌측: 햄버거 */}
      <TouchableOpacity
        onPress={() => setMenuVisible(true)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.HeaderNav}>≡</Text>
      </TouchableOpacity>

      {/* 가운데: 로고 */}
      <Image
        source={require("../../assets/서원대시그니처_가로형_투명.png")}
        style={[styles.HeaderLogo, { height: 28, aspectRatio: 4.3 }]}
        resizeMode="contain"
      />

      {/* 우측: 마이페이지 / 로그아웃 (아이콘) */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {isLoggedIn && (
          <TouchableOpacity
            onPress={() => navigation.navigate("MyPage")}
            style={{ paddingHorizontal: 3, paddingVertical: 6, marginRight: 10 }}
            accessibilityRole="button"
            accessibilityLabel="마이페이지"
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Image
              source={require("../../assets/person.png")}
              style={{ width: ICON_SIZE, height: ICON_SIZE }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={handleLogout}
          style={{ paddingHorizontal: 4, paddingVertical: 6 }}
          accessibilityRole="button"
          accessibilityLabel="로그아웃"
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Image
            source={require("../../assets/free-icon-font-sign-out-alt.png")}
            style={{ width: ICON_SIZE, height: ICON_SIZE }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <ChatMenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        isLoggedIn={isLoggedIn}
      />
    </View>
  );
}
