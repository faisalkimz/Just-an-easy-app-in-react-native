import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import OnboardingScreen from './src/screens/OnboardingScreen';
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import RestaurantScreen from './src/screens/RestaurantScreen';
import MealDetailScreen from './src/screens/MealDetailScreen';
import SolAiScreen from './src/screens/SolAiScreen';
import SolAiResultsScreen from './src/screens/SolAiResultsScreen';
import SupermarketDirectoryScreen from './src/screens/SupermarketDirectoryScreen';
import SupermarketShopScreen from './src/screens/SupermarketShopScreen';
import ProductCategoryScreen from './src/screens/ProductCategoryScreen';
import GroupInviteScreen from './src/screens/GroupInviteScreen';
import GroupCartScreen from './src/screens/GroupCartScreen';
import GroupSplitScreen from './src/screens/GroupSplitScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import OrderSuccessScreen from './src/screens/OrderSuccessScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import ProfileInfoScreen from './src/screens/ProfileInfoScreen';
import SavedAddressesScreen from './src/screens/SavedAddressesScreen';
import PaymentMethodsScreen from './src/screens/PaymentMethodsScreen';
import OrderHistoryScreen from './src/screens/OrderHistoryScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import HelpSupportScreen from './src/screens/HelpSupportScreen';
import JoinOrderScreen from './src/screens/JoinOrderScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import ChatScreen from './src/screens/ChatScreen';
import TabBar from './src/components/TabBar';
import { COLORS } from './src/styles/theme';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const SearchStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();

function SearchStackScreen() {
  return (
    <SearchStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <SearchStack.Screen name="Restaurants" component={RestaurantScreen} />
      <SearchStack.Screen name="SolAi" component={SolAiScreen} />
      <SearchStack.Screen name="SolAiResults" component={SolAiResultsScreen} />
      <SearchStack.Screen name="MealDetail" component={MealDetailScreen} />
    </SearchStack.Navigator>
  );
}

function CartStackScreen() {
  return (
    <CartStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <CartStack.Screen name="GroupCart" component={GroupCartScreen} />
      <CartStack.Screen name="GroupSplit" component={GroupSplitScreen} />
    </CartStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, freezeOnBlur: true }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchStackScreen} />
      <Tab.Screen name="Group" component={GroupInviteScreen} />
      <Tab.Screen name="Cart" component={CartStackScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <NavigationContainer>
        <StatusBar style="light" />
        <RootStack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: { backgroundColor: COLORS.background },
          }}
        >
          <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
          <RootStack.Screen name="Auth" component={AuthScreen} />
          <RootStack.Screen name="MainTabs" component={MainTabs} />
          <RootStack.Screen name="SupermarketDirectory" component={SupermarketDirectoryScreen} />
          <RootStack.Screen name="SupermarketShop" component={SupermarketShopScreen} />
          <RootStack.Screen name="ProductCategory" component={ProductCategoryScreen} />
          <RootStack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
          <RootStack.Screen name="Notifications" component={NotificationScreen} />
          <RootStack.Screen name="ProfileInfo" component={ProfileInfoScreen} />
          <RootStack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
          <RootStack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
          <RootStack.Screen name="OrderHistory" component={OrderHistoryScreen} />
          <RootStack.Screen name="Favorites" component={FavoritesScreen} />
          <RootStack.Screen name="Settings" component={SettingsScreen} />
          <RootStack.Screen name="HelpSupport" component={HelpSupportScreen} />
          <RootStack.Screen name="JoinOrder" component={JoinOrderScreen} />
          <RootStack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <RootStack.Screen name="Chat" component={ChatScreen} />
        </RootStack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
