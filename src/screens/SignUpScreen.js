// src/screens/SignUpScreen.js
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
  TextInput,
} from 'react-native';
import styles from '../styles/commonStyles';
import CustomButton from '../components/CustomButton';
import api from '../api/axiosInstance';

const RESEND_SECONDS = 30;

const SignUpScreen = ({ navigation }) => {
  // 폼 상태
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // 이메일 인증 상태
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // 회원가입 진행 상태
  const [registering, setRegistering] = useState(false);

  // 30초 재발송 타이머
  const [leftSec, setLeftSec] = useState(0);
  const timerRef = useRef(null);

  const emailValid = /\S+@\S+\.\S+/.test(email);

  // ===== 타이머 =====
  useEffect(() => {
    if (leftSec <= 0 && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [leftSec]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startTimer = () => {
    setLeftSec(RESEND_SECONDS);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setLeftSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
  };

  // ===== API: 발송 =====
  const handleSendCode = async () => {
    if (!emailValid) return Alert.alert('이메일 형식이 올바르지 않습니다.');
    try {
      setSending(true);
      const res = await api.post('/email/send', { email: email.trim() });
      if (res?.data?.status === 'success') {
        Alert.alert('인증코드 발송', '메일함(스팸함 포함)을 확인해 주세요.');
        startTimer();
      } else {
        Alert.alert('발송 실패', res?.data?.message ?? '다시 시도해 주세요.');
      }
    } catch (err) {
      Alert.alert('발송 실패', err?.response?.data?.message ?? '네트워크 오류');
    } finally {
      setSending(false);
    }
  };

  // ===== API: 검증 =====
  const handleVerifyCode = async () => {
    if (!emailValid) return Alert.alert('이메일을 먼저 올바르게 입력해 주세요.');
    if (!otp) return Alert.alert('인증코드를 입력해 주세요.');
    try {
      setVerifying(true);
      const res = await api.post('/email/verify', { email: email.trim(), code: otp.trim() });
      if (res?.data?.status === 'success') {
        setIsVerified(true);
        Alert.alert('인증 성공', '이메일 인증이 완료되었습니다.');
      } else {
        Alert.alert('인증 실패', res?.data?.message ?? '코드를 다시 확인해 주세요.');
      }
    } catch (err) {
      Alert.alert('인증 실패', err?.response?.data?.message ?? '네트워크 오류');
    } finally {
      setVerifying(false);
    }
  };

  // ===== API: 회원가입 =====
  const handleSignUp = async () => {
    if (!email || !username || !password) {
      return Alert.alert('오류', '모든 칸을 입력해 주세요.');
    }
    if (!emailValid) {
      return Alert.alert('오류', '올바른 이메일을 입력해 주세요.');
    }
    if (!isVerified) {
      return Alert.alert('이메일 인증 필요', '회원가입 전에 이메일 인증을 완료해 주세요.');
    }

    try {
      setRegistering(true);

      // 서버 스펙에 profile_img가 있어도, 이미지 기능 제거로 빈 문자열 전달
      const body = {
        email: email.trim(),
        user_password: password,
        user_name: username.trim(),
        profile_img: '',
      };

      await api.post('/auth/register', body);

      Alert.alert('회원가입 완료', '로그인 화면으로 이동합니다.', [
        { text: '확인', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        '회원가입 중 오류가 발생했습니다.';
      Alert.alert('회원가입 실패', msg);
    } finally {
      setRegistering(false);
    }
  };

  // 버튼 텍스트/활성화 상태
  const sendBtnText = sending ? '...' : leftSec > 0 ? `${leftSec}s` : '발송';
  const sendBtnDisabled = sending || leftSec > 0 || !emailValid || isVerified;
  const verifyBtnText = verifying ? '...' : isVerified ? '완료' : '인증';
  const verifyBtnDisabled = verifying || !emailValid || !otp || isVerified;

  return (
    <SafeAreaView style={styles.LoginContainer}>
      {/* 뒤로가기 */}
      <View style={styles.BackButton}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}
        >
          <Text style={styles.BackText}>← 뒤로</Text>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 25 }}>
        <Text style={local.title}>Sign Up</Text>

        {/* 이메일 입력칸 + 발송 버튼 (안쪽) */}
        <View style={local.inputWrap}>
          <Text style={local.label}>이메일</Text>
          <View style={local.inputRow}>
            <TextInput
              style={[local.input, { flex: 1 }]}
              placeholder="seowon@example.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                if (isVerified) setIsVerified(false); // 이메일 바꾸면 인증 해제
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={[local.innerBtn, sendBtnDisabled && { opacity: 0.5 }]}
              onPress={handleSendCode}
              disabled={sendBtnDisabled}
            >
              {sending ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={local.innerBtnText}>{sendBtnText}</Text>
              )}
            </TouchableOpacity>
          </View>
          <View style={local.underline} />
        </View>

        {/* 인증코드 입력칸 + 인증 버튼 (안쪽) */}
        <View style={local.inputWrap}>
          <Text style={local.label}>인증코드</Text>
          <View style={local.inputRow}>
            <TextInput
              style={[local.input, { flex: 1 }]}
              placeholder="4자리 인증코드"
              value={otp}
              onChangeText={(t) => setOtp(t.replace(/[^0-9]/g, '').slice(0, 10))}
              keyboardType="number-pad"
              maxLength={6}
            />
            <TouchableOpacity
              style={[local.innerBtn, verifyBtnDisabled && { opacity: 0.5 }]}
              onPress={handleVerifyCode}
              disabled={verifyBtnDisabled}
            >
              {verifying ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={local.innerBtnText}>{verifyBtnText}</Text>
              )}
            </TouchableOpacity>
          </View>
          <View style={local.underline} />
        </View>

        {/* 이름 */}
        <View style={local.inputWrap}>
          <Text style={local.label}>이름</Text>
          <TextInput
            style={local.input}
            placeholder="이름 입력"
            value={username}
            onChangeText={setUsername}
          />
          <View style={local.underline} />
        </View>

        {/* 비밀번호 */}
        <View style={local.inputWrap}>
          <Text style={local.label}>비밀번호</Text>
          <TextInput
            style={local.input}
            placeholder="비밀번호 입력"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <View style={local.underline} />
        </View>

        <CustomButton
          label={registering ? '가입 중...' : '회원가입 하기'}
          onPress={handleSignUp}
          style={{ marginTop: 20 }}
          disabled={registering || !isVerified}
        />
      </View>
    </SafeAreaView>
  );
};

const local = StyleSheet.create({
  title: {
    fontFamily: 'Roboto-Medium',
    fontSize: 28,
    fontWeight: '500',
    color: '#333',
    marginBottom: 30,
  },
  inputWrap: { marginBottom: 18 },
  label: { color: '#777', fontSize: 13, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { height: 44, fontSize: 15, color: '#111' },
  innerBtn: {
    marginLeft: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#4f46e5',
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerBtnText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  underline: { height: 1, backgroundColor: '#ddd', marginTop: 6 },
});

export default SignUpScreen;
