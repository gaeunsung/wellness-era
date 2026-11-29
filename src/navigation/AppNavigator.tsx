import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack'; // ⭐ Stack Navigator 추가
import { NavigationContainer } from '@react-navigation/native';
import MoveOfTheWeekScreen from '../screens/MoveOfTheWeekScreen/MoveOfTheWeekScreen';
import SequenceBuilderScreen from '../screens/SequenceBuilderScreen/SequenceBuilderScreen';
import MindfulLogScreen from '../screens/MindfulLogScreen/MindfulLogScreen';
import Icon from '@expo/vector-icons/Ionicons';
import { COLORS } from '../theme/colors';

import HomeScreen from '../screens/HomeScreen/HomeScreen';
import { View, Text, StyleSheet } from 'react-native';

// Dummy screens
const ProfileScreen = () => <View style={styles.center}><Text>Profile Screen</Text></View>;


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 메인 탭 네비게이터 (기존 AppNavigator 내용)
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: COLORS.BurntPeach,
        tabBarInactiveTintColor: COLORS.Ganache,
        tabBarStyle: {
          backgroundColor: COLORS.Eggshell,
          borderTopWidth: 0,
          paddingBottom: 5,
          height: 60,
        },
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else if (route.name === 'SequenceBuilder') {
            iconName = 'list-outline';
          } else if (route.name === 'MindfulLog') {
            iconName = 'journal-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person-outline';
          } else {
            iconName = 'circle';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      {/* Classes Tab Removed */}
      <Tab.Screen name="SequenceBuilder" component={SequenceBuilderScreen} options={{ title: 'Builder' }} />
      <Tab.Screen name="MindfulLog" component={MindfulLogScreen} options={{ title: 'Log' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// 최상위 스택 네비게이터 (탭 + 상세 스크린)
const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        <Stack.Screen name="MoveOfTheWeek" component={MoveOfTheWeekScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.LavenderFog,
  },
});

export default AppNavigator;
