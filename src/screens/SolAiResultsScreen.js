import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

const RECOMMENDATIONS = [
  {
    id: '1',
    name: 'Luwombo Palace - Kololo',
    priceRange: 'USh 15,000 - 25,000',
    rating: 4.8,
    reviews: '340',
    deliveryTime: '20 - 30 min',
    category: 'Local Food • Fast Casual',
    recommendationTag: 'Sola Recommends: Best value for money',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '2',
    name: 'Matooke & Rolex Hub - Wandegeya',
    priceRange: 'USh 10,000 - 18,000',
    rating: 4.6,
    reviews: '280',
    deliveryTime: '25 - 35 min',
    category: 'Local Food • Quick Bites',
    recommendationTag: 'Sola Recommends: Consistent quality across visits',
    image: 'https://images.unsplash.com/photo-1600490036275-35f5f1656891?auto=format&fit=crop&w=400&q=80',
  },
];

export default function SolAiResultsScreen({ navigation }) {
  return (
    <View style={styles.container}>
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        <Text style={styles.subheadingTitle}>Recommendations based on your chat:</Text>

        {/* Listings cards matching mockups */}
        <View style={styles.listContainer}>
          {RECOMMENDATIONS.map((res) => (
            <View key={res.id} style={styles.card}>
              <Image source={{ uri: res.image }} style={styles.cardImage} />

              <View style={styles.cardInfo}>
                <View style={styles.titleRow}>
                  <Text style={styles.restaurantName}>{res.name}</Text>
                  <Text style={styles.priceText}>{res.priceRange}</Text>
                </View>

                {/* Meta details */}
                <View style={styles.metaRow}>
                  <View style={styles.metaCol}>
                    <Ionicons name="star" size={13} color={COLORS.accentYellow} style={styles.starIcon} />
                    <Text style={styles.metaText}>{res.rating} ({res.reviews})</Text>
                  </View>
                  <Text style={styles.bullet}>•</Text>
                  <View style={styles.metaCol}>
                    <Ionicons name="time-outline" size={13} color={COLORS.textMuted} style={styles.timeIcon} />
                    <Text style={styles.metaText}>{res.deliveryTime}</Text>
                  </View>
                </View>

                <Text style={styles.categoryText}>{res.category}</Text>

                {/* Sola Recommends Yellow Tag Capsule */}
                <View style={styles.recTag}>
                  <Ionicons name="sparkles" size={12} color="#92400E" style={styles.recIcon} />
                  <Text style={styles.recTagText}>{res.recommendationTag}</Text>
                </View>

                {/* Select button trigger CTA */}
                <TouchableOpacity
                  style={styles.selectButton}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('MealDetail', { restaurantName: res.name })}
                >
                  <Text style={styles.selectBtnText}>Select {res.name.split(' - ')[0]}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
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
  scrollBody: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 90,
  },
  subheadingTitle: {
    fontSize: TYPOGRAPHY.sizes.sm + 1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  listContainer: {
    gap: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  cardImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  cardInfo: {
    padding: SPACING.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  restaurantName: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    flex: 1,
    marginRight: SPACING.sm,
  },
  priceText: {
    fontSize: 12,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  metaCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginRight: 4,
  },
  timeIcon: {
    marginRight: 4,
  },
  metaText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  bullet: {
    marginHorizontal: SPACING.sm,
    color: COLORS.textLight,
  },
  categoryText: {
    fontSize: 11,
    color: COLORS.textLight,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.sm,
  },
  recTag: {
    backgroundColor: '#FEF3C7', // Faint yellow capsule
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: SPACING.md,
  },
  recIcon: {
    marginRight: 4,
  },
  recTagText: {
    fontSize: 10,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#92400E',
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  selectButton: {
    backgroundColor: COLORS.primary,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectBtnText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.sm + 1,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
});
