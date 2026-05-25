import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Alert, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

const ADDRESSES = [
  { id: '1', label: 'Home', address: '47 Ladoke Akintola St, Kampala', isDefault: true },
  { id: '2', label: 'Work', address: 'Plot 12 Nakasero Hill Rd, Kampala', isDefault: false },
  { id: '3', label: 'Gym', address: 'Kisementi Square, Acacia, Kampala', isDefault: false },
];

export default function SavedAddressesScreen({ navigation }) {
  const fadeAnim = useRef(ADDRESSES.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(100, fadeAnim.map(anim => Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }))).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Saved Addresses</Text>
          <View style={styles.backRight} />
        </SafeAreaView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        {ADDRESSES.map((addr, i) => (
          <Animated.View key={addr.id} style={[styles.card, { opacity: fadeAnim[i], transform: [{ translateX: fadeAnim[i].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
            <View style={styles.cardLeft}>
              <View style={[styles.iconCircle, { backgroundColor: addr.label === 'Home' ? COLORS.primaryLight : addr.label === 'Work' ? '#EFF6FF' : '#F5F3FF' }]}>
                <Ionicons name={addr.label === 'Home' ? 'home-outline' : addr.label === 'Work' ? 'briefcase-outline' : 'fitness-outline'} size={20} color={addr.label === 'Home' ? COLORS.primary : addr.label === 'Work' ? COLORS.info : '#8B5CF6'} />
              </View>
              <View style={styles.addrInfo}>
                <View style={styles.labelRow}><Text style={styles.addrLabel}>{addr.label}</Text>{addr.isDefault && <View style={styles.defaultBadge}><Text style={styles.defaultText}>Default</Text></View>}</View>
                <Text style={styles.addrText}>{addr.address}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('Edit', `Edit ${addr.label} address`)}><Ionicons name="ellipsis-horizontal" size={18} color={COLORS.textMuted} /></TouchableOpacity>
          </Animated.View>
        ))}
        <AnimatedPressable style={styles.addBtn} onPress={() => Alert.alert('Add', 'New address form')} scaleTo={0.97}>
          <Ionicons name="add-circle-outline" size={22} color={COLORS.primary} />
          <Text style={styles.addText}>Add New Address</Text>
        </AnimatedPressable>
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
  body: { padding: SPACING.lg, paddingBottom: 100, gap: SPACING.md },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, padding: SPACING.lg, ...SHADOWS.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: COLORS.borderLight },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: SPACING.md },
  iconCircle: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  addrInfo: { flex: 1 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: 2 },
  addrLabel: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textDark },
  defaultBadge: { backgroundColor: COLORS.primaryLight, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  defaultText: { fontSize: 9, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.primaryDark },
  addrText: { fontSize: 12, color: COLORS.textMuted, lineHeight: 16 },
  editBtn: { padding: SPACING.xs },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, padding: SPACING.lg, borderWidth: 1.5, borderColor: COLORS.primary, borderStyle: 'dashed', gap: SPACING.sm },
  addText: { color: COLORS.primary, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 14 },
});
