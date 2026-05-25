import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function GroupSplitScreen({ navigation }) {
  const [selectedOption, setSelectedOption] = useState('own');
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

  const handleCheckout = () => {
    let finalAmount = 4200;
    
    if (selectedOption === 'all') {
      finalAmount = 20400;
    } else if (selectedOption === 'equal') {
      finalAmount = 20600;
    }

    navigation.navigate('OrderSuccess', { totalAmount: finalAmount });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Set Who Pays</Text>
          <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Home')} style={styles.cancelButton} activeOpacity={0.7}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Stepper Progress Bar (Screenshot 2, Middle Phone) */}
        <View style={styles.stepperContainer}>
          <View style={styles.stepItem}>
            <View style={[styles.stepCircle, styles.stepCircleCompleted]}>
              <Ionicons name="checkmark" size={14} color={COLORS.white} />
            </View>
            <Text style={[styles.stepLabel, styles.stepLabelCompleted]}>Cart</Text>
          </View>
          
          <View style={[styles.stepConnector, styles.stepConnectorCompleted]} />
          
          <View style={styles.stepItem}>
            <View style={[styles.stepCircle, styles.stepCircleActive]}>
              <Text style={styles.stepCircleTextActive}>2</Text>
            </View>
            <Text style={[styles.stepLabel, styles.stepLabelActive]}>Pick Who Pays</Text>
          </View>
          
          <View style={styles.stepConnector} />
          
          <View style={styles.stepItem}>
            <View style={styles.stepCircleInactive}>
              <Text style={styles.stepCircleTextInactive}>3</Text>
            </View>
            <Text style={styles.stepLabelInactive}>Checkout</Text>
          </View>
        </View>

        {/* Green Notification Band matching Screenshot 2 */}
        <View style={styles.readyNotification}>
          <Ionicons name="gift-outline" size={18} color={COLORS.white} />
          <Text style={styles.readyNotificationText}>All orders are ready!</Text>
        </View>

        {/* Lock Information Banner matching Screenshot 2 */}
        <View style={styles.lockBanner}>
          <View style={styles.lockIconContainer}>
            <Ionicons name="lock-closed" size={22} color={COLORS.primaryDark} />
          </View>
          <View style={styles.lockTextContainer}>
            <Text style={styles.lockTitle}>The order is now locked</Text>
            <Text style={styles.lockDescription}>
              No one can add to or edit items. Set who pays and checkout to notify participants and update their status.
            </Text>
          </View>
        </View>

        {/* Select Payment Option cards (radio selections) */}
        <View style={styles.optionsList}>
          {/* Option 1: Pay for your own order */}
          <TouchableOpacity
            style={[styles.optionCard, selectedOption === 'own' && styles.optionCardSelected]}
            onPress={() => setSelectedOption('own')}
            activeOpacity={0.85}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <View style={[styles.radioOuter, selectedOption === 'own' && styles.radioOuterSelected]}>
                  {selectedOption === 'own' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.optionTitle}>Pay for your order</Text>
              </View>
              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Amount</Text>
                <Text style={styles.amountValue}>{LOCALIZATION.formatCurrency(4200)}</Text>
              </View>
            </View>
            <Text style={styles.optionDescription}>
              You only pay for what you ordered (fees included). Everyone pays for their orders.
            </Text>
          </TouchableOpacity>

          {/* Option 2: Pay for everyone */}
          <TouchableOpacity
            style={[styles.optionCard, selectedOption === 'all' && styles.optionCardSelected]}
            onPress={() => setSelectedOption('all')}
            activeOpacity={0.85}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <View style={[styles.radioOuter, selectedOption === 'all' && styles.radioOuterSelected]}>
                  {selectedOption === 'all' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.optionTitle}>Pay for everyone</Text>
              </View>
              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Amount</Text>
                <Text style={styles.amountValue}>{LOCALIZATION.formatCurrency(20400)}</Text>
              </View>
            </View>
            <Text style={styles.optionDescription}>
              You pay for the full orders (fees included) for the whole group.
            </Text>
          </TouchableOpacity>

          {/* Option 3: Split equally */}
          <TouchableOpacity
            style={[styles.optionCard, selectedOption === 'equal' && styles.optionCardSelected]}
            onPress={() => setSelectedOption('equal')}
            activeOpacity={0.85}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <View style={[styles.radioOuter, selectedOption === 'equal' && styles.radioOuterSelected]}>
                  {selectedOption === 'equal' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.optionTitle}>Split equally with</Text>
              </View>
              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Amount</Text>
                <Text style={styles.amountValue}>{LOCALIZATION.formatCurrency(20600)}</Text>
              </View>
            </View>
            <Text style={styles.optionDescription}>
              Share the bill with at least one of the other group members.
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>

      {/* Bottom Action Row matching Screenshot 2 */}
      <View style={styles.bottomActions}>
        <AnimatedPressable
          style={styles.unlockBtn}
          onPress={() => navigation.goBack()}
          scaleTo={0.97}
        >
          <Ionicons name="lock-open-outline" size={16} color={COLORS.primary} style={styles.btnIcon} />
          <Text style={styles.unlockBtnText}>Unlock Order</Text>
        </AnimatedPressable>

        <AnimatedPressable
          style={styles.checkoutBtn}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutBtnText}>Checkout</Text>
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
  cancelButton: {
    padding: SPACING.xs,
  },
  cancelText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: 'bold',
  },
  scrollBody: {
    paddingBottom: 120,
  },
  // Stepper Styles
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
    width: 80,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleCompleted: {
    backgroundColor: COLORS.primary,
  },
  stepCircleActive: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  stepCircleInactive: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.textLight,
  },
  stepCircleTextActive: {
    color: COLORS.primary,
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
  stepLabelCompleted: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.bold,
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
  stepConnectorCompleted: {
    backgroundColor: COLORS.primary,
  },
  // Notification Bar
  readyNotification: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    paddingVertical: 12,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    ...SHADOWS.sm,
  },
  readyNotificationText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  // Lock Box Info
  lockBanner: {
    flexDirection: 'row',
    backgroundColor: '#E6F7F0',
    borderColor: '#A3E2C9',
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    padding: 14,
    gap: SPACING.md,
  },
  lockIconContainer: {
    justifyContent: 'center',
  },
  lockTextContainer: {
    flex: 1,
  },
  lockTitle: {
    fontSize: 13,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 2,
  },
  lockDescription: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 16,
  },
  // Payment Options Cards
  optionsList: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  optionCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    ...SHADOWS.sm,
  },
  optionCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#FAFDFB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amountLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    textTransform: 'uppercase',
  },
  amountValue: {
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 1,
  },
  optionDescription: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 18,
    paddingLeft: 28, // indentation to align under option title
  },
  // Bottom Action Row
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.safeAreaBottom,
    paddingHorizontal: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.md,
    ...SHADOWS.lg,
  },
  unlockBtn: {
    flex: 1,
    height: 50,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockBtnText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  checkoutBtn: {
    flex: 1.3,
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.md,
  },
  checkoutBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  btnIcon: {
    marginRight: 4,
  },
});
