import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';

export default function SolAiScreen({ navigation }) {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: "Hey! I'm Sola, your food assistant. What are you craving today? 🍲",
      sender: 'ai',
      time: '2:13 PM',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef(null);

  const handleSend = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI typing response
    setTimeout(() => {
      setIsTyping(false);
      const aiReply = {
        id: (Date.now() + 1).toString(),
        text: `Nice choice! 😋 ${text} sounds delicious. Let me know your preferences and I'll find the perfect spot in Kampala for you!`,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showResultsBtn: true, // Show results button
      };
      setMessages((prev) => [...prev, aiReply]);
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 1500);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSuggestionPress = (suggestion) => {
    handleSend(suggestion);
  };

  const suggestionsList1 = [
    'Luwombo (Beef Peanut Stew) 🍲',
    'Abula (ewedu + gbegiri)',
    'Ugandan Rolex 🍳',
    'Surprise me! 🎲',
  ];

  const suggestionsList2 = [
    'Fast delivery 🚀',
    'Cheaper 💸',
    'Local Food 🍲',
    'Top Rated 🌟',
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Sol AI</Text>
          <Text style={styles.headerSubtitle}>Your food assistant</Text>
        </View>

        <View style={styles.headerPlaceholder} />
      </View>

      {/* Messages Scroll Area */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <View key={msg.id} style={styles.messageRow}>
              <View
                style={[
                  styles.messageBubble,
                  isAi ? styles.bubbleAi : styles.bubbleUser,
                ]}
              >
                <Text style={[styles.messageText, isAi ? styles.textAi : styles.textUser]}>
                  {msg.text}
                </Text>

                {/* Optional CTA to view recommendations list inside bubble */}
                {isAi && msg.showResultsBtn && (
                  <TouchableOpacity
                    style={styles.resultsCTA}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('SolAiResults')}
                  >
                    <Text style={styles.resultsCTAText}>View Sol Recommendations</Text>
                    <Ionicons name="sparkles" size={14} color={COLORS.white} style={styles.ctaIcon} />
                  </TouchableOpacity>
                )}

                <Text style={[styles.timeText, isAi ? styles.timeAi : styles.timeUser]}>
                  {msg.time}
                </Text>
              </View>
            </View>
          );
        })}

        {/* Typing Loader Indicator bubble */}
        {isTyping && (
          <View style={styles.messageRow}>
            <View style={[styles.messageBubble, styles.bubbleAi, styles.typingBubble]}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          </View>
        )}

        {/* Suggestion Pills */}
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>Craving anything today?</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsScroll}>
            {suggestionsList1.map((sugg, i) => (
              <TouchableOpacity
                key={i}
                style={styles.pillOutline}
                onPress={() => handleSuggestionPress(sugg)}
              >
                <Text style={styles.pillTextOutline}>{sugg}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsScroll}>
            {suggestionsList2.map((sugg, i) => (
              <TouchableOpacity
                key={i}
                style={styles.pillSolid}
                onPress={() => handleSuggestionPress(sugg)}
              >
                <Text style={styles.pillTextSolid}>{sugg}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Input Message Row */}
      <View style={styles.inputArea}>
        <TextInput
          style={styles.textInput}
          placeholder="Type your message....."
          placeholderTextColor={COLORS.textLight}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => handleSend()}
        />
        <TouchableOpacity
          onPress={() => handleSend()}
          style={styles.sendButton}
          activeOpacity={0.8}
        >
          <Ionicons name="send" size={18} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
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
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.base + 1,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  headerSubtitle: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  headerPlaceholder: {
    width: 32,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 20,
  },
  messageRow: {
    width: '100%',
    marginVertical: 6,
    flexDirection: 'row',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    ...SHADOWS.sm,
  },
  bubbleAi: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    borderTopLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: COLORS.primary, // Green message bubble from mockup
    alignSelf: 'flex-end',
    borderTopRightRadius: 4,
  },
  typingBubble: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  messageText: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 20,
  },
  textAi: {
    color: COLORS.textDark,
  },
  textUser: {
    color: COLORS.white,
  },
  resultsCTA: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: BORDER_RADIUS.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.md,
  },
  resultsCTAText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: 12,
    marginRight: 6,
  },
  timeText: {
    fontSize: 9,
    marginTop: 4,
    alignSelf: 'flex-end',
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  timeAi: {
    color: COLORS.textLight,
  },
  timeUser: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  // Suggestions UI
  suggestionsContainer: {
    marginTop: SPACING.xl,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  suggestionsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  pillsScroll: {
    marginBottom: SPACING.sm,
  },
  pillOutline: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.white,
  },
  pillTextOutline: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  pillSolid: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginRight: SPACING.sm,
  },
  pillTextSolid: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  // Input Area UI
  inputArea: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    height: 44,
    paddingHorizontal: 18,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.sizes.base,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
});
