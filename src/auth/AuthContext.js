import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [logoutTimer, setLogoutTimer] = useState(null);
  const [remainingTime, setRemainingTime] = useState(30 * 60); // 30분 (초 단위)

  // 남은 시간 표시용 인터벌
  useEffect(() => {
    let interval;
    if (isLoggedIn) {
      interval = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) return 0;
          return prev - 1;
        });
      }, 1000);
    } else {
      setRemainingTime(30 * 60);
    }
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  const startLogoutTimer = () => {
    if (logoutTimer) clearTimeout(logoutTimer);
    setRemainingTime(30 * 60);
    const timer = setTimeout(() => {
      console.log("⏰ 30분 경과 - 자동 로그아웃 실행");
      logout();
    }, 1000 * 60 * 30); // 30분
    setLogoutTimer(timer);
  };

  const resetLogoutTimer = () => {
    console.log("🔁 사용자 활동 감지 - 타이머 리셋");
    startLogoutTimer();
  };

  const login = async (email, user_password) => {
    setIsLoading(true);
    try {
      const res = await axios.post(
        "http://123.111.17.25:8080/api/auth/login",
        {
          email,
          user_password,
        }
      );
      console.log("로그인 성공:", res.data);
      const userData = res.data;

      setUserInfo(userData);
      setUserToken(userData.token);
      setIsLoggedIn(true);

      await AsyncStorage.setItem("userInfo", JSON.stringify(userData));
      await AsyncStorage.setItem("userToken", userData.token);
      await AsyncStorage.setItem("token", userData.token);

      startLogoutTimer();

    } catch (err) {
      console.error("로그인 실패:", err.response?.data || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    setUserToken(null);
    setUserInfo(null);
    setIsLoggedIn(false);

    if (logoutTimer) clearTimeout(logoutTimer);

    await AsyncStorage.removeItem("userInfo");
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("token");

    setIsLoading(false);
  };

  const checkIsLoggedIn = async () => {
    try {
      setIsLoading(true);
      const storedUserInfo = await AsyncStorage.getItem("userInfo");
      const storedToken = await AsyncStorage.getItem("userToken");

      if (storedUserInfo && storedToken) {
        setUserInfo(JSON.parse(storedUserInfo));
        setUserToken(storedToken);
        setIsLoggedIn(true);
        console.log("저장된 로그인 정보 로드됨");

        startLogoutTimer();
      } else {
        setIsLoggedIn(false);
      }
    } catch (e) {
      console.error("로그인 상태 확인 실패:", e);
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkIsLoggedIn();
    return () => {
      if (logoutTimer) clearTimeout(logoutTimer);
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        login,
        logout,
        isLoading,
        userToken,
        userInfo,
        setUserToken,
        isLoggedIn,
        remainingTime,
        resetLogoutTimer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
