import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import InputField from '../components/InputField';
import PhoneInputField from '../components/PhoneInputField';

export default function AuthScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('signup'); // 'login' | 'signup'
  
  // Signup State
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [rememberMeSignup, setRememberMeSignup] = useState(true);
  const [signupErrors, setSignupErrors] = useState({});

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMeLogin, setRememberMeLogin] = useState(true);
  const [loginErrors, setLoginErrors] = useState({});

  const validateSignup = () => {
    let errors = {};
    if (!signupEmail) errors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(signupEmail)) errors.email = 'Invalid email address';
    
    if (!signupPhone) errors.phone = 'Phone number is required';
    
    if (!signupPassword) errors.password = 'Password is required';
    else if (signupPassword.length < 6) errors.password = 'Password must be at least 6 characters';
    
    if (signupPassword !== signupConfirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateLogin = () => {
    let errors = {};
    if (!loginEmail) errors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(loginEmail)) errors.email = 'Invalid email address';
    
    if (!loginPassword) errors.password = 'Password is required';

    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignupSubmit = () => {
    if (validateSignup()) {
      navigation.replace('MainTabs');
    }
  };

  const handleLoginSubmit = () => {
    if (validateLogin()) {
      navigation.replace('MainTabs');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={COLORS.primary} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Curved Splash Wave Banner */}
          <View style={styles.headerBanner}>
            <View style={styles.foodDoodles}>
              <Ionicons name="pizza-outline" size={24} color="rgba(255, 255, 255, 0.15)" style={styles.doodle1} />
              <Ionicons name="cafe-outline" size={28} color="rgba(255, 255, 255, 0.15)" style={styles.doodle2} />
              <Ionicons name="ice-cream-outline" size={24} color="rgba(255, 255, 255, 0.15)" style={styles.doodle3} />
            </View>

            <Text style={styles.headerSubtitle}>
              {activeTab === 'signup' ? 'Get Started!' : 'Welcome!'}
            </Text>
            <Text style={styles.headerTitle}>
              {activeTab === 'signup' ? 'Signup to Foodsol' : 'Login to Foodsol'}
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            {/* Custom Interactive Tabs switch */}
            <View style={styles.tabsContainer}>
              <TouchableOpacity
                onPress={() => setActiveTab('login')}
                style={[styles.tabButton, activeTab === 'login' && styles.tabButtonActive]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    activeTab === 'login' ? styles.tabTextActive : styles.tabTextInactive,
                  ]}
                >
                  Login
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setActiveTab('signup')}
                style={[styles.tabButton, activeTab === 'signup' && styles.tabButtonActive]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    activeTab === 'signup' ? styles.tabTextActive : styles.tabTextInactive,
                  ]}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

            {/* Render Login or Signup Form fields */}
            {activeTab === 'signup' ? (
              /* SIGNUP FORM */
              <View style={styles.formFields}>
                <InputField
                  iconName="mail-outline"
                  placeholder="Enter your email address"
                  value={signupEmail}
                  onChangeText={setSignupEmail}
                  error={signupErrors.email}
                  keyboardType="email-address"
                />

                <PhoneInputField
                  value={signupPhone}
                  onChangeText={setSignupPhone}
                  error={signupErrors.phone}
                />

                <InputField
                  iconName="lock-closed-outline"
                  placeholder="Enter your password"
                  value={signupPassword}
                  onChangeText={setSignupPassword}
                  secureTextEntry={true}
                  error={signupErrors.password}
                />

                <InputField
                  iconName="lock-closed-outline"
                  placeholder="Confirm your password"
                  value={signupConfirmPassword}
                  onChangeText={setSignupConfirmPassword}
                  secureTextEntry={true}
                  error={signupErrors.confirmPassword}
                />

                {/* Remember me check row */}
                <TouchableOpacity
                  onPress={() => setRememberMeSignup(!rememberMeSignup)}
                  style={styles.checkboxRow}
                  activeOpacity={0.8}
                >
                  <View style={[styles.checkbox, rememberMeSignup && styles.checkboxChecked]}>
                    {rememberMeSignup && <Ionicons name="checkmark" size={12} color={COLORS.white} />}
                  </View>
                  <Text style={styles.checkboxLabel}>Remember me</Text>
                </TouchableOpacity>

                {/* Submit button */}
                <TouchableOpacity
                  onPress={handleSignupSubmit}
                  style={styles.submitButton}
                  activeOpacity={0.9}
                >
                  <Text style={styles.submitButtonText}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* LOGIN FORM */
              <View style={styles.formFields}>
                <InputField
                  iconName="mail-outline"
                  placeholder="Enter your email address"
                  value={loginEmail}
                  onChangeText={setLoginEmail}
                  error={loginErrors.email}
                  keyboardType="email-address"
                />

                <InputField
                  iconName="lock-closed-outline"
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                  secureTextEntry={true}
                  error={loginErrors.password}
                />

                {/* Remember me & Forgot Password Row */}
                <View style={styles.rememberForgotRow}>
                  <TouchableOpacity
                    onPress={() => setRememberMeLogin(!rememberMeLogin)}
                    style={styles.checkboxRow}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.checkbox, rememberMeLogin && styles.checkboxChecked]}>
                      {rememberMeLogin && <Ionicons name="checkmark" size={12} color={COLORS.white} />}
                    </View>
                    <Text style={styles.checkboxLabel}>Remember me</Text>
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text style={styles.forgotText}>Forgot Password</Text>
                  </TouchableOpacity>
                </View>

                {/* Submit button */}
                <TouchableOpacity
                  onPress={handleLoginSubmit}
                  style={styles.submitButton}
                  activeOpacity={0.9}
                >
                  <Text style={styles.submitButtonText}>Login</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Separator Or line */}
            <View style={styles.separatorRow}>
              <View style={styles.separatorLine} />
              <Text style={styles.separatorText}>Or Login with</Text>
              <View style={styles.separatorLine} />
            </View>

            {/* SSO Google and Apple Buttons */}
            <View style={styles.ssoRow}>
              <TouchableOpacity style={styles.ssoButton} activeOpacity={0.8}>
                <Ionicons name="logo-google" size={18} color="#EA4335" style={styles.ssoIcon} />
                <Text style={styles.ssoText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.ssoButton} activeOpacity={0.8}>
                <Ionicons name="logo-apple" size={18} color="#000000" style={styles.ssoIcon} />
                <Text style={styles.ssoText}>Apple</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Toggle Prompt */}
            {activeTab === 'login' && (
              <TouchableOpacity
                onPress={() => setActiveTab('signup')}
                style={styles.bottomPromptButton}
                activeOpacity={0.7}
              >
                <Text style={styles.bottomPromptText}>
                  Don't have an account? <Text style={styles.bottomPromptHighlight}>Sign up</Text>
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary, // Solid brand green background
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerBanner: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: 40,
    position: 'relative',
  },
  foodDoodles: {
    position: 'absolute',
    top: 10,
    right: 20,
    left: 20,
    height: 70,
  },
  doodle1: {
    position: 'absolute',
    right: 0,
    top: 5,
  },
  doodle2: {
    position: 'absolute',
    left: 10,
    top: 10,
  },
  doodle3: {
    position: 'absolute',
    right: '40%',
    top: 25,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: TYPOGRAPHY.weights.medium,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 25,
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weights.black,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  formCard: {
    flex: 1,
    backgroundColor: COLORS.background, // Faint grey background
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: SPACING.xl,
    paddingTop: 30,
    paddingBottom: SPACING.xl,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB', // Grey track
    borderRadius: BORDER_RADIUS.pill,
    padding: 4,
    height: 48,
    marginBottom: 28,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.pill,
  },
  tabButtonActive: {
    backgroundColor: COLORS.white, // White active capsule pill
    ...SHADOWS.sm,
  },
  tabButtonText: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  tabTextActive: {
    color: COLORS.primary, // Green active text
  },
  tabTextInactive: {
    color: COLORS.textMuted,
  },
  formFields: {
    width: '100%',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    marginBottom: 24,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkboxLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  rememberForgotRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
    marginBottom: 24,
  },
  forgotText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semibold,
    marginBottom: 20, // aligns with checkbox label
  },
  submitButton: {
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
    marginBottom: 24,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  separatorText: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.md,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  ssoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: SPACING.md,
    marginBottom: 20,
  },
  ssoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    height: 48,
  },
  ssoIcon: {
    marginRight: SPACING.sm,
  },
  ssoText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textDark,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  bottomPromptButton: {
    alignSelf: 'center',
    paddingVertical: SPACING.xs,
    marginTop: 8,
  },
  bottomPromptText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  bottomPromptHighlight: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
});
