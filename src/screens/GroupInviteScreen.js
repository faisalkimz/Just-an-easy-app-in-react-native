import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

export default function GroupInviteScreen({ navigation }) {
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
  const handleCopyCode = () => {
    Alert.alert('Code Copied!', 'Group code "588787" has been copied to your clipboard. Send it to your squad!');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      {/* Header */}
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Group Order</Text>
          <View style={styles.headerPlaceholder} />
        </SafeAreaView>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.groupTitle}>Lunch with Tunde & Co</Text>

        {/* QR Code Container Mockup matching Screenshot 2 (Left Phone) */}
        <View style={styles.qrCard}>
          <View style={styles.qrFrame}>
            {/* Draw a gorgeous vector representation of a green QR code */}
            <View style={styles.qrRow}>
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={styles.qrBlock} />
              <View style={styles.qrBlock} />
              <View style={[styles.qrBlock, styles.qrCorner]} />
            </View>
            <View style={styles.qrRow}>
              <View style={styles.qrBlock} />
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={styles.qrBlock} />
            </View>
            <View style={styles.qrRow}>
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={styles.qrBlock} />
              <View style={styles.qrBlock} />
              <View style={styles.qrBlock} />
            </View>
            <View style={styles.qrRow}>
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={styles.qrBlock} />
              <View style={[styles.qrBlock, styles.qrCorner]} />
              <View style={[styles.qrBlock, styles.qrCorner]} />
            </View>
          </View>
        </View>

        {/* Descriptive Copy Text */}
        <Text style={styles.qrInstructions}>
          Scan your friend to scan the QR code to join your group order or just send them the code to join!
        </Text>

        {/* Copy Code Pill Box */}
        <View style={styles.codeBoxContainer}>
          <Text style={styles.codeText}>588787</Text>
          <TouchableOpacity onPress={handleCopyCode} style={styles.copyButton} activeOpacity={0.7}>
            <Ionicons name="copy-outline" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Primary Screen Actions */}
        <View style={styles.actionBlock}>
          <AnimatedPressable
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Cart', { screen: 'GroupSplit' })}
          >
            <Text style={styles.primaryBtnText}>Create Group Order</Text>
          </AnimatedPressable>

          <AnimatedPressable
            style={styles.secondaryBtn}
            onPress={() => navigation.getParent()?.navigate('JoinOrder')}
            scaleTo={0.97}
          >
            <Text style={styles.secondaryBtnText}>Join Group Order</Text>
          </AnimatedPressable>
        </View>
      </Animated.View>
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
  headerPlaceholder: {
    width: 32,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingTop: 30,
    paddingBottom: SPACING.safeAreaBottom + 12,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  qrCard: {
    backgroundColor: COLORS.white,
    padding: 24,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.md,
  },
  qrFrame: {
    width: 160,
    height: 160,
    gap: 8,
    justifyContent: 'center',
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    height: 34,
  },
  qrBlock: {
    width: 34,
    height: '100%',
    backgroundColor: '#E5E7EB', // Default grey squares
    borderRadius: 4,
  },
  qrCorner: {
    backgroundColor: COLORS.primary, // Green matching active QR zones
  },
  qrInstructions: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 18,
    marginVertical: SPACING.sm,
  },
  codeBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    height: 52,
    paddingHorizontal: SPACING.md,
    width: '100%',
    justifyContent: 'center',
    ...SHADOWS.sm,
    gap: SPACING.md,
  },
  codeText: {
    fontSize: 22,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    letterSpacing: 4,
  },
  copyButton: {
    padding: SPACING.xs,
  },
  actionBlock: {
    width: '100%',
    gap: SPACING.sm,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    height: 52,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  secondaryBtn: {
    backgroundColor: COLORS.white,
    height: 52,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
});
