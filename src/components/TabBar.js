import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const { width } = Dimensions.get('window');

const TAB_ICONS = {
  Home: { icon: 'home-outline', activeIcon: 'home' },
  Search: { icon: 'search-outline', activeIcon: 'search' },
  Group: { icon: 'people-outline', activeIcon: 'people' },
  Cart: { icon: 'cart-outline', activeIcon: 'cart' },
  Chat: { icon: 'chatbubble-ellipses-outline', activeIcon: 'chatbubble-ellipses' },
  Profile: { icon: 'person-outline', activeIcon: 'person' },
};

export default function TabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const isActive = state.index === index;
          const name = route.name;
          const icons = TAB_ICONS[name] || { icon: 'ellipse-outline', activeIcon: 'ellipse' };

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isActive && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.7}
              style={styles.tabItem}
            >
              <View style={[styles.iconWrapper, isActive && styles.activeIconWrapper]}>
                <Ionicons
                  name={isActive ? icons.activeIcon : icons.icon}
                  size={22}
                  color={isActive ? COLORS.white : COLORS.textMuted}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingBottom: Platform.OS === 'ios' ? 28 : 8,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  tabBar: {
    flexDirection: 'row',
    height: 64,
    backgroundColor: COLORS.white,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.7)',
    ...SHADOWS.md,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeIconWrapper: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
});
