// src/components/ChatMenuModal.js
import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";
import { useChatRoom } from "../context/ChatRoomContext";

const ChatMenuModal = ({ visible, onClose }) => {
  const { rooms, roomInfo, selectRoom, addRoom, renameRoom, deleteRoom } =
    useChatRoom();

  const [newRoomName, setNewRoomName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const handleAdd = () => {
    const name = newRoomName.trim() || "새 채팅방";
    addRoom(name);
    setNewRoomName("");
    onClose && onClose();
  };

  const startEdit = (room) => {
    setEditingId(room.id);
    setEditingName(room.roomName || "");
  };

  const applyEdit = () => {
    if (!editingId) return;
    const name = editingName.trim() || "이름 없는 채팅방";
    renameRoom(editingId, name);
    setEditingId(null);
    setEditingName("");
  };

  const confirmDelete = (room) => {
    Alert.alert(
      "채팅방 삭제",
      `"${room.roomName || "이름 없는 채팅방"}" 방을 삭제할까요?`,
      [
        { text: "취소", style: "cancel" },
        {
          text: "삭제",
          style: "destructive",
          onPress: () => {
            deleteRoom(room.id);
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const isEditing = editingId === item.id;
    const isActive = roomInfo && roomInfo.id === item.id;

    return (
      <Pressable
        onPress={() => {
          selectRoom(item);
          onClose && onClose();
        }}
        style={[
          styles.roomCard,
          isActive && styles.roomCardActive,
        ]}
      >
        <View style={styles.roomLeft}>
          <View style={styles.roomIcon}>
            <Text style={styles.roomIconText}>💬</Text>
          </View>

          <View style={{ flex: 1 }}>
            {isEditing ? (
              <TextInput
                value={editingName}
                onChangeText={setEditingName}
                style={styles.editInput}
                autoFocus
                onSubmitEditing={applyEdit}
                placeholder="채팅방 이름"
              />
            ) : (
              <Text
                style={[
                  styles.roomName,
                  isActive && styles.roomNameActive,
                ]}
                numberOfLines={1}
              >
                {item.roomName || "이름 없는 채팅방"}
              </Text>
            )}

            <View style={styles.roomMetaRow}>
              {isActive && (
                <View style={styles.badgeCurrent}>
                  <Text style={styles.badgeCurrentText}>현재</Text>
                </View>
              )}
              {item.session_id && (
                <Text style={styles.metaText}>세션 ID: {item.session_id}</Text>
              )}
            </View>
          </View>
        </View>

        <View style={styles.roomRight}>
          {isEditing ? (
            <Pressable style={styles.roundBtnPrimary} onPress={applyEdit}>
              <Text style={styles.roundBtnPrimaryText}>완료</Text>
            </Pressable>
          ) : (
            <>
              <Pressable
                style={styles.roundBtn}
                onPress={() => startEdit(item)}
              >
                <Text style={styles.roundBtnText}>수정</Text>
              </Pressable>
              <Pressable
                style={[styles.roundBtn, styles.roundBtnDanger]}
                onPress={() => confirmDelete(item)}
              >
                <Text style={styles.roundBtnDangerText}>삭제</Text>
              </Pressable>
            </>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          {/* 헤더 */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>채팅방 관리</Text>
            <Pressable style={styles.closeIconBtn} onPress={onClose}>
              <Text style={styles.closeIconText}>✕</Text>
            </Pressable>
          </View>
          <Text style={styles.subtitle}>
            채팅방을 선택하거나 이름을 수정·삭제할 수 있어요.
          </Text>

          {/* 방 목록 */}
          <FlatList
            data={rooms}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            ListEmptyComponent={
              <Text style={styles.empty}>채팅방이 없습니다.</Text>
            }
            contentContainerStyle={
              rooms.length === 0 ? styles.listEmptyContainer : null
            }
          />

          {/* 새 채팅방 추가 영역 */}
          <View style={styles.addCard}>
            <Text style={styles.addLabel}>새 채팅방 만들기</Text>
            <View style={styles.addRow}>
              <TextInput
                value={newRoomName}
                onChangeText={setNewRoomName}
                placeholder="채팅방 이름을 입력하세요"
                style={styles.addInput}
              />
              <Pressable style={styles.addBtn} onPress={handleAdd}>
                <Text style={styles.addBtnText}>추가</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ChatMenuModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  sheet: {
    width: "90%",
    maxHeight: "80%",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 18,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  closeIconBtn: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 999,
  },
  closeIconText: {
    fontSize: 18,
    color: "#6B7280",
  },
  subtitle: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 10,
  },
  listEmptyContainer: {
    paddingVertical: 24,
  },
  empty: {
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 13,
  },

  // 방 카드
  roomCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  roomCardActive: {
    borderColor: "#2563EB",
    backgroundColor: "#EFF6FF",
  },
  roomLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  roomIcon: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  roomIconText: {
    fontSize: 18,
  },
  roomName: {
    fontSize: 15,
    color: "#111827",
  },
  roomNameActive: {
    fontWeight: "700",
    color: "#1D4ED8",
  },
  roomMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  badgeCurrent: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "#DBEAFE",
    marginRight: 6,
  },
  badgeCurrentText: {
    fontSize: 10,
    color: "#1D4ED8",
    fontWeight: "600",
  },
  metaText: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  roomRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  roundBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginLeft: 4,
  },
  roundBtnText: {
    fontSize: 11,
    color: "#4B5563",
  },
  roundBtnPrimary: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#2563EB",
    marginLeft: 4,
  },
  roundBtnPrimaryText: {
    fontSize: 11,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  roundBtnDanger: {
    borderColor: "#FCA5A5",
    backgroundColor: "#FEF2F2",
  },
  roundBtnDangerText: {
    fontSize: 11,
    color: "#DC2626",
  },

  // 추가 카드
  addCard: {
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
  },
  addLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  addRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  addInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 13,
    backgroundColor: "#FFFFFF",
    marginRight: 8,
  },
  addBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },
  addBtnText: {
    fontSize: 13,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
