import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  Animated,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import AnimatedPressable from '../components/AnimatedPressable';

const MY_ORDERS = [
  {
    id: '1',
    name: 'Chicken Republic',
    item: 'Express combo',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=350&q=80',
  },
  {
    id: '2',
    name: 'Item 7 (Go)',
    item: 'Rice and Chicken',
    image: 'https://images.unsplash.com/photo-1600490036275-35f5f1656891?auto=format&fit=crop&w=350&q=80',
  },
  {
    id: '3',
    name: 'Item 7 (Go)',
    item: 'Shawarma',
    image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=350&q=80',
  },
];

const CATEGORIES = [
  { id: 'supermarkets', name: 'Supermarkets', icon: 'cart-outline', color: '#3B82F6', bg: '#EFF6FF' },
  { id: 'restaurants', name: 'Restaurants', icon: 'restaurant-outline', color: '#10B981', bg: '#ECFDF5' },
  { id: 'grocery', name: 'Grocery', icon: 'leaf-outline', color: '#F59E0B', bg: '#FEF3C7' },
  { id: 'more', name: 'More', icon: 'grid-outline', color: '#8B5CF6', bg: '#F5F3FF' },
];

const KAMPALA_LOCATIONS = [
  'Acacia Mall, Kampala',
  'Nakasero Market, Kampala',
  'Kisementi, Bukoto, Kampala',
  'Lugogo Bypass, Kampala',
  'Ggaba Rd, Kabalagala, Kampala',
  'Wandegeya, Kampala',
  'Ntinda Shopping Complex, Kampala',
  'Bwaise, Kampala',
];

export default function HomeScreen({ navigation }) {
  const [selectedLocation, setSelectedLocation] = useState(KAMPALA_LOCATIONS[0]);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLocationSelect = (loc) => {
    setSelectedLocation(loc);
    setLocationModalVisible(false);
  };

  const handleBellPress = () => {
    navigation.navigate('Notifications');
  };

  const handleBannerPress = () => {
    navigation.navigate('Search', { screen: 'Restaurants' });
  };

  const handleCategoryPress = (catId) => {
    if (catId === 'restaurants') {
      navigation.navigate('Search', { screen: 'Restaurants' });
    } else if (catId === 'supermarkets') {
      navigation.navigate('SupermarketDirectory');
    } else if (catId === 'more' || catId === 'grocery') {
      navigation.navigate('Search', { screen: 'SolAi' });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Container — SafeAreaView prevents dynamic island overlap */}
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
          {/* Location Dropdown Selector Row */}
          <TouchableOpacity
            onPress={() => setLocationModalVisible(true)}
            style={styles.locationContainer}
            activeOpacity={0.7}
          >
            <Ionicons name="location" size={18} color={COLORS.white} />
            <Text style={styles.locationText} numberOfLines={1}>
              {selectedLocation}
            </Text>
            <Ionicons name="chevron-down" size={16} color={COLORS.white} />
          </TouchableOpacity>

          {/* Bell Badge Notification Icon */}
          <TouchableOpacity onPress={handleBellPress} style={styles.bellButton} activeOpacity={0.7}>
          <View style={styles.bellWrapper}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
            <View style={styles.bellBadge} />
          </View>
        </TouchableOpacity>
        </SafeAreaView>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Search Bar Section */}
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

        {/* My Orders Horizontal List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Orders</Text>
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.ordersScroll}
        >
          {MY_ORDERS.map((order) => (
            <AnimatedPressable
              key={order.id}
              style={styles.orderCard}
              onPress={() => navigation.navigate('Search', { screen: 'Restaurants' })}
              scaleTo={0.97}
            >
              <Image source={{ uri: order.image }} style={styles.orderImage} />
              <View style={styles.orderInfo}>
                <Text style={styles.orderTitle} numberOfLines={1}>
                  {order.name}
                </Text>
                <Text style={styles.orderSubtitle} numberOfLines={1}>
                  {order.item}
                </Text>
              </View>
            </AnimatedPressable>
          ))}
        </ScrollView>

        {/* Black Friday Promotional Banner Card */}
        <AnimatedPressable
          style={styles.promoBanner}
          onPress={handleBannerPress}
          scaleTo={0.98}
        >
          <View style={styles.promoTextCol}>
            <Text style={styles.promoLabel}>Black Friday Offer</Text>
            <Text style={styles.promoTitle}>40% OFF</Text>
            <Text style={styles.promoDate}>1st - 18th Nov</Text>
            
            <View style={styles.getNowButton}>
              <Text style={styles.getNowText}>Get Now</Text>
            </View>
          </View>

          <View style={styles.promoImageCol}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }}
              style={styles.promoImage}
            />
          </View>
        </AnimatedPressable>

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Search', { screen: 'Restaurants' })}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categoriesGrid}>
          {CATEGORIES.map((cat) => {
            return (
              <AnimatedPressable
                key={cat.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(cat.id)}
                scaleTo={0.93}
              >
                <View style={[styles.categoryIconBg, { backgroundColor: cat.bg }]}>
                  <Ionicons name={cat.icon} size={24} color={cat.color} />
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </AnimatedPressable>
            );
          })}
        </View>

        {/* Featured Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
        </View>

        <AnimatedPressable
          style={styles.featuredCard}
          onPress={() => navigation.navigate('Search', { screen: 'Restaurants' })}
          scaleTo={0.98}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80' }}
            style={styles.featuredImage}
          />
          <View style={styles.featuredOverlay}>
            <Text style={styles.featuredTitle}>Explore Kampala's Best Cuisine</Text>
            <Text style={styles.featuredSubtitle}>Fresh, fast, and delivered on-demand</Text>
          </View>
        </AnimatedPressable>
      </Animated.ScrollView>

      {/* Address Selection Dropdown Modal */}
      <Modal
        visible={locationModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setLocationModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setLocationModalVisible(false)}
        >
          <View style={styles.modalPanel}>
            <Text style={styles.modalTitle}>Deliver to Location</Text>
            <FlatList
              data={KAMPALA_LOCATIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.locationItem,
                    item === selectedLocation && styles.locationItemActive,
                  ]}
                  onPress={() => handleLocationSelect(item)}
                >
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color={item === selectedLocation ? COLORS.primary : COLORS.textMuted}
                    style={styles.modalLocIcon}
                  />
                  <Text
                    style={[
                      styles.locationItemText,
                      item === selectedLocation && styles.locationActiveText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBackground: {
    backgroundColor: COLORS.primary,
  },
  header: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '80%',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: BORDER_RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  locationText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginHorizontal: SPACING.xs,
  },
  bellButton: {
    padding: SPACING.xs,
  },
  bellWrapper: {
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
  scrollBody: {
    paddingBottom: 90, // Accounts for bottom navigation panel spacing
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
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
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  ordersScroll: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
    gap: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    width: 140,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  orderImage: {
    width: '100%',
    height: 90,
    resizeMode: 'cover',
  },
  orderInfo: {
    padding: SPACING.sm,
  },
  orderTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  orderSubtitle: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  promoBanner: {
    backgroundColor: '#0F5132', // Deep forest/emerald green
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    height: 140,
    flexDirection: 'row',
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  promoTextCol: {
    flex: 1.2,
    padding: SPACING.md + 2,
    justifyContent: 'space-between',
  },
  promoLabel: {
    color: '#34D399', // Emerald bright highlight
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
    textTransform: 'uppercase',
  },
  promoTitle: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: TYPOGRAPHY.weights.black,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  promoDate: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  getNowButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: BORDER_RADIUS.pill,
    alignSelf: 'flex-start',
    marginTop: SPACING.xs,
  },
  getNowText: {
    color: '#0F5132',
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.black,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  promoImageCol: {
    flex: 0.8,
    position: 'relative',
    height: '100%',
  },
  promoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  categoryCard: {
    flex: 1,
    alignItems: 'center',
  },
  categoryIconBg: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xs,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  categoryName: {
    fontSize: TYPOGRAPHY.sizes.xs + 1,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  featuredCard: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    height: 150,
    overflow: 'hidden',
    position: 'relative',
    ...SHADOWS.sm,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
    padding: SPACING.md,
  },
  featuredTitle: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.base + 1,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  featuredSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: TYPOGRAPHY.sizes.sm,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  // Modal Backdrop
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalPanel: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SPACING.lg,
    maxHeight: '50%',
    ...SHADOWS.lg,
  },
  modalTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.md,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  locationItemActive: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.sm,
  },
  modalLocIcon: {
    marginRight: SPACING.sm,
  },
  locationItemText: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    flex: 1,
  },
  locationActiveText: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
});
