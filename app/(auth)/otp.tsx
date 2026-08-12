import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRef, useState, useEffect, useMemo } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const refs = useRef<(TextInput | null)[]>([]);

  const testCode = useMemo(
    () => String(Math.floor(100000 + Math.random() * 900000)),
    []
  );

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    if (digit && index < OTP_LENGTH - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      refs.current[index - 1]?.focus();
    }
  };

  const code = digits.join('');
  const isComplete = code.length === OTP_LENGTH;

  const handleVerify = () => {
    if (!isComplete) return;
    router.push({ pathname: '/(auth)/captcha' as any, params: { phone } });
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(RESEND_SECONDS);
    setDigits(Array(OTP_LENGTH).fill(''));
    refs.current[0]?.focus();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Ingresa tu código</Text>
          <Text style={styles.subtitle}>{phone}</Text>

          <View style={styles.testBanner}>
            <Text style={styles.testBannerText}>Código de prueba: <Text style={styles.testCode}>{testCode}</Text></Text>
          </View>

          <View style={styles.otpRow}>
            {digits.map((d, i) => (
              <TextInput
                key={i}
                ref={(r) => { refs.current[i] = r; }}
                style={[styles.otpBox, d ? styles.otpBoxFilled : null]}
                value={d}
                onChangeText={(t) => handleChange(t, i)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                caretHidden
              />
            ))}
          </View>

          <View style={styles.resendRow}>
            <Text style={styles.resendText}>
              ¿Aún no lo recibes? No te preocupes, intentemos de nuevo.{' '}
              <Text
                style={[styles.resendLink, countdown > 0 && styles.resendDisabled]}
                onPress={countdown > 0 ? undefined : handleResend}
              >
                {countdown > 0 ? `Reenviar en ${countdown}s` : 'Reenviar'}
              </Text>
            </Text>
          </View>
        </View>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={[styles.btnNext, isComplete && styles.btnNextActive]}
            onPress={handleVerify}
            disabled={!isComplete}
            activeOpacity={0.85}
          >
            <Text style={[styles.btnNextText, isComplete && styles.btnNextTextActive]}>Siguiente</Text>
          </TouchableOpacity>
        </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  flex: { flex: 1 },
  backBtn: {
    marginTop: 8,
    marginLeft: 20,
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 26,
    color: '#333',
    fontWeight: '300',
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginBottom: 32,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderBottomWidth: 2,
    borderBottomColor: '#ddd',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  otpBoxFilled: {
    borderBottomColor: '#1B3A6B',
  },
  resendRow: {
    marginTop: 4,
  },
  resendText: {
    fontSize: 13,
    color: '#888',
    lineHeight: 20,
  },
  resendLink: {
    fontSize: 13,
    color: '#3D8FC4',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  resendDisabled: {
    color: '#bbb',
  },
  testBanner: {
    backgroundColor: '#fff8f0',
    borderWidth: 1,
    borderColor: '#F7931E',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  testBannerText: {
    fontSize: 13,
    color: '#888',
  },
  testCode: {
    fontWeight: '700',
    color: '#F7931E',
    letterSpacing: 2,
  },
  bottomArea: {
    paddingHorizontal: 28,
    paddingBottom: 28,
  },
  btnNext: {
    backgroundColor: '#e0e0e0',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnNextActive: {
    backgroundColor: '#1B3A6B',
  },
  btnNextText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#aaa',
  },
  btnNextTextActive: {
    color: '#fff',
  },
});
