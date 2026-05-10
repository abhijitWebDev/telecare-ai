import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome, Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const GREEN = '#46C75C';
const BG = '#F5F5F5';
const WHITE = '#FFFFFF';
const DARK = '#1A1A1A';
const GRAY = '#888888';
const BORDER = '#E0E0E0';

/** Draws the 4-arm medical cross used as the app logo */
function CrossLogo({ size = 64 }: { size?: number }) {
  const arm = Math.round(size * 0.3);
  const full = Math.round(size * 0.84);
  const radius = arm / 2;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          position: 'absolute',
          width: arm,
          height: full,
          backgroundColor: GREEN,
          borderRadius: radius,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: full,
          height: arm,
          backgroundColor: GREEN,
          borderRadius: radius,
        }}
      />
    </View>
  );
}

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Logo ── */}
          <View style={styles.logoCard}>
            <CrossLogo size={60} />
          </View>

          {/* ── Headings ── */}
          <Text style={styles.heading}>Sign In</Text>
          <Text style={styles.subheading}>
            Let's experience the joy of telecare AI.
          </Text>

          {/* ── Email Address ── */}
          <Text style={styles.label}>Email Address</Text>
          <View style={[styles.inputRow, emailFocused && styles.inputRowFocused]}>
            <Ionicons
              name="mail-outline"
              size={20}
              color={emailFocused ? GREEN : GRAY}
              style={styles.iconLeft}
            />
            <TextInput
              style={styles.textInput}
              placeholder="elementary221b@gmail.com"
              placeholderTextColor="#BBBBBB"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
            />
          </View>

          {/* ── Password ── */}
          <Text style={[styles.label, styles.labelTop]}>Password</Text>
          <View style={[styles.inputRow, passwordFocused && styles.inputRowFocused]}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={passwordFocused ? GREEN : GRAY}
              style={styles.iconLeft}
            />
            <TextInput
              style={styles.textInput}
              placeholder="Enter your password..."
              placeholderTextColor="#BBBBBB"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
            />
            <TouchableOpacity
              onPress={() => setShowPassword((v) => !v)}
              style={styles.eyeBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color={GRAY}
              />
            </TouchableOpacity>
          </View>

          {/* ── Sign In Button ── */}
          <TouchableOpacity style={styles.signInBtn} activeOpacity={0.82}>
            <Text style={styles.signInBtnText}>Sign In</Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={WHITE}
              style={styles.arrowIcon}
            />
          </TouchableOpacity>

          {/* ── Social Login ── */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75}>
              <FontAwesome name="facebook-f" size={22} color={DARK} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75}>
              <FontAwesome name="google" size={22} color={DARK} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75}>
              <FontAwesome name="instagram" size={22} color={DARK} />
            </TouchableOpacity>
          </View>

          {/* ── Footer Links ── */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Sign Up.</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.linkText}>Forgot your password?</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    paddingTop: Platform.OS === 'android' ? 32 : 0,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Math.min(28, width * 0.07),
    paddingTop: Platform.OS === 'ios' ? 64 : 48,
    paddingBottom: 56,
    alignItems: 'center',
  },

  // ── Logo card ──
  logoCard: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  // ── Headings ──
  heading: {
    fontSize: 34,
    fontWeight: '700',
    color: DARK,
    letterSpacing: 0.2,
    marginBottom: 8,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 14,
    color: GRAY,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 40,
  },

  // ── Labels ──
  label: {
    alignSelf: 'flex-start',
    fontSize: 13,
    fontWeight: '600',
    color: DARK,
    marginBottom: 8,
  },
  labelTop: {
    marginTop: 20,
  },

  // ── Input fields ──
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER,
    paddingHorizontal: 14,
    height: 54,
    width: '100%',
  },
  inputRowFocused: {
    borderColor: GREEN,
  },
  iconLeft: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: DARK,
    paddingVertical: 0,
  },
  eyeBtn: {
    paddingLeft: 8,
  },

  // ── Sign In button ──
  signInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GREEN,
    borderRadius: 16,
    height: 56,
    width: '100%',
    marginTop: 32,
    shadowColor: GREEN,
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  signInBtnText: {
    color: WHITE,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  arrowIcon: {
    marginLeft: 10,
  },

  // ── Social buttons ──
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 36,
  },
  socialBtn: {
    width: 58,
    height: 58,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  // ── Footer ──
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
  },
  footerText: {
    fontSize: 14,
    color: '#555555',
  },
  linkText: {
    fontSize: 14,
    color: GREEN,
    fontWeight: '600',
  },
  forgotBtn: {
    marginTop: 10,
    marginBottom: 8,
  },
});
