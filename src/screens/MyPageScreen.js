import React, { useContext, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
} from "react-native";
import { AuthContext } from "../auth/AuthContext";
import { useNavigation } from "@react-navigation/native";

const MyPageScreen = () => {
  const { userInfo, isLoggedIn } = useContext(AuthContext);
  const [name, setName] = useState(userInfo?.user_name || "게스트");
  const [email] = useState(userInfo?.email || "guest@example.com");
  const [newPassword, setNewPassword] = useState("");
  const navigation = useNavigation();

  const handleUpdate = () => {
    if (!isLoggedIn) {
      Alert.alert("오류", "로그인 후 이용 가능합니다.");
      return;
    }
    Alert.alert("수정 완료");
  };

  return (
    <SafeAreaView style={styles.MyPageContainer}>
      <View style={styles.BackButton}>
        <TouchableOpacity
          onPress={() => navigation.navigate("LoggedInHome")}
          style={{ position: "absolute", top: 20, zIndex: 10 }}
        >
          <Text style={styles.BackText}>← 홈</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>마이페이지</Text>

      {/* 이메일 */}
      <Text style={styles.label}>이메일</Text>
      <TextInput value={email} editable={false} style={styles.input} />

      {/* 이름 */}
      <Text style={styles.label}>이름</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        editable={isLoggedIn}
      />

      {/* 비밀번호 변경 */}
      <Text style={styles.label}>비밀번호 변경</Text>
      <TextInput
        placeholder="새 비밀번호 입력"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
        style={styles.input}
        editable={isLoggedIn}
      />

      <Button
        title="정보 수정"
        onPress={handleUpdate}
        color={isLoggedIn ? "#007bff" : "gray"}
      />
    </SafeAreaView>
  );
};

export default MyPageScreen;

const styles = StyleSheet.create({
  MyPageContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  BackButton: {
    position: "relative",
    height: 50,
  },
  BackText: {
    fontSize: 16,
    color: "gray",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
});
