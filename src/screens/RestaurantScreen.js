import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  Animated,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';
import RestaurantCard from '../components/RestaurantCard';
import AnimatedPressable from '../components/AnimatedPressable';

const INITIAL_RESTAURANTS = [
  {
    id: '1',
    name: 'Chicken Republic - Mokolo',
    tagline: '40% OFF & Free Delivery!',
    rating: 4.5,
    reviews: '64+',
    deliveryFee: 0,
    deliveryTime: '5-10 min',
    status: 'open',
    isFavorite: false,
    isItem7Go: false,
  },
  {
    id: '2',
    name: 'Item 7 (Go) - Bodija',
    tagline: null,
    rating: 4.6,
    reviews: 'From 1,000+',
    deliveryFee: 1500, // USh 1,500
    deliveryTime: '30-35 min',
    status: 'closed',
    isFavorite: true,
    isItem7Go: true,
  },
  {
    id: '3',
    name: 'Café Javas - Kampala Road',
    tagline: 'Free Delivery on Orders above USh 30,000',
    rating: 4.8,
    reviews: '500+',
    deliveryFee: 2000,
    deliveryTime: '15-20 min',
    status: 'open',
    isFavorite: false,
    isItem7Go: false,
  },
  {
    id: '4',
    name: 'The Food Hub - Acacia Mall',
    tagline: 'Buy 1 Get 1 Free Pizza!',
    rating: 4.3,
    reviews: '120+',
    deliveryFee: 0,
    deliveryTime: '20-25 min',
    status: 'open',
    isFavorite: false,
    isItem7Go: false,
  },
];

const GROUP_MEMBERS = [
  { id: '1', name: 'You (Organizer)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80', status: 'Ordered' },
  { id: '2', name: 'Truth Gu', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', status: 'Ordered' },
  { id: '3', name: 'Derrick', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', status: 'Selecting...' },
  { id: '4', name: 'Marvin', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80', status: 'Ordered' },
];

export default function RestaurantScreen({ navigation }) {
  const [restaurants, setRestaurants] = useState(INITIAL_RESTAURANTS);
  const [activeSubTab, setActiveSubTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [groupModalVisible, setGroupModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSubTabPress = (tab) => {
    setActiveSubTab(tab);
  };

  const handleGroupCartPress = () => {
    setGroupModalVisible(true);
  };

  const handleCheckout = () => {
    setGroupModalVisible(false);
    navigation.navigate('OrderSuccess', { totalAmount: 12000 });
  };

  // Filter restaurants list based on search and active tab
  const filteredRestaurants = restaurants.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeSubTab === 'favorites') {
      return matchesSearch && r.isFavorite;
    }
    // 'all' and 'picked' show all items in this demo
    return matchesSearch;
  });

  return (
    <View style={styles.container}>
      {/* Top Banner Header Section */}
      <View style={styles.headerBackground}>
        <SafeAreaView style={styles.header}>
        {/* Delivering Location */}
        <TouchableOpacity style={styles.deliveringContainer} activeOpacity={0.7}>
          <Text style={styles.deliveringLabel}>Delivering to</Text>
          <View style={styles.deliveringLocationRow}>
            <Text style={styles.locationText} numberOfLines={1}>
              Acacia Mall, Kampala
            </Text>
            <Ionicons name="chevron-down" size={14} color={COLORS.white} />
          </View>
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelButton} activeOpacity={0.7}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        </SafeAreaView>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for food"
              placeholderTextColor={COLORS.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Section Heading & Sub-Filter Tabs */}
        <View style={styles.restaurantsHeader}>
          <Text style={styles.title}>Restaurants</Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterTabsScroll}
          >
            <TouchableOpacity
              onPress={() => handleSubTabPress('all')}
              style={[styles.filterTab, activeSubTab === 'all' && styles.filterTabActive]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  activeSubTab === 'all' ? styles.filterTabTextActive : styles.filterTabTextInactive,
                ]}
              >
                All Vendors
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSubTabPress('favorites')}
              style={[styles.filterTab, activeSubTab === 'favorites' && styles.filterTabActive]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  activeSubTab === 'favorites' ? styles.filterTabTextActive : styles.filterTabTextInactive,
                ]}
              >
                Favorites
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSubTabPress('picked')}
              style={[styles.filterTab, activeSubTab === 'picked' && styles.filterTabActive]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  activeSubTab === 'picked' ? styles.filterTabTextActive : styles.filterTabTextInactive,
                ]}
              >
                Picked for you
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Directory Listings */}
        <View style={styles.listContainer}>
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((res) => (
              <RestaurantCard
                key={res.id}
                restaurant={res}
                onPress={() => {
                  navigation.navigate('MealDetail', { restaurantName: res.name });
                }}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="sad-outline" size={48} color={COLORS.textLight} />
              <Text style={styles.emptyText}>No vendors match your search.</Text>
            </View>
          )}
        </View>
      </Animated.ScrollView>

      {/* Floating Group Cart Banner */}
      <AnimatedPressable
        style={styles.floatingGroupCart}
        onPress={handleGroupCartPress}
        scaleTo={0.97}
      >
        <View style={styles.groupCartLeft}>
          <View style={styles.cartIconCircle}>
            <Ionicons name="cart" size={20} color={COLORS.primary} />
          </View>
          
          <View style={styles.groupTextContainer}>
            <Text style={styles.groupTitle}>Group Cart</Text>
            <Text style={styles.groupSubtitle}>You & 3 others ordering</Text>
          </View>
        </View>

        <View style={styles.groupCartRight}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>{LOCALIZATION.formatCurrency(12000)}</Text>
        </View>
      </AnimatedPressable>

      {/* Group Cart Details Modal */}
      <Modal
        visible={groupModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setGroupModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Close Button */}
            <TouchableOpacity
              onPress={() => setGroupModalVisible(false)}
              style={styles.modalCloseButton}
            >
              <Ionicons name="close" size={24} color={COLORS.textDark} />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Squad Group Order</Text>
            <Text style={styles.modalSubtitle}>Everyone adds their food, and you pay once!</Text>

            {/* Member List */}
            <View style={styles.memberList}>
              {GROUP_MEMBERS.map((member) => (
                <View key={member.id} style={styles.memberItem}>
                  <Image source={{ uri: member.avatar }} style={styles.memberAvatar} />
                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Text
                      style={[
                        styles.memberStatus,
                        member.status === 'Ordered' ? styles.statusGreen : styles.statusOrange,
                      ]}
                    >
                      {member.status}
                    </Text>
                  </View>
                  <Text style={styles.memberPrice}>
                    {member.status === 'Ordered' ? LOCALIZATION.formatCurrency(3000) : '--'}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.modalDivider} />

            {/* Total Row */}
            <View style={styles.totalRow}>
              <Text style={styles.totalRowLabel}>Total (4 orders)</Text>
              <Text style={styles.totalRowValue}>{LOCALIZATION.formatCurrency(12000)}</Text>
            </View>

            {/* Checkout Button */}
            <AnimatedPressable
              style={styles.checkoutButton}
              onPress={handleCheckout}
            >
              <Text style={styles.checkoutText}>Checkout & Pay Shillings</Text>
            </AnimatedPressable>
          </View>
        </View>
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
  deliveringContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  deliveringLabel: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  deliveringLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginRight: 4,
  },
  cancelButton: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  cancelText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  scrollBody: {
    paddingBottom: 150, // More spacing for the floating banner + tab bar
  },
  searchSection: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  searchContainer: {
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
  restaurantsHeader: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.md,
  },
  filterTabsScroll: {
    gap: SPACING.sm,
    paddingBottom: 4,
  },
  filterTab: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm - 2,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterTabActive: {
    backgroundColor: COLORS.primary, // Green active tag
    borderColor: COLORS.primary,
  },
  filterTabText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  filterTabTextActive: {
    color: COLORS.white,
  },
  filterTabTextInactive: {
    color: COLORS.textMuted,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: SPACING.sm,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.sizes.base,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  // Floating Group Cart Banner
  floatingGroupCart: {
    position: 'absolute',
    bottom: 84, // Suspends elegantly above the persistent bottom TabBar (which is height 64 + pad = 80)
    left: 20,
    right: 20,
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    ...SHADOWS.md,
  },
  groupCartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  groupTextContainer: {
    justifyContent: 'center',
  },
  groupTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  groupSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 1,
  },
  groupCartRight: {
    alignItems: 'flex-end',
  },
  totalLabel: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 9,
    fontFamily: TYPOGRAPHY.fontFamily,
    textTransform: 'uppercase',
  },
  totalValue: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: TYPOGRAPHY.weights.black,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 1,
  },
  // Modal Overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SPACING.lg,
    position: 'relative',
    ...SHADOWS.lg,
  },
  modalCloseButton: {
    position: 'absolute',
    top: SPACING.lg,
    right: SPACING.lg,
    zIndex: 10,
  },
  modalTitle: {
    fontSize: TYPOGRAPHY.sizes.lg + 1,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginBottom: SPACING.lg,
  },
  memberList: {
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingBottom: SPACING.sm,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SPACING.md,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  memberStatus: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 2,
  },
  statusGreen: {
    color: COLORS.success,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  statusOrange: {
    color: COLORS.warning,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  memberPrice: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  modalDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  totalRowLabel: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  totalRowValue: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.primaryDark,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  checkoutButton: {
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
  },
  checkoutText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
});
