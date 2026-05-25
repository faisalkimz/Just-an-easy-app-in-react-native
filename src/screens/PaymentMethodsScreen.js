import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Alert, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

const PAYMENT_METHODS = [
  { id: '1', type: 'mobile', name: 'MTN Mobile Money', number: '+256 712 345 678', icon: 'phone-portrait-outline', isDefault: true, color: '#F59E0B', bg: '#FEF3C7' },
  { id: '2', type: 'mobile', name: 'Airtel Money', number: '+256 701 234 567', icon: 'phone-portrait-outline', isDefault: false, color: '#EF4444', bg: '#FDE8E8' },
  { id: '3', type: 'card', name: 'Visa •••• 4242', number: 'Expires 12/26', icon: 'card-outline', isDefault: false, color: COLORS.info, bg: '#EFF6FF' },
];

export default function PaymentMethodsScreen({ navigation }) {
  const fadeAnim = useRef(PAYMENT_METHODS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(100, fadeAnim.map(anim => Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }))).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Payment Methods</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Saved Payment Methods</Text>
        {PAYMENT_METHODS.map((pm, i) => (
          <Animated.View key={pm.id} style={[styles.card, { opacity: fadeAnim[i], transform: [{ translateX: fadeAnim[i].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
            <View style={styles.cardLeft}>
              <View style={[styles.iconCircle, { backgroundColor: pm.bg }]}>
                <Ionicons name={pm.icon} size={22} color={pm.color} />
              </View>
              <View style={styles.cardInfo}>
                <View style={styles.nameRow}><Text style={styles.pmName}>{pm.name}</Text>{pm.isDefault && <View style={styles.defaultBadge}><Text style={styles.defaultText}>Default</Text></View>}</View>
                <Text style={styles.pmNumber}>{pm.number}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => Alert.alert('Remove', `Remove ${pm.name}?`)}><Ionicons name="trash-outline" size={18} color={COLORS.textLight} /></TouchableOpacity>
          </Animated.View>
        ))}
        <AnimatedPressable style={styles.addBtn} onPress={() => Alert.alert('Add', 'Add new payment method')} scaleTo={0.97}>
          <Ionicons name="add-circle-outline" size={22} color={COLORS.primary} />
          <Text style={styles.addText}>Add Payment Method</Text>
        </AnimatedPressable>
        <View style={styles.secureNotice}>
          <Ionicons name="lock-closed" size={14} color={COLORS.textMuted} />
          <Text style={styles.secureText}>Your payment info is stored securely with 256-bit encryption</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBackground: { backgroundColor: COLORS.primary },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  back: { padding: SPACING.xs, width: 40, alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.white },
  body: { padding: SPACING.lg, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: SPACING.md, marginLeft: SPACING.xs },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, padding: SPACING.lg, marginBottom: SPACING.md, ...SHADOWS.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: COLORS.borderLight },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: SPACING.md },
  iconCircle: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  cardInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: 2 },
  pmName: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textDark },
  defaultBadge: { backgroundColor: COLORS.primaryLight, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  defaultText: { fontSize: 9, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.primaryDark },
  pmNumber: { fontSize: 12, color: COLORS.textMuted },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, padding: SPACING.lg, borderWidth: 1.5, borderColor: COLORS.primary, borderStyle: 'dashed', gap: SPACING.sm, marginBottom: SPACING.xl },
  addText: { color: COLORS.primary, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 14 },
  secureNotice: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.xs },
  secureText: { fontSize: 11, color: COLORS.textMuted, textAlign: 'center' },
});
