import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

export default function RestaurantCard({
  restaurant,
  onPress,
}) {
  const [isFavorite, setIsFavorite] = useState(restaurant.isFavorite || false);

  const {
    id,
    name,
    tagline,
    rating,
    reviews,
    deliveryFee,
    deliveryTime,
    status, // 'open' | 'closed'
    isItem7Go = false,
  } = restaurant;

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      style={styles.card}
      onPress={onPress}
    >
      {/* Top Banner Section */}
      <View style={styles.imageContainer}>
        {isItem7Go ? (
          /* Item 7 (Go) Custom Logo Card Box from Mockup */
          <View style={styles.item7LogoBox}>
            <Text style={styles.item7Text}>
              <Text style={styles.item7Red}>item</Text>
              <Text style={styles.item7Yellow}> 7 </Text>
              <Text style={styles.item7White}>go</Text>
            </Text>
          </View>
        ) : (
          /* Standard Food Photo Banner */
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80' }} // Premium food placeholder that matches our beautiful design rules
            style={styles.foodImage}
          />
        )}

        {/* Custom Tag Overlay e.g. 40% OFF */}
        {tagline && (
          <View style={styles.tagOverlay}>
            <Ionicons name="gift-outline" size={12} color="#D97706" style={styles.tagIcon} />
            <Text style={styles.tagText}>{tagline}</Text>
          </View>
        )}

        {/* Favorite Heart Circle Icon */}
        <TouchableOpacity
          onPress={toggleFavorite}
          style={styles.favoriteButton}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={18}
            color={isFavorite ? COLORS.error : COLORS.textDark}
          />
        </TouchableOpacity>
      </View>

      {/* Detail Text Section */}
      <View style={styles.infoContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.restaurantName}>{name}</Text>
        </View>

        {/* Rating and Meta Indicators Row */}
        <View style={styles.metaRow}>
          {/* Rating Star */}
          <View style={styles.metaCol}>
            <Ionicons name="star" size={13} color={COLORS.accentYellow} style={styles.starIcon} />
            <Text style={styles.metaText}>{rating}</Text>
          </View>

          <Text style={styles.bullet}>•</Text>

          {/* Reviews/Orders count */}
          <Text style={styles.metaText}>{reviews}</Text>

          <Text style={styles.bullet}>•</Text>

          {/* Delivery duration */}
          <View style={styles.metaCol}>
            <Ionicons name="time-outline" size={13} color={COLORS.textMuted} style={styles.timeIcon} />
            <Text style={styles.metaText}>{deliveryTime}</Text>
          </View>
        </View>

        {/* Bottom Status & Pricing row */}
        <View style={styles.bottomRow}>
          {/* Delivery fee info */}
          <View style={styles.deliveryBadge}>
            <Text style={styles.deliveryBadgeText}>
              {deliveryFee === 0 ? 'Free Delivery' : `${LOCALIZATION.currencySymbol} ${deliveryFee.toLocaleString()}`}
            </Text>
          </View>

          {/* Open / Closed Indicator */}
          <View
            style={[
              styles.statusTag,
              status === 'open' ? styles.statusTagOpen : styles.statusTagClosed,
            ]}
          >
            <Text
              style={[
                styles.statusTagText,
                status === 'open' ? styles.statusTagOpenText : styles.statusTagClosedText,
              ]}
            >
              {status === 'open' ? 'Open' : 'Closed'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  imageContainer: {
    height: 140,
    width: '100%',
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  foodImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  item7LogoBox: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1E1E1E', // Pitch black box
    justifyContent: 'center',
    alignItems: 'center',
  },
  item7Text: {
    fontSize: 26,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '800',
  },
  item7Red: {
    color: '#E11D48', // Bright Red
  },
  item7Yellow: {
    color: '#FBBF24', // Bold Gold/Yellow
    fontSize: 34,
  },
  item7White: {
    color: '#FFFFFF', // Clean White
  },
  tagOverlay: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: '#FEF3C7', // Warm light amber background
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagIcon: {
    marginRight: 4,
  },
  tagText: {
    color: '#B45309', // Dark brown/amber text
    fontSize: 10,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.white,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  infoContainer: {
    padding: SPACING.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  restaurantName: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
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
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  bullet: {
    marginHorizontal: SPACING.sm,
    color: COLORS.textLight,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  deliveryBadgeText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  statusTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusTagOpen: {
    backgroundColor: '#DEF7EC',
  },
  statusTagOpenText: {
    color: '#03543F',
  },
  statusTagClosed: {
    backgroundColor: '#FDE8E8',
  },
  statusTagClosedText: {
    color: '#9B1C1C',
  },
  statusTagText: {
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
});
