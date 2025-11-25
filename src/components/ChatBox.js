// src/components/ChatBox.js
import React, { useState, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StyleSheet, View, Text } from "react-native";
import ChatInput from "./ChatInput";
import MessageList from "./MessageList";
import api from "../api/axiosInstance";
import { createSession } from "../api/createSession";
import { useChatRoom } from "../context/ChatRoomContext";

const ChatBox = () => {
  const {
    roomInfo,
    setRoomSessionId,
    getRoomMessages,
    setRoomMessages,
  } = useChatRoom();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const sessionId = useRef(null);

  // 로그인 상태에서 쓰는 방 정보 (게스트일 땐 사용 안 함)
  const activeRoom =
    roomInfo || { id: "fallback", roomName: "채팅방", session_id: null };

  useEffect(() => {
    const init = async () => {
      setReady(false);
      setErrorMessage("");

      const token = await AsyncStorage.getItem("token");

      try {
        // 🔹 1) 비회원(로그아웃 상태)인 경우: 항상 "비회원 채팅방"
        if (!token) {
          sessionId.current = 0;
          console.log("[세션 설정] 비회원 - session_id: 0");

          const guestMessages = [
            {
              id: Date.now().toString(),
              text: "비회원 채팅방에 오신 것을 환영합니다.",
              sender: "bot",
            },
          ];
          setMessages(guestMessages);
          // ❌ 게스트는 컨텍스트 메시지/방 정보 사용 안 함
          setReady(true);
          return;
        }

        // 🔹 2) 로그인한 경우: 방별 세션 & 메시지 사용
        if (activeRoom.session_id) {
          // 기존 세션 사용
          sessionId.current = activeRoom.session_id;
          console.log(
            `[세션 설정] 기존 세션 사용 - session_id: ${sessionId.current}`
          );
        } else {
          // 세션이 없으면 새로 생성
          const sid = await createSession(
            activeRoom.roomName || "기본 대화"
          );
          if (!sid) throw new Error("세션 ID가 없습니다.");
          sessionId.current = sid;
          console.log(
            `[세션 설정] 새 세션 생성 - session_id: ${sessionId.current}`
          );
          // Context에도 세션 ID 저장
          setRoomSessionId(activeRoom.id, sid);
        }

        // 방별로 저장된 메시지 로드
        const existingMessages = getRoomMessages(activeRoom.id);

        if (existingMessages && existingMessages.length > 0) {
          setMessages(existingMessages);
        } else {
          const initialMessages = [
            {
              id: Date.now().toString(),
              text: `${activeRoom.roomName}에 오신 것을 환영합니다.`,
              sender: "bot",
            },
          ];
          setMessages(initialMessages);
          setRoomMessages(activeRoom.id, initialMessages);
        }

        setReady(true);
      } catch (err) {
        console.error(
          "[세션 준비 실패]",
          err?.response?.status,
          err?.response?.data || err?.message
        );
        setErrorMessage(
          "세션 준비에 실패했습니다. 잠시 후 다시 시도해주세요."
        );
      }
    };

    // 방이 바뀔 때마다/로그인 상태 바뀔 때마다 다시 초기화
    init();
  }, [activeRoom.id, activeRoom.roomName, activeRoom.session_id]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const currentSessionId = sessionId.current;
    if (currentSessionId == null) {
      console.log("[채팅] 세션 ID 없음, 요청 취소");
      return;
    }

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };

    // 일단 로컬 메시지 업데이트
    setMessages((prev) => [...prev, userMessage]);

    const sendingText = input;
    setInput("");

    try {
      const token = await AsyncStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const session_id_to_send = token ? currentSessionId : 0;

      console.log("[채팅 요청]", {
        chat: sendingText,
        session_id: session_id_to_send,
        hasToken: !!token,
      });

      const res = await api.post(
        "/chat",
        { chat: sendingText, session_id: session_id_to_send },
        { headers }
      );

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: res?.data?.message || "응답이 없습니다.",
        sender: "bot",
      };

      setMessages((prev) => {
        const updated = [...prev, botMessage];

        // ✅ 로그인 상태일 때만 방별 히스토리 저장
        if (token) {
          setRoomMessages(activeRoom.id, updated);
        }

        return updated;
      });
    } catch (err) {
      const status = err?.response?.status;
      const data = err?.response?.data;
      const msg = err?.message;
      console.error("[채팅 실패 디테일]", { status, data, msg });

      const errorBotMessage = {
        id: (Date.now() + 2).toString(),
        text: status
          ? `서버 오류(${status})로 응답을 받을 수 없습니다.`
          : "네트워크 오류로 응답을 받을 수 없습니다.",
        sender: "bot",
      };

      setMessages((prev) => {
        const updated = [...prev, errorBotMessage];

        // 로그인 상태일 때만 히스토리 저장
        AsyncStorage.getItem("token").then((t) => {
          if (t) {
            setRoomMessages(activeRoom.id, updated);
          }
        });

        return updated;
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.chatContainer}>
        {ready ? (
          <MessageList messages={messages} />
        ) : errorMessage ? (
          <Text style={styles.loadingText}>{errorMessage}</Text>
        ) : (
          <Text style={styles.loadingText}>세션을 준비 중...</Text>
        )}
      </View>

      <ChatInput input={input} onChangeInput={setInput} onSend={handleSend} />
    </View>
  );
};

export default ChatBox;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  chatContainer: { flex: 1 },
  loadingText: {
    padding: 10,
    textAlign: "center",
    color: "#999",
  },
});
