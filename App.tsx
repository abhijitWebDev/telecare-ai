import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { styles, GREEN, DARK, GRAY, WHITE } from './styles';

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
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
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
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
