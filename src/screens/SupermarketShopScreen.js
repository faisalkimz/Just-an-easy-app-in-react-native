import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

export default function SupermarketShopScreen({ navigation, route }) {
  const shop = route.params?.shop || { name: 'Capital Shoppers', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80' };
  const [quantities, setQuantities] = useState({});

  const items = [
    {
      id: '1',
      name: 'Sachet Salt (1KG)',
      price: 2000, // USh 2,000
      image: 'https://images.unsplash.com/photo-1594911774802-8822a707c9f3?auto=format&fit=crop&w=250&q=80', // Salt grains
    },
    {
      id: '2',
      name: 'Honey Beans (One Congo)',
      price: 8500, // USh 8,500
      image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=250&q=80', // Beans bowl
    },
  ];

  const handleAddItem = (itemId, name) => {
    const newQty = (quantities[itemId] || 0) + 1;
    setQuantities({ ...quantities, [itemId]: newQty });
    Alert.alert('Item Added', `${name} has been added to your cart.`);
  };

  const handleRemoveItem = (itemId) => {
    if (quantities[itemId] > 0) {
      setQuantities({ ...quantities, [itemId]: quantities[itemId] - 1 });
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Banner Image with back action */}
      <View style={styles.bannerContainer}>
        <Image source={{ uri: shop.image }} style={styles.shopImage} />
        <View style={styles.gradientOverlay} />

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Supermarket Title Info Block */}
        <View style={styles.shopDetailsCard}>
          <Text style={styles.shopName}>{shop.name}</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusBadge}>
              <View style={styles.statusIndicator} />
              <Text style={styles.statusText}>Open until 8:00 PM</Text>
            </View>
            <Text style={styles.metaDivider}>•</Text>
            <Text style={styles.deliveryText}>15 - 20 min • {LOCALIZATION.formatCurrency(1000)}</Text>
          </View>

          {/* Green Free Delivery promotional banner */}
          <View style={styles.promoBanner}>
            <Ionicons name="gift-outline" size={20} color={COLORS.primaryDark} style={styles.promoIcon} />
            <View style={styles.promoTextContainer}>
              <Text style={styles.promoTitle}>Free Delivery for 30 days!</Text>
              <Text style={styles.promoSubtitle}>Start saving on every supermarket order.</Text>
            </View>
          </View>
        </View>

        {/* Essentials Product Row Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Essentials</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('ProductCategory', { categoryTitle: 'Beverages' })}>
            <Text style={styles.seeAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* Product Cards Row Grid */}
        <View style={styles.productGrid}>
          {items.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <View key={item.id} style={styles.productCard}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.productPrice}>{LOCALIZATION.formatCurrency(item.price)}</Text>
                  
                  {/* Action counter button */}
                  <View style={styles.actionRow}>
                    {qty > 0 ? (
                      <View style={styles.counterRow}>
                        <TouchableOpacity
                          style={styles.counterBtn}
                          onPress={() => handleRemoveItem(item.id)}
                        >
                          <Ionicons name="remove" size={16} color={COLORS.primary} />
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{qty}</Text>
                        <TouchableOpacity
                          style={styles.counterBtn}
                          onPress={() => handleAddItem(item.id, item.name)}
                        >
                          <Ionicons name="add" size={16} color={COLORS.primary} />
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={styles.addButton}
                        activeOpacity={0.8}
                        onPress={() => handleAddItem(item.id, item.name)}
                      >
                        <Ionicons name="add" size={20} color={COLORS.white} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* Bottom Categories Quick Jumper Pills (e.g. Beverages) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop Categories</Text>
        </View>

        <View style={styles.categoryJumperRow}>
          <TouchableOpacity
            style={styles.categoryPill}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ProductCategory', { categoryTitle: 'Beverages' })}
          >
            <Ionicons name="wine-outline" size={18} color={COLORS.primaryDark} style={styles.pillIcon} />
            <Text style={styles.pillText}>Beverages</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.primaryDark} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryPill} activeOpacity={0.8}>
            <Ionicons name="basket-outline" size={18} color={COLORS.textMuted} style={styles.pillIcon} />
            <Text style={styles.pillTextMuted}>Bakery</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.textLight} />
          </TouchableOpacity>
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
  bannerContainer: {
    height: 180,
    position: 'relative',
    backgroundColor: '#E5E7EB',
  },
  shopImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollBody: {
    paddingBottom: 90,
  },
  shopDetailsCard: {
    backgroundColor: COLORS.white,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  shopName: {
    fontSize: 22,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF', // Light blue status highlight
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  statusIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.info,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#1E40AF',
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  metaDivider: {
    marginHorizontal: SPACING.sm,
    color: COLORS.textLight,
  },
  deliveryText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  promoBanner: {
    flexDirection: 'row',
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: 'rgba(0, 182, 110, 0.2)',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  promoIcon: {
    marginRight: SPACING.md,
  },
  promoTextContainer: {
    flex: 1,
  },
  promoTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  promoSubtitle: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  seeAllText: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.sm,
  },
  productGrid: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  productCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  productImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: SPACING.md,
  },
  productTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 13,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 8,
  },
  actionRow: {
    alignItems: 'flex-end',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 15,
    padding: 2,
    backgroundColor: COLORS.white,
  },
  counterBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginHorizontal: 8,
  },
  categoryJumperRow: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  pillIcon: {
    marginRight: SPACING.md,
  },
  pillText: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  pillTextMuted: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
});
