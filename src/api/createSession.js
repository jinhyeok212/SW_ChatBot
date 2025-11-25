// createSession.js
import api from './axiosInstance';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const createSession = async (title) => {
  try {
    // 1. 토큰 가져오기
    const token = await AsyncStorage.getItem("token");

    // 2. 헤더 설정
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    // 3. 세션 생성 요청
    const response = await api.post(
      '/session/create',
      { title: title || "새로운 채팅방" },
      { headers }
    );

    console.log("[createSession 응답]", response.data);

    // 4. 서버에서 내려주는 session_id 그대로 리턴
    return response.data.session_id;
  } catch (error) {
    console.error('세션 생성 실패:', error.response?.data || error.message);
    return null;
  }
};
