import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Animated, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

const FAQS = [
  { q: 'How do I track my order?', a: 'Go to Order History and tap on any active order to see real-time tracking.' },
  { q: 'Can I split the bill?', a: 'Yes! Use the Group Order feature and select "Split equally" at checkout.' },
  { q: 'What if my food is late?', a: 'Contact the restaurant directly through the app or reach our support team.' },
  { q: 'How do I cancel an order?', a: 'Orders can be cancelled within 2 minutes of placing them.' },
];

export default function HelpSupportScreen({ navigation }) {
  const [expanded, setExpanded] = useState(null);
  const [message, setMessage] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <Animated.ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body} style={{ opacity: fadeAnim }}>
        <View style={styles.contactCard}>
          <Ionicons name="headset-outline" size={32} color={COLORS.primary} />
          <Text style={styles.contactTitle}>Need help?</Text>
          <Text style={styles.contactSub}>Reach out to us anytime. We typically respond within 5 min.</Text>
          <View style={styles.contactRow}>
            <AnimatedPressable style={styles.contactBtn} onPress={() => navigation.navigate('MainTabs', { screen: 'Chat' })}><Ionicons name="chatbubble-ellipses-outline" size={18} color={COLORS.white} /><Text style={styles.contactBtnText}>Live Chat</Text></AnimatedPressable>
            <AnimatedPressable style={[styles.contactBtn, styles.contactBtnOutline]} onPress={() => navigation.navigate('MainTabs', { screen: 'Chat' })} scaleTo={0.97}><Ionicons name="mail-outline" size={18} color={COLORS.primary} /><Text style={[styles.contactBtnText, styles.contactBtnTextOutline]}>Email</Text></AnimatedPressable>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQS.map((faq, i) => (
          <TouchableOpacity key={i} style={styles.faqCard} activeOpacity={0.8} onPress={() => setExpanded(expanded === i ? null : i)}>
            <View style={styles.faqHeader}><Text style={styles.faqQ}>{faq.q}</Text><Ionicons name={expanded === i ? 'chevron-up' : 'chevron-down'} size={18} color={COLORS.textMuted} /></View>
            {expanded === i && <Text style={styles.faqA}>{faq.a}</Text>}
          </TouchableOpacity>
        ))}
        <Text style={styles.sectionTitle}>Send us a message</Text>
        <View style={styles.messageCard}>
          <TextInput style={styles.messageInput} placeholder="Describe your issue..." placeholderTextColor={COLORS.textLight} value={message} onChangeText={setMessage} multiline numberOfLines={4} textAlignVertical="top" />
          <AnimatedPressable style={styles.sendBtn} onPress={() => { navigation.navigate('MainTabs', { screen: 'Chat' }); setMessage(''); }} disabled={!message.trim()}><Text style={styles.sendText}>Send Message</Text></AnimatedPressable>
        </View>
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
  contactCard: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, padding: SPACING.xl, alignItems: 'center', ...SHADOWS.sm, marginBottom: SPACING.xl, borderWidth: 1, borderColor: COLORS.borderLight },
  contactTitle: { fontSize: 18, fontWeight: TYPOGRAPHY.weights.black, color: COLORS.textDark, marginTop: SPACING.md },
  contactSub: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center', marginVertical: SPACING.sm, lineHeight: 18 },
  contactRow: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.sm },
  contactBtn: { flexDirection: 'row', backgroundColor: COLORS.primary, paddingVertical: 10, paddingHorizontal: SPACING.lg, borderRadius: BORDER_RADIUS.pill, alignItems: 'center', gap: SPACING.xs },
  contactBtnOutline: { backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.primary },
  contactBtnText: { color: COLORS.white, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 13 },
  contactBtnTextOutline: { color: COLORS.primary },
  sectionTitle: { fontSize: 12, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: SPACING.sm, marginTop: SPACING.md },
  faqCard: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md, padding: SPACING.lg, marginBottom: SPACING.sm, ...SHADOWS.sm, borderWidth: 1, borderColor: COLORS.borderLight },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQ: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textDark, flex: 1 },
  faqA: { fontSize: 13, color: COLORS.textMuted, marginTop: SPACING.sm, lineHeight: 20 },
  messageCard: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg, ...SHADOWS.sm, borderWidth: 1, borderColor: COLORS.borderLight },
  messageInput: { backgroundColor: '#F9FAFB', borderRadius: BORDER_RADIUS.md, padding: SPACING.md, fontSize: 14, color: COLORS.textDark, minHeight: 100, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: SPACING.md },
  sendBtn: { backgroundColor: COLORS.primary, height: 48, borderRadius: BORDER_RADIUS.md, justifyContent: 'center', alignItems: 'center' },
  sendText: { color: COLORS.white, fontWeight: TYPOGRAPHY.weights.bold, fontSize: 14 },
});
