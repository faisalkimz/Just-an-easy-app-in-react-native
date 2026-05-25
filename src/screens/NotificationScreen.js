import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';

const NOTIFICATIONS = [
  {
    id: '1',
    icon: 'bicycle-outline',
    color: COLORS.info,
    bg: '#EFF6FF',
    title: 'Order out for delivery',
    description: 'Your Chicken Republic order is 2 mins away. Get ready!',
    time: '2 min ago',
    isNew: true,
  },
  {
    id: '2',
    icon: 'people-outline',
    color: COLORS.primary,
    bg: COLORS.primaryLight,
    title: 'Marvin joined your group',
    description: 'Marvin added Chicken & Chips to the squad cart.',
    time: '15 min ago',
    isNew: true,
  },
  {
    id: '3',
    icon: 'gift-outline',
    color: '#F59E0B',
    bg: '#FEF3C7',
    title: '40% off Black Friday!',
    description: 'Celebrate with Foodsol. Offer ends Nov 18th.',
    time: '1 hour ago',
    isNew: false,
  },
  {
    id: '4',
    icon: 'star-outline',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    title: 'Rate your order',
    description: 'How was your meal from Café Javas? Tap to rate.',
    time: '3 hours ago',
    isNew: false,
  },
];

export default function NotificationScreen({ navigation }) {
  const fadeAnim = useRef(NOTIFICATIONS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(80, fadeAnim.map((anim) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      })
    )).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <TouchableOpacity style={styles.readAllBtn}>
            <Text style={styles.readAllText}>Read All</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {NOTIFICATIONS.map((notif, index) => (
          <Animated.View
            key={notif.id}
            style={[
              styles.notifCard,
              notif.isNew && styles.notifCardNew,
              { opacity: fadeAnim[index], transform: [{ translateX: fadeAnim[index].interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] },
            ]}
          >
            <View style={[styles.iconCircle, { backgroundColor: notif.bg }]}>
              <Ionicons name={notif.icon} size={22} color={notif.color} />
            </View>
            <View style={styles.notifContent}>
              <Text style={styles.notifTitle}>{notif.title}</Text>
              <Text style={styles.notifDescription}>{notif.description}</Text>
              <Text style={styles.notifTime}>{notif.time}</Text>
            </View>
            {notif.isNew && <View style={styles.newDot} />}
          </Animated.View>
        ))}
        <View style={styles.emptyBottom} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBackground: {
    backgroundColor: COLORS.primary,
  },
  header: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  backButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  readAllBtn: {
    padding: SPACING.xs,
  },
  readAllText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  scrollBody: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 100,
    gap: SPACING.md,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
    alignItems: 'center',
    position: 'relative',
  },
  notifCardNew: {
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  notifContent: {
    flex: 1,
  },
  notifTitle: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 2,
  },
  notifDescription: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 18,
    marginBottom: 4,
  },
  notifTime: {
    fontSize: 10,
    color: COLORS.textLight,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  newDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    position: 'absolute',
    top: 12,
    right: 12,
  },
  emptyBottom: {
    height: 40,
  },
});
