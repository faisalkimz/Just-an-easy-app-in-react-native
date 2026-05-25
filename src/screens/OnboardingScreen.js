import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../styles/theme';
import CircularProgress from '../components/CircularProgress';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Fresh Groceries,\nDelivered to You',
    description: 'Shop from local markets and supermarkets across Kampala. Get everything you need delivered straight to your door.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80',
    progress: 0.33,
  },
  {
    id: '2',
    title: 'Your Favourite Meals\nFrom Top Restaurants',
    description: 'Order from the best restaurants in town. From local Ugandan dishes to international cuisine — we bring it to you.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
    progress: 0.66,
  },
  {
    id: '3',
    title: 'Order Together,\nSplit with Ease',
    description: 'Create group orders with friends or colleagues. Everyone picks their own meal, you pay once, and we split it fairly.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
    progress: 1.0,
  },
];

export default function OnboardingScreen({ navigation }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      const nextIndex = activeIndex + 1;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    } else {
      navigation.replace('Auth');
    }
  };

  const handleSkip = () => {
    navigation.replace('Auth');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const currentSlide = SLIDES[activeIndex];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Main Image Slider */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.slideImageContainer}>
            <Image source={{ uri: item.image }} style={styles.slideImage} />
            <View style={styles.imageOverlay} />
            <View style={styles.imageFade} />
          </View>
        )}
      />

      {/* Bottom Info Sheet Section */}
      <View style={styles.bottomCard}>
        {/* Dynamic Curved Top Notch for Visual Polish */}
        <View style={styles.curvedNotch} />

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.description}>{currentSlide.description}</Text>

          {/* Controls Footer */}
          <View style={styles.controlsRow}>
            {/* Skip Button */}
            <TouchableOpacity onPress={handleSkip} activeOpacity={0.6}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            {/* Pagination Indicators (Dots) */}
            <View style={styles.paginationDotsContainer}>
              {SLIDES.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    index === activeIndex && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>

            {/* Circular Next Button */}
            <CircularProgress
              progress={currentSlide.progress}
              onPress={handleNext}
              size={64}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary, // Matches corporate brand green
  },
  slideImageContainer: {
    width: width,
    height: height * 0.58,
    position: 'relative',
  },
  slideImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  imageFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.46,
    backgroundColor: COLORS.primary, // Curved card matching image 3 (solid green)
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
  },
  curvedNotch: {
    width: 60,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    alignSelf: 'center',
    marginTop: 12,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: SPACING.xl + 4,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.safeAreaBottom + 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 30,
    fontWeight: TYPOGRAPHY.weights.black,
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 38,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: TYPOGRAPHY.fontFamily,
    lineHeight: 26,
    marginTop: 10,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  skipText: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: TYPOGRAPHY.fontFamily,
    paddingVertical: SPACING.sm,
  },
  paginationDotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 14,
    backgroundColor: COLORS.white,
    borderRadius: 3,
  },
});
