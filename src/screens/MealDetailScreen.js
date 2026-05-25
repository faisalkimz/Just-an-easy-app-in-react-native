import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

export default function MealDetailScreen({ navigation, route }) {
  const restaurantName = route.params?.restaurantName || 'Luwombo Palace';
  const handleAddToOrder = () => {
    Alert.alert(
      'Order Updated',
      'Luwombo (Beef + Peanut Stew) has been added to your group cart successfully!',
      [
        { 
          text: 'View Squad Cart', 
          onPress: () => {
            navigation.navigate('Cart', { screen: 'GroupCart' });
          } 
        },
        { text: 'Keep Browsing', onPress: () => navigation.goBack() }
      ]
    );
  };

  const otherItems = [
    { id: '1', name: 'Rolex + Tea Combo', price: 6000, image: 'https://images.unsplash.com/photo-1600490036275-35f5f1656891?auto=format&fit=crop&w=250&q=80' },
    { id: '2', name: 'Matooke & Groundnut Sauce', price: 9000, image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=250&q=80' },
    { id: '3', name: 'Luwombo combo (Chicken)', price: 18000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=250&q=80' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{restaurantName}</Text>
          <Text style={styles.headerSubtitle}>Local Food</Text>
        </View>

        <TouchableOpacity style={styles.shareBtn} activeOpacity={0.7}>
          <Ionicons name="share-social-outline" size={20} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Delivery Details */}
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={16} color={COLORS.textMuted} style={styles.metaIcon} />
          <Text style={styles.metaText}>30 - 35 min</Text>
          <Text style={styles.bullet}>•</Text>
          <Ionicons name="wallet-outline" size={16} color={COLORS.textMuted} style={styles.metaIcon} />
          <Text style={styles.metaText}>{LOCALIZATION.formatCurrency(15000)} - {LOCALIZATION.formatCurrency(25000)}</Text>
        </View>

        {/* Pick For You Large Card */}
        <View style={styles.pickForYouHeader}>
          <Text style={styles.pickTitle}>Pick for you</Text>
        </View>

        <View style={styles.mainItemCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80' }} // Stew
            style={styles.mainImage}
          />
          
          <View style={styles.mainInfo}>
            <View style={styles.dishTitleRow}>
              <Text style={styles.dishTitle}>Luwombo (Beef + Peanut Stew)</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Popular</Text>
              </View>
            </View>
            
            <Text style={styles.dishDescription}>
              Traditional Ugandan tender beef slow-cooked in a rich roasted peanut and sesame sauce, wrapped in smoked banana leaves. Serves 1-2.
            </Text>

            <TouchableOpacity
              onPress={handleAddToOrder}
              style={styles.addToOrderBtn}
              activeOpacity={0.9}
            >
              <Text style={styles.addToOrderText}>Add to Order</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Horizontal scroll of other items */}
        <View style={styles.horizontalHeader}>
          <Text style={styles.horizontalTitle}>Other dishes</Text>
        </View>

        <View style={styles.listContainerRelative}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {otherItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.smallCard}
                activeOpacity={0.9}
                onPress={() => Alert.alert(item.name, `Add ${item.name} to order for ${LOCALIZATION.formatCurrency(item.price)}?`)}
              >
                <Image source={{ uri: item.image }} style={styles.smallCardImage} />
                <View style={styles.smallCardInfo}>
                  <Text style={styles.smallCardTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.smallCardPrice}>{LOCALIZATION.formatCurrency(item.price)}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Whimsical mockup overlapping Spark float button overlay */}
          <TouchableOpacity style={styles.sparkButton} activeOpacity={0.8}>
            <Ionicons name="sparkles" size={20} color={COLORS.white} />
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
  shareBtn: {
    padding: SPACING.xs,
  },
  scrollBody: {
    paddingBottom: 90,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: SPACING.xs,
  },
  metaIcon: {
    marginLeft: SPACING.sm,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  bullet: {
    marginHorizontal: SPACING.sm,
    color: COLORS.textLight,
  },
  pickForYouHeader: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  pickTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  mainItemCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.md,
  },
  mainImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  mainInfo: {
    padding: SPACING.md + 4,
  },
  dishTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  dishTitle: {
    fontSize: TYPOGRAPHY.sizes.base + 1,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    flex: 1,
    marginRight: SPACING.sm,
  },
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.sm,
  },
  badgeText: {
    color: COLORS.primaryDark,
    fontSize: 10,
    fontWeight: 'bold',
  },
  dishDescription: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  addToOrderBtn: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  addToOrderText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.base,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  horizontalHeader: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  horizontalTitle: {
    fontSize: TYPOGRAPHY.sizes.base + 1,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  listContainerRelative: {
    position: 'relative',
    paddingBottom: SPACING.md,
  },
  horizontalScroll: {
    paddingLeft: SPACING.lg,
    paddingRight: 60, // Space for overlapping float button
    gap: SPACING.md,
  },
  smallCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    width: 130,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  smallCardImage: {
    width: '100%',
    height: 80,
    resizeMode: 'cover',
  },
  smallCardInfo: {
    padding: SPACING.sm,
  },
  smallCardTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  smallCardPrice: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  sparkButton: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    ...SHADOWS.md,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
});
