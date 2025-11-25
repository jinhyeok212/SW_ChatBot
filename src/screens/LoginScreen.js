import React, { useContext, useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity } from "react-native";

import styles from "../styles/commonStyles";
import CustomButton from "../components/CustomButton";
import InputField from "../components/InputField";
import { AuthContext } from "../auth/AuthContext";

const LoginScreen = ({ navigation }) => {
  const [user_id, setId] = useState("");
  const [user_password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.LoginContainer}>
      <View style={styles.BackButton}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Home")}
          style={{ position: "absolute", top: 20, left: 20, zIndex: 10 }}
        >
          <Text style={styles.BackText}>← 홈</Text>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 25 }}>
        <Text
          style={{
            fontFamily: "Roboto-Medium",
            fontSize: 28,
            fontWeight: "500",
            color: "#333",
            marginBottom: 30,
          }}
        >
          Login
        </Text>

        <InputField
          label={"ID"}
          keyboardType="default"
          value={user_id}
          onChangeText={(text) => setId(text)}
        />

        <InputField
          label={"PASSWORD"}
          secureTextEntry
          fieldButtonFunction={() => {}}
          value={user_password}
          onChangeText={(text) => setPassword(text)}
        />

        <CustomButton
          label={"로그인"}
          onPress={() => {
            login(user_id, user_password);
          }}
        />

        <CustomButton
          label={"회원가입"}
          onPress={() => navigation.navigate("SignUpScreen")}
          style={{ marginTop: 15 }}
        />


      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
