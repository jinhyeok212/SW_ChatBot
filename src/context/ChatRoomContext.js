// src/context/ChatRoomContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ChatRoomContext = createContext();

const STORAGE_KEY_ROOMS = "chatRooms";
const STORAGE_KEY_CURRENT = "currentRoomId";

const DEFAULT_ROOM = {
  id: "1",
  roomName: "기본 채팅방",
  session_id: null,
};

export const ChatRoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [roomInfo, setRoomInfo] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // 🔹 방별 메시지: { [roomId]: Message[] }
  const [messagesByRoom, setMessagesByRoom] = useState({});

  // ✅ 특정 방의 메시지 가져오기
  const getRoomMessages = (roomId) => {
    if (!roomId) return [];
    return messagesByRoom[roomId] || [];
  };

  // ✅ 특정 방의 메시지 저장하기
  const setRoomMessages = (roomId, messages) => {
    if (!roomId) return;
    setMessagesByRoom((prev) => ({
      ...prev,
      [roomId]: messages,
    }));
  };

  // 🔹 최초 한 번: AsyncStorage에서 방 목록 / 현재 방 복원
  useEffect(() => {
    const loadRooms = async () => {
      try {
        const storedRooms = await AsyncStorage.getItem(STORAGE_KEY_ROOMS);
        const storedCurrentId = await AsyncStorage.getItem(STORAGE_KEY_CURRENT);

        if (storedRooms) {
          const parsedRooms = JSON.parse(storedRooms);

          if (Array.isArray(parsedRooms) && parsedRooms.length > 0) {
            setRooms(parsedRooms);

            const found =
              parsedRooms.find((r) => r.id === storedCurrentId) ||
              parsedRooms[0];

            setRoomInfo(found);
            setLoaded(true);
            return;
          }
        }

        // 저장된 게 없으면 기본 방으로 시작
        setRooms([DEFAULT_ROOM]);
        setRoomInfo(DEFAULT_ROOM);
      } catch (e) {
        console.error("[ChatRoomContext] 방 로드 실패:", e);
        setRooms([DEFAULT_ROOM]);
        setRoomInfo(DEFAULT_ROOM);
      } finally {
        setLoaded(true);
      }
    };

    loadRooms();
  }, []);

  // 🔹 방 목록 + 현재 방을 AsyncStorage에 저장 (메시지는 메모리만)
  const persist = async (nextRooms, nextCurrent) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(nextRooms));
      if (nextCurrent && nextCurrent.id) {
        await AsyncStorage.setItem(STORAGE_KEY_CURRENT, String(nextCurrent.id));
      }
    } catch (e) {
      console.error("[ChatRoomContext] 방 저장 실패:", e);
    }
  };

  // 방 선택
  const selectRoom = (room) => {
    setRoomInfo(room);
    persist(rooms, room);
  };

  // 새 방 추가
  const addRoom = (name) => {
    const newRoom = {
      id: Date.now().toString(),
      roomName: name || `새 채팅방`,
      session_id: null, // 처음엔 세션 없음 → ChatBox에서 생성
    };

    setRooms((prev) => {
      const next = [newRoom, ...prev];
      persist(next, newRoom);
      return next;
    });
    setRoomInfo(newRoom);
  };

  // 방 이름 수정
  const renameRoom = (id, newName) => {
    setRooms((prev) => {
      const next = prev.map((room) =>
        room.id === id ? { ...room, roomName: newName } : room
      );

      setRoomInfo((current) => {
        if (!current || current.id !== id) {
          persist(next, current);
          return current;
        }
        const updated = { ...current, roomName: newName };
        persist(next, updated);
        return updated;
      });

      return next;
    });
  };

  // 방 삭제 (마지막 방 하나는 삭제 안 함)
  const deleteRoom = (id) => {
    setRooms((prev) => {
      if (prev.length <= 1) {
        // 마지막 방은 그냥 유지
        persist(prev, prev[0]);
        return prev;
      }

      const filtered = prev.filter((room) => room.id !== id);
      let nextCurrent = roomInfo;

      // 현재 방이 삭제된 경우 → 남은 첫 번째 방으로 이동
      if (!nextCurrent || nextCurrent.id === id) {
        nextCurrent = filtered[0] || null;
        setRoomInfo(nextCurrent);
      }

      persist(filtered, nextCurrent);

      // 메시지도 같이 정리 (원하면 남겨도 됨)
      setMessagesByRoom((prevMsg) => {
        const newMsg = { ...prevMsg };
        delete newMsg[id];
        return newMsg;
      });

      return filtered;
    });
  };

  // 세션 ID 설정 (createSession 이후)
  const setRoomSessionId = (id, session_id) => {
    setRooms((prev) => {
      const next = prev.map((room) =>
        room.id === id ? { ...room, session_id } : room
      );

      setRoomInfo((current) => {
        if (!current || current.id !== id) {
          persist(next, current);
          return current;
        }
        const updated = { ...current, session_id };
        persist(next, updated);
        return updated;
      });

      return next;
    });
  };

  // 아직 AsyncStorage에서 로딩 중이면 children 렌더를 잠깐 미룸
  if (!loaded) {
    return null; // 필요하면 로딩 스피너로 교체 가능
  }

  return (
    <ChatRoomContext.Provider
      value={{
        rooms,
        roomInfo,
        selectRoom,
        addRoom,
        renameRoom,
        deleteRoom,
        setRoomSessionId,
        // 메시지 관련
        getRoomMessages,
        setRoomMessages,
      }}
    >
      {children}
    </ChatRoomContext.Provider>
  );
};

export const useChatRoom = () => useContext(ChatRoomContext);
