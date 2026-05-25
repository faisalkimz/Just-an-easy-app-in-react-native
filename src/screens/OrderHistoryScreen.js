import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

const ORDERS = [
  { id: '1', restaurant: 'Chicken Republic', items: 'Express combo', total: 12000, status: 'Delivered', date: 'Today, 2:30 PM', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=200&q=80' },
  { id: '2', restaurant: 'Café Javas', items: 'Cappuccino, Croissant', total: 18000, status: 'Delivered', date: 'Yesterday, 11:15 AM', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=200&q=80' },
  { id: '3', restaurant: 'Luwombo Palace', items: 'Luwombo (Beef + Peanut)', total: 25000, status: 'In Transit', date: 'Today, 5:00 PM', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80' },
  { id: '4', restaurant: 'Mega Standard', items: 'Honey Beans, Rice', total: 15000, status: 'Preparing', date: 'Today, 6:30 PM', image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=200&q=80' },
];

export default function OrderHistoryScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('all');
  const fadeAnim = useRef(ORDERS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(80, fadeAnim.map(anim => Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }))).start();
  }, []);

  const filtered = activeTab === 'all' ? ORDERS : ORDERS.filter(o => o.status.toLowerCase() === activeTab);
  const statusColor = (s) => s === 'Delivered' ? COLORS.success : s === 'In Transit' ? COLORS.info : COLORS.warning;

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Order History</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {['all', 'delivered', 'intransit', 'preparing'].map(tab => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab === 'intransit' ? 'In Transit' : tab.charAt(0).toUpperCase() + tab.slice(1)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {filtered.map((order, i) => (
          <Animated.View key={order.id} style={[styles.card, { opacity: fadeAnim[i], transform: [{ translateX: fadeAnim[i].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
            <Image source={{ uri: order.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{order.restaurant}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusColor(order.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: statusColor(order.status) }]}>{order.status}</Text>
                </View>
              </View>
              <Text style={styles.cardSubtitle}>{order.items}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.cardDate}>{order.date}</Text>
                <Text style={styles.cardTotal}>{LOCALIZATION.formatCurrency(order.total)}</Text>
              </View>
            </View>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBackground: { backgroundColor: COLORS.primary },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  back: { padding: SPACING.xs, width: 40 },
  headerTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.white },
  body: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: 100, gap: SPACING.md },
  tabsScroll: { gap: SPACING.sm, marginBottom: SPACING.md },
  tab: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: BORDER_RADIUS.pill, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  tabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textMuted },
  tabTextActive: { color: COLORS.white },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderLight, ...SHADOWS.sm, flexDirection: 'row' },
  cardImage: { width: 80, height: 80, resizeMode: 'cover' },
  cardContent: { flex: 1, padding: SPACING.md, justifyContent: 'center' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  cardTitle: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textDark },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: BORDER_RADIUS.sm },
  statusText: { fontSize: 10, fontWeight: TYPOGRAPHY.weights.bold },
  cardSubtitle: { fontSize: 12, color: COLORS.textMuted, marginBottom: 4 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardDate: { fontSize: 11, color: COLORS.textLight },
  cardTotal: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.primaryDark },
});
