import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Animated, Alert, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';

const SETTINGS_SECTIONS = [
  {
    title: 'Preferences',
    items: [
      { icon: 'notifications-outline', label: 'Push Notifications', type: 'toggle', key: 'push' },
      { icon: 'mail-outline', label: 'Email Notifications', type: 'toggle', key: 'email' },
      { icon: 'moon-outline', label: 'Dark Mode', type: 'toggle', key: 'dark' },
    ],
  },
  {
    title: 'Delivery',
    items: [
      { icon: 'location-outline', label: 'Default Location', type: 'nav', value: '47 Ladoke Akintola St' },
      { icon: 'time-outline', label: 'Preferred Time', type: 'nav', value: 'ASAP' },
      { icon: 'volume-high-outline', label: 'Sound', type: 'toggle', key: 'sound' },
    ],
  },
  {
    title: 'About',
    items: [
      { icon: 'information-circle-outline', label: 'Version', type: 'static', value: '1.0.0' },
      { icon: 'document-text-outline', label: 'Terms of Service', type: 'nav' },
      { icon: 'shield-checkmark-outline', label: 'Privacy Policy', type: 'nav' },
    ],
  },
];

export default function SettingsScreen({ navigation }) {
  const [toggles, setToggles] = useState({ push: true, email: false, dark: false, sound: true });
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <Animated.ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body} style={{ opacity: fadeAnim }}>
        {SETTINGS_SECTIONS.map((section, si) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, ii) => (
                <TouchableOpacity key={item.label} style={[styles.row, ii < section.items.length - 1 && styles.rowBorder]} activeOpacity={item.type === 'toggle' ? 1 : 0.7} onPress={() => item.type === 'nav' && Alert.alert(item.label, 'Coming soon')}>
                  <View style={[styles.iconBg, { backgroundColor: [COLORS.primaryLight, '#EFF6FF', '#F5F3FF'][si] || COLORS.primaryLight }]}>
                    <Ionicons name={item.icon} size={18} color={[COLORS.primary, COLORS.info, '#8B5CF6'][si] || COLORS.primary} />
                  </View>
                  <Text style={styles.rowLabel}>{item.label}</Text>
                  {item.type === 'toggle' ? (
                    <Switch value={toggles[item.key]} onValueChange={(v) => setToggles(prev => ({ ...prev, [item.key]: v }))} trackColor={{ false: COLORS.border, true: COLORS.primaryLight }} thumbColor={toggles[item.key] ? COLORS.primary : '#f4f3f4'} />
                  ) : item.type === 'nav' ? (
                    <View style={styles.rowRight}><Text style={styles.rowValue}>{item.value || ''}</Text><Ionicons name="chevron-forward" size={16} color={COLORS.textLight} /></View>
                  ) : (
                    <Text style={styles.rowValue}>{item.value}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBackground: { backgroundColor: COLORS.primary },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  back: { padding: SPACING.xs, width: 40 },
  headerTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.white },
  body: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: 100 },
  section: { marginBottom: SPACING.xl },
  sectionTitle: { fontSize: 12, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: SPACING.sm, marginLeft: SPACING.xs },
  sectionCard: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, ...SHADOWS.sm, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: SPACING.lg, gap: SPACING.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  iconBg: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  rowLabel: { flex: 1, fontSize: 14, fontWeight: TYPOGRAPHY.weights.medium, color: COLORS.textDark },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  rowValue: { fontSize: 13, color: COLORS.textMuted },
});
