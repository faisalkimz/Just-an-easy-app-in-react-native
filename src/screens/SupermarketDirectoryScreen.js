import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';

const SUPERMARKETS_DATA = [
  {
    id: '1',
    name: 'Capital Shoppers - Kampala Rd', // Famous Ugandan supermarket
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
    distance: '1.2 km',
    hours: '9:00 AM - 9:00 PM',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Mega Standard Supermarket', // Famous Ugandan supermarket
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=400&q=80',
    rating: 4.5,
    distance: '2.5 km',
    hours: '8:00 AM - 10:00 PM',
    isFavorite: false,
  },
  {
    id: '3',
    name: 'Excellent Mart - Acacia Mall',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
    distance: '1.4 km',
    hours: '9:00 AM - 9:00 PM',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Westmead Supermarket',
    image: 'https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?auto=format&fit=crop&w=400&q=80',
    rating: 4.3,
    distance: '3.4 km',
    hours: '9:00 AM - 8:00 PM',
    isFavorite: false,
  },
  {
    id: '5',
    name: 'B-Dorcas Supermarket',
    image: 'https://images.unsplash.com/photo-1583258292688-d0213df4a3a8?auto=format&fit=crop&w=400&q=80',
    rating: 4.4,
    distance: '6.6 km',
    hours: '9:00 AM - 4:00 PM',
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Abix Ice Supermarket - Kololo',
    image: 'https://images.unsplash.com/photo-1506617424412-107653df356b?auto=format&fit=crop&w=400&q=80',
    rating: 4.8,
    distance: '4.6 km',
    hours: '10:00 AM - 8:00 PM',
    isFavorite: false,
  },
];

export default function SupermarketDirectoryScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(['1']); // Stores fav ids

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const filteredSupermarkets = SUPERMARKETS_DATA.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Supermarkets</Text>
        <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
          <Ionicons name="funnel-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search anything"
              placeholderTextColor={COLORS.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <Ionicons name="options-outline" size={22} color={COLORS.textDark} />
          </TouchableOpacity>
        </View>

        {/* Directory List */}
        <View style={styles.listContainer}>
          {filteredSupermarkets.map((shop) => {
            const isFav = favorites.includes(shop.id);
            return (
              <TouchableOpacity
                key={shop.id}
                style={styles.card}
                activeOpacity={0.95}
                onPress={() => navigation.navigate('SupermarketShop', { shop })}
              >
                <Image source={{ uri: shop.image }} style={styles.cardImage} />

                {/* Favorite Toggle */}
                <TouchableOpacity
                  onPress={() => toggleFavorite(shop.id)}
                  style={styles.favoriteButton}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={isFav ? 'heart' : 'heart-outline'}
                    size={18}
                    color={isFav ? COLORS.error : COLORS.textDark}
                  />
                </TouchableOpacity>

                {/* Details Footer Overlay style */}
                <View style={styles.cardInfo}>
                  <Text style={styles.shopName}>{shop.name}</Text>
                  
                  <View style={styles.metaRow}>
                    <View style={styles.metaCol}>
                      <Ionicons name="star" size={13} color={COLORS.accentYellow} style={styles.starIcon} />
                      <Text style={styles.metaText}>{shop.rating}</Text>
                    </View>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.metaText}>{shop.distance}</Text>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.metaText}>{shop.hours}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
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
    backgroundColor: COLORS.primary,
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
  bellButton: {
    padding: SPACING.xs,
  },
  scrollBody: {
    paddingBottom: 90,
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    gap: SPACING.sm,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    height: 48,
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.sizes.base,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  filterButton: {
    backgroundColor: COLORS.white,
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
    position: 'relative',
    height: 180,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.white,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    ...SHADOWS.sm,
  },
  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    padding: SPACING.md,
    justifyContent: 'flex-end',
  },
  shopName: {
    fontSize: TYPOGRAPHY.sizes.base + 1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginRight: 4,
  },
  metaText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  bullet: {
    marginHorizontal: SPACING.sm,
    color: 'rgba(255, 255, 255, 0.5)',
  },
});
