import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function GroupCartScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const [members, setMembers] = useState([
    { id: '1', name: 'You (Host)', initial: 'O', status: 'Ordering', isHost: true },
    { id: '2', name: 'Maryam', initial: 'M', status: 'Ready', isHost: false },
    { id: '3', name: 'Ngozi', initial: 'N', status: 'Ready', isHost: false },
    { id: '4', name: 'Roy', initial: 'R', status: 'Ordering', isHost: false },
  ]);

  const handleSimulateStatusToggle = (id) => {
    setMembers(prevMembers => 
      prevMembers.map(m => {
        if (m.id === id) {
          const nextStatus = m.status === 'Ready' ? 'Ordering' : 'Ready';
          return { ...m, status: nextStatus };
        }
        return m;
      })
    );
  };

  return (
    <View style={styles.flex}>
      {/* Header */}
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Group Cart</Text>
          <TouchableOpacity 
            onPress={() => Alert.alert('Options', 'Group settings and sharing options')} 
            style={styles.headerRight}
            activeOpacity={0.7}
          >
            <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Stepper Progress Bar (Screenshot 2, Right Phone) */}
        <View style={styles.stepperContainer}>
          <View style={styles.stepItem}>
            <View style={[styles.stepCircle, styles.stepCircleActive]}>
              <Text style={styles.stepCircleTextActive}>1</Text>
            </View>
            <Text style={[styles.stepLabel, styles.stepLabelActive]}>Cart</Text>
          </View>
          
          <View style={styles.stepConnector} />
          
          <View style={styles.stepItem}>
            <View style={styles.stepCircleInactive}>
              <Text style={styles.stepCircleTextInactive}>2</Text>
            </View>
            <Text style={styles.stepLabelInactive}>Pick Who Pays</Text>
          </View>
          
          <View style={styles.stepConnector} />
          
          <View style={styles.stepItem}>
            <View style={styles.stepCircleInactive}>
              <Text style={styles.stepCircleTextInactive}>3</Text>
            </View>
            <Text style={styles.stepLabelInactive}>Checkout</Text>
          </View>
        </View>

        {/* Green Notification Capsule matching Screenshot 2 */}
        <View style={styles.bannerNotification}>
          <Ionicons name="people" size={18} color={COLORS.white} />
          <Text style={styles.bannerText}>You & 3 others are ordering</Text>
        </View>

        {/* Members/Squad Status List with Premium Forest Green Gradient Style */}
        <Text style={styles.sectionTitle}>Squad Status</Text>
        <Text style={styles.sectionSubtitle}>Tap a member to simulate changing their order status:</Text>
        
        <View style={styles.memberList}>
          {members.map((member) => (
            <TouchableOpacity 
              key={member.id} 
              style={styles.memberCard} 
              activeOpacity={0.8}
              onPress={() => handleSimulateStatusToggle(member.id)}
            >
              <View style={styles.memberLeft}>
                <View style={styles.initialCircle}>
                  <Text style={styles.initialText}>{member.initial}</Text>
                </View>
                <View>
                  <Text style={styles.memberName}>{member.name}</Text>
                  <Text style={styles.memberSubText}>
                    {member.status === 'Ready' ? 'Added 2 items' : 'Choosing food...'}
                  </Text>
                </View>
              </View>

              <View style={[
                styles.statusBadge, 
                member.status === 'Ready' ? styles.statusBadgeReady : styles.statusBadgeOrdering
              ]}>
                <Text style={[
                  styles.statusText,
                  member.status === 'Ready' ? styles.statusTextReady : styles.statusTextOrdering
                ]}>
                  {member.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary (Screenshot 2, Right Phone) */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{LOCALIZATION.formatCurrency(16500)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
            <Text style={styles.summaryValue}>{LOCALIZATION.formatCurrency(2500)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Service fee</Text>
            <Text style={styles.summaryValue}>{LOCALIZATION.formatCurrency(1400)}</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Estimated Total</Text>
            <Text style={styles.totalValue}>{LOCALIZATION.formatCurrency(20400)}</Text>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Persistent Bottom Controls */}
      <View style={styles.bottomActions}>
        <AnimatedPressable
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('GroupSplit')}
        >
          <Ionicons name="lock-closed" size={18} color={COLORS.white} style={styles.btnIcon} />
          <Text style={styles.primaryBtnText}>Lock Order & Split Bill</Text>
        </AnimatedPressable>

        <AnimatedPressable
          style={styles.secondaryBtn}
          onPress={() => navigation.goBack()}
          scaleTo={0.97}
        >
          <Ionicons name="add" size={20} color={COLORS.primary} style={styles.btnIcon} />
          <Text style={styles.secondaryBtnText}>Invite More Friends</Text>
        </AnimatedPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBackground: {
    backgroundColor: COLORS.white,
  },
  header: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  backButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  headerRight: {
    padding: SPACING.xs,
  },
  scrollBody: {
    paddingBottom: SPACING.xl,
  },
  // Stepper styles
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  stepItem: {
    alignItems: 'center',
    width: 70,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: COLORS.primary,
  },
  stepCircleInactive: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.textLight,
  },
  stepCircleTextActive: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  stepCircleTextInactive: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 10,
    marginTop: 6,
    fontFamily: TYPOGRAPHY.fontFamily,
    textAlign: 'center',
  },
  stepLabelActive: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  stepLabelInactive: {
    color: COLORS.textMuted,
  },
  stepConnector: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: 4,
    marginTop: -16,
  },
  // Green banner notification (Screenshot 2)
  bannerNotification: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    paddingVertical: 12,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
    ...SHADOWS.sm,
  },
  bannerText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  // Members cards
  memberList: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#075E3D', // Beautiful forest-green background like Screenshot 2
    padding: 14,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  initialCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  initialText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  memberName: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  memberSubText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: BORDER_RADIUS.pill,
  },
  statusBadgeReady: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  statusBadgeOrdering: {
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: TYPOGRAPHY.fontFamily,
    textTransform: 'uppercase',
  },
  statusTextReady: {
    color: COLORS.white,
  },
  statusTextOrdering: {
    color: COLORS.accentYellow,
  },
  // Order Summary (Screenshot 2, Right Phone)
  summaryContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  // Bottom action sheet layout
  bottomActions: {
    backgroundColor: COLORS.white,
    paddingTop: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? 28 : SPACING.lg,
    paddingHorizontal: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    gap: SPACING.sm,
    ...SHADOWS.lg,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    height: 52,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.md,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  secondaryBtn: {
    backgroundColor: COLORS.white,
    height: 50,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  btnIcon: {
    marginRight: 6,
  },
});
