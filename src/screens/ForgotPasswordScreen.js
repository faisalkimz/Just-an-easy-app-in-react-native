import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Animated, KeyboardAvoidingView, Platform, Alert, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleReset = () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    Alert.alert('Reset Link Sent', `Check your inbox at ${email} for password reset instructions.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Reset Password</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.iconCircle}>
          <Ionicons name="lock-open-outline" size={40} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>Enter your email and we'll send you a reset link</Text>
        <View style={styles.inputCard}>
          <Ionicons name="mail-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
          <TextInput style={styles.input} placeholder="Enter your email" placeholderTextColor={COLORS.textLight} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        </View>
        <AnimatedPressable style={styles.resetBtn} onPress={handleReset} disabled={!email.trim()}>
          <Text style={[styles.resetText, !email.trim() && styles.resetTextDisabled]}>Send Reset Link</Text>
        </AnimatedPressable>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backLink}>
          <Text style={styles.backLinkText}>Back to Login</Text>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBackground: { backgroundColor: COLORS.primary },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  back: { padding: SPACING.xs, width: 40 },
  headerTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.white },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACING.xl, paddingBottom: 60 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.xl },
  title: { fontSize: 24, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.textDark, marginBottom: SPACING.sm },
  subtitle: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginBottom: SPACING.xl, lineHeight: 20 },
  inputCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: BORDER_RADIUS.md, height: 52, paddingHorizontal: SPACING.md, width: '100%', marginBottom: SPACING.xl },
  inputIcon: { marginRight: SPACING.sm },
  input: { flex: 1, height: '100%', color: COLORS.textDark, fontSize: 15 },
  resetBtn: { width: '100%', height: 52, backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.md, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 3, marginBottom: SPACING.lg },
  resetText: { color: COLORS.white, fontSize: 16, fontWeight: TYPOGRAPHY.weights.bold },
  resetTextDisabled: { opacity: 0.5 },
  backLink: { padding: SPACING.sm },
  backLinkText: { color: COLORS.primary, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 14 },
});
