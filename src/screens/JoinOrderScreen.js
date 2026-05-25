import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Animated, KeyboardAvoidingView, Platform, Alert, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function JoinOrderScreen({ navigation }) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleCodeChange = (text, index) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key, index) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleJoin = () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      Alert.alert('Invalid Code', 'Please enter a 6-digit group code.');
      return;
    }
    Alert.alert('Joined!', `You've successfully joined group order #${fullCode}.`, [
      { text: 'View Cart', onPress: () => navigation.navigate('Cart', { screen: 'GroupCart' }) },
      { text: 'OK' },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Join Group Order</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.iconCircle}>
          <Ionicons name="people-outline" size={40} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Enter Group Code</Text>
        <Text style={styles.subtitle}>Ask the organizer to share the 6-digit code</Text>
        <View style={styles.codeRow}>
          {code.map((digit, i) => (
            <TextInput
              key={i}
              ref={ref => inputRefs.current[i] = ref}
              style={[styles.codeInput, digit ? styles.codeInputFilled : null]}
              value={digit}
              onChangeText={(text) => handleCodeChange(text, i)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>
        <AnimatedPressable style={styles.joinBtn} onPress={handleJoin} disabled={code.join('').length !== 6}>
          <Text style={[styles.joinText, code.join('').length !== 6 && styles.joinTextDisabled]}>Join Order</Text>
        </AnimatedPressable>
        <Text style={styles.orText}>or</Text>
        <AnimatedPressable style={styles.scanBtn} onPress={() => Alert.alert('Scan QR', 'Camera permission needed')} scaleTo={0.97}>
          <Ionicons name="qr-code-outline" size={20} color={COLORS.primary} />
          <Text style={styles.scanText}>Scan QR Code</Text>
        </AnimatedPressable>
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
  title: { fontSize: 22, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.textDark, marginBottom: SPACING.sm },
  subtitle: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginBottom: SPACING.xl },
  codeRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.xl },
  codeInput: { width: 44, height: 54, borderRadius: BORDER_RADIUS.md, borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: COLORS.white, textAlign: 'center', fontSize: 22, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.textDark },
  codeInputFilled: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  joinBtn: { width: '100%', height: 52, backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.md, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 3, marginBottom: SPACING.md },
  joinText: { color: COLORS.white, fontSize: 16, fontWeight: TYPOGRAPHY.weights.bold },
  joinTextDisabled: { opacity: 0.5 },
  orText: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.md },
  scanBtn: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: BORDER_RADIUS.md, height: 50, justifyContent: 'center', width: '100%' },
  scanText: { color: COLORS.primary, fontSize: 15, fontWeight: TYPOGRAPHY.weights.bold },
});
