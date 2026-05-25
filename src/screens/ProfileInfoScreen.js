import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Animated, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function ProfileInfoScreen({ navigation }) {
  const [name, setName] = useState('Sarah K.');
  const [email, setEmail] = useState('sarah.k@example.com');
  const [phone, setPhone] = useState('+256 712 345 678');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const handleSave = () => Alert.alert('Saved!', 'Your profile has been updated.');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Personal Info</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <Animated.ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body} style={{ opacity: fadeAnim }}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SK</Text>
          </View>
          <AnimatedPressable style={styles.changePhoto} onPress={() => Alert.alert('Change Photo', 'Camera or Gallery?')}><Text style={styles.changePhotoText}>Change Photo</Text></AnimatedPressable>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholderTextColor={COLORS.textLight} />
          <Text style={styles.label}>Email Address</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" placeholderTextColor={COLORS.textLight} />
          <Text style={styles.label}>Phone Number</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor={COLORS.textLight} />
        </View>
        <AnimatedPressable style={styles.saveBtn} onPress={handleSave}><Text style={styles.saveText}>Save Changes</Text></AnimatedPressable>
      </Animated.ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBackground: { backgroundColor: COLORS.primary },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  back: { padding: SPACING.xs, width: 40 },
  headerTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.white },
  body: { padding: SPACING.lg, paddingBottom: 100 },
  avatarSection: { alignItems: 'center', marginBottom: SPACING.xl },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: COLORS.primary, marginBottom: SPACING.sm },
  avatarText: { fontSize: 28, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.primary },
  changePhoto: { padding: SPACING.xs },
  changePhotoText: { color: COLORS.primary, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 13 },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg, ...SHADOWS.sm, marginBottom: SPACING.xl },
  label: { fontSize: 12, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6, marginTop: SPACING.md },
  input: { backgroundColor: '#F9FAFB', borderRadius: BORDER_RADIUS.md, height: 48, paddingHorizontal: SPACING.md, fontSize: 15, color: COLORS.textDark, borderWidth: 1, borderColor: COLORS.borderLight },
  saveBtn: { backgroundColor: COLORS.primary, height: 52, borderRadius: BORDER_RADIUS.md, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 3 },
  saveText: { color: COLORS.white, fontSize: 15, fontWeight: TYPOGRAPHY.weights.bold },
});
