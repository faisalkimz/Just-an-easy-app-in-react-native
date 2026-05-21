import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, LOCALIZATION } from '../styles/theme';

const PRODUCT_ITEMS = [
  {
    id: '1',
    name: 'Hollandia Yoghurt (1Ltr)',
    price: 7500, // USh 7,500
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '2',
    name: 'Mugik Detergent (Unit)',
    price: 6800, // USh 6,800
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '3',
    name: 'Coke Drink (Pack)',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '4',
    name: 'Coke Drink (Unit)',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '5',
    name: 'Table Water (Pack)',
    price: 6000,
    image: 'https://images.unsplash.com/photo-1548839140-29a88648f238?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '6',
    name: 'Table Water (Unit)',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=300&q=80',
  },
];

export default function ProductCategoryScreen({ navigation, route }) {
  const categoryTitle = route.params?.categoryTitle || 'Beverages';
  const [cartQuantities, setCartQuantities] = useState({});

  const handleIncrement = (id, name) => {
    const qty = (cartQuantities[id] || 0) + 1;
    setCartQuantities({ ...cartQuantities, [id]: qty });
    Alert.alert('Added', `${name} quantity increased to ${qty}.`);
  };

  const handleDecrement = (id) => {
    if (cartQuantities[id] > 0) {
      setCartQuantities({ ...cartQuantities, [id]: cartQuantities[id] - 1 });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{categoryTitle}</Text>
        <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
          <Ionicons name="search-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Grid List */}
      <FlatList
        data={PRODUCT_ITEMS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.rowWrapper}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const qty = cartQuantities[item.id] || 0;
          return (
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
              </View>

              <View style={styles.infoBlock}>
                <Text style={styles.productName} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.productPrice}>{LOCALIZATION.formatCurrency(item.price)}</Text>

                {/* Bottom Action Trigger */}
                <View style={styles.actionRow}>
                  {qty > 0 ? (
                    <View style={styles.counterRow}>
                      <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => handleDecrement(item.id)}
                      >
                        <Ionicons name="remove" size={14} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text style={styles.qtyText}>{qty}</Text>
                      <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => handleIncrement(item.id, item.name)}
                      >
                        <Ionicons name="add" size={14} color={COLORS.primary} />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.addButton}
                      activeOpacity={0.8}
                      onPress={() => handleIncrement(item.id, item.name)}
                    >
                      <Ionicons name="add" size={18} color={COLORS.white} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          );
        }}
      />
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
  listContainer: {
    padding: SPACING.md,
    paddingBottom: 90,
  },
  rowWrapper: {
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    width: '48%',
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  imageContainer: {
    height: 100,
    backgroundColor: '#F3F4F6',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  infoBlock: {
    padding: SPACING.md,
  },
  productName: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textDark,
    fontFamily: TYPOGRAPHY.fontFamily,
    height: 38,
  },
  productPrice: {
    fontSize: 12,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.textMuted,
    fontFamily: TYPOGRAPHY.fontFamily,
    marginTop: 4,
    marginBottom: 8,
  },
  actionRow: {
    alignItems: 'flex-end',
    height: 28,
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
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginHorizontal: 6,
  },
});
