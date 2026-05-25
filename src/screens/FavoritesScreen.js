import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

const FAVORITES = [
  { id: '1', name: 'Chicken Republic - Mokolo', rating: 4.5, deliveryTime: '5-10 min', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80', tag: '40% OFF' },
  { id: '2', name: 'Café Javas - Kampala Road', rating: 4.8, deliveryTime: '15-20 min', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80', tag: null },
  { id: '3', name: 'Luwombo Palace - Kololo', rating: 4.7, deliveryTime: '20-30 min', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tag: 'Popular' },
];

export default function FavoritesScreen({ navigation }) {
  const fadeAnim = useRef(FAVORITES.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(80, fadeAnim.map(anim => Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }))).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}><Ionicons name="arrow-back" size={24} color={COLORS.white} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Favorites</Text>
          <View style={styles.back} />
        </SafeAreaView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        {FAVORITES.map((fav, i) => (
          <Animated.View key={fav.id} style={[styles.card, { opacity: fadeAnim[i], transform: [{ translateY: fadeAnim[i].interpolate({ inputRange: [0, 1], outputRange: [15, 0] }) }] }]}>
            <Image source={{ uri: fav.image }} style={styles.cardImage} />
            {fav.tag && <View style={styles.tag}><Text style={styles.tagText}>{fav.tag}</Text></View>}
            <View style={styles.cardContent}>
              <Text style={styles.cardName}>{fav.name}</Text>
              <View style={styles.metaRow}>
                <Ionicons name="star" size={12} color={COLORS.accentYellow} /><Text style={styles.metaText}> {fav.rating}</Text>
                <Text style={styles.metaDot}>  •  </Text>
                <Ionicons name="time-outline" size={12} color={COLORS.textMuted} /><Text style={styles.metaText}> {fav.deliveryTime}</Text>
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
  body: { padding: SPACING.lg, paddingBottom: 100, gap: SPACING.md },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderLight, ...SHADOWS.sm },
  cardImage: { width: '100%', height: 120, resizeMode: 'cover' },
  tag: { position: 'absolute', top: SPACING.sm, left: SPACING.sm, backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: BORDER_RADIUS.sm },
  tagText: { fontSize: 10, fontWeight: TYPOGRAPHY.weights.bold, color: '#92400E' },
  cardContent: { padding: SPACING.md },
  cardName: { fontSize: 14, fontWeight: TYPOGRAPHY.weights.bold, color: COLORS.textDark, marginBottom: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 11, color: COLORS.textMuted },
  metaDot: { color: COLORS.textLight, fontSize: 11 },
});
