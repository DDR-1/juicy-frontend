import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MiniButton } from '@/components/juicy/mini-button';
import { PrimaryButton } from '@/components/juicy/primary-button';
import { JuicyColors, JuicyFonts, JuicyRadii } from '@/constants/juicy-theme';
import { useAuth } from '@/context/auth-context';
import { registerUser, requestOtp, verifyOtp } from '@/services/mock-api';

type Stage = 'phone' | 'otp' | 'name';

export default function RegisterScreen() {
  const { login } = useAuth();
  const [stage, setStage] = useState<Stage>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const phoneValid = /^[6-9]\d{9}$/.test(phone);
  const nameValid = name.trim().length >= 2;

  const sendOtp = async () => {
    if (!phoneValid || loading) return;
    setError('');
    setLoading(true);
    try {
      await requestOtp(phone);
      setStage('otp');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const confirmOtp = async () => {
    if (otp.length !== 4 || loading) return;
    setError('');
    setLoading(true);
    try {
      await verifyOtp(phone, otp);
      setStage('name');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const finish = async () => {
    if (!nameValid || loading) return;
    setError('');
    setLoading(true);
    try {
      const user = await registerUser(phone, name);
      login(user);
      router.replace('/home');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.content}>
          <View style={styles.brand}>
            <Text style={styles.brandTitle}>Juicy</Text>
            <Text style={styles.brandSub}>Fresh protein, scheduled perfectly.</Text>
          </View>

          {stage === 'phone' && (
            <>
              <Text style={styles.h2}>What&apos;s your number?</Text>
              <Text style={styles.subintro}>
                We&apos;ll text you a one-time code to sign in or create your account.
              </Text>
              <View style={styles.phoneRow}>
                <Text style={styles.phonePrefix}>🇮🇳 +91</Text>
                <TextInput
                  style={styles.phoneInput}
                  keyboardType="number-pad"
                  maxLength={10}
                  placeholder="98765 43210"
                  placeholderTextColor={JuicyColors.inkSoft}
                  value={phone}
                  onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
                />
              </View>
              {!!error && <Text style={styles.error}>{error}</Text>}
              <PrimaryButton
                label="Send OTP"
                disabled={!phoneValid}
                loading={loading}
                onPress={sendOtp}
                style={styles.actionBtn}
              />
            </>
          )}

          {stage === 'otp' && (
            <>
              <Text style={styles.h2}>Enter the code</Text>
              <Text style={styles.subintro}>
                Sent to +91 {phone} · use <Text style={styles.bold}>1234</Text> for this demo.
              </Text>
              <TextInput
                style={styles.otpInput}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="• • • •"
                placeholderTextColor={JuicyColors.inkSoft}
                value={otp}
                onChangeText={(t) => {
                  setOtp(t.replace(/\D/g, '').slice(0, 4));
                  setError('');
                }}
              />
              {!!error && <Text style={styles.error}>{error}</Text>}
              <PrimaryButton
                label="Verify & Continue"
                disabled={otp.length !== 4}
                loading={loading}
                onPress={confirmOtp}
                style={styles.actionBtn}
              />
              <View style={styles.otpFooter}>
                <MiniButton
                  label="Change number"
                  onPress={() => {
                    setStage('phone');
                    setOtp('');
                    setError('');
                  }}
                />
                <MiniButton label="Resend OTP" onPress={() => setError('')} />
              </View>
            </>
          )}

          {stage === 'name' && (
            <>
              <Text style={styles.h2}>What should we call you?</Text>
              <Text style={styles.subintro}>
                Just your first name is fine — it personalizes your Home screen and orders.
              </Text>
              <TextInput
                style={styles.nameInput}
                placeholder="e.g. Aisha"
                placeholderTextColor={JuicyColors.inkSoft}
                autoFocus
                value={name}
                onChangeText={setName}
              />
              {!!error && <Text style={styles.error}>{error}</Text>}
              <PrimaryButton
                label="Start using Juicy"
                disabled={!nameValid}
                loading={loading}
                onPress={finish}
              />
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: JuicyColors.bg,
  },
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
  },
  brand: {
    alignItems: 'center',
    marginBottom: 28,
  },
  brandTitle: {
    fontFamily: JuicyFonts.display,
    fontSize: 30,
    color: JuicyColors.primaryDark,
  },
  brandSub: {
    fontFamily: JuicyFonts.body,
    fontSize: 12.5,
    color: JuicyColors.inkSoft,
    marginTop: 4,
  },
  h2: {
    fontFamily: JuicyFonts.display,
    fontSize: 18,
    color: JuicyColors.ink,
    marginBottom: 2,
  },
  subintro: {
    fontFamily: JuicyFonts.body,
    fontSize: 13,
    color: JuicyColors.inkSoft,
    marginTop: 2,
    marginBottom: 16,
    lineHeight: 18,
  },
  bold: {
    fontFamily: JuicyFonts.bodyBold,
    color: JuicyColors.ink,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: JuicyColors.line,
    borderRadius: JuicyRadii.md,
    paddingHorizontal: 13,
    paddingVertical: Platform.OS === 'ios' ? 12 : 4,
    backgroundColor: JuicyColors.surface,
  },
  phonePrefix: {
    fontFamily: JuicyFonts.bodySemiBold,
    fontSize: 13.5,
    color: JuicyColors.ink,
    paddingRight: 8,
    borderRightWidth: 1,
    borderRightColor: JuicyColors.line,
  },
  phoneInput: {
    flex: 1,
    paddingLeft: 8,
    fontFamily: JuicyFonts.body,
    fontSize: 13.5,
    color: JuicyColors.ink,
  },
  otpInput: {
    borderWidth: 1.5,
    borderColor: JuicyColors.line,
    borderRadius: JuicyRadii.md,
    backgroundColor: JuicyColors.surface,
    textAlign: 'center',
    fontFamily: JuicyFonts.mono,
    fontSize: 24,
    letterSpacing: 12,
    paddingVertical: 14,
    color: JuicyColors.ink,
  },
  nameInput: {
    borderWidth: 1.5,
    borderColor: JuicyColors.line,
    borderRadius: JuicyRadii.md,
    backgroundColor: JuicyColors.surface,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontFamily: JuicyFonts.body,
    fontSize: 13.5,
    color: JuicyColors.ink,
    marginBottom: 4,
  },
  error: {
    fontFamily: JuicyFonts.body,
    fontSize: 11.5,
    color: JuicyColors.error,
    marginTop: 8,
  },
  actionBtn: {
    marginTop: 16,
  },
  otpFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
});
