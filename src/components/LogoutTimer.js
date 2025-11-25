import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { AuthContext } from "../auth/AuthContext";

const LogoutTimer = () => {
  const { remainingTime, isLoggedIn, resetLogoutTimer } = useContext(AuthContext);
  if (!isLoggedIn) return null;

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>
         로그아웃까지: {minutes}:{seconds.toString().padStart(2, "0")}
      </Text>
      <TouchableOpacity onPress={resetLogoutTimer}>
        <Text style={styles.button}>🔓 로그인 유지</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 8,
    marginTop: 10,
    marginBottom: 0,
    backgroundColor: "white",

  },
  timer: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  button: {
    fontSize: 14,
    color: "#007bff",
   
  },
});

export default LogoutTimer;
