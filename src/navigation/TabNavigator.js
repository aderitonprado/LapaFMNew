import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';

import PrincipalScreen from '../screens/PrincipalScreen';
import SobreScreen from '../screens/SobreScreen';
import ContatoScreen from '../screens/ContatoScreen';

const Tab = createBottomTabNavigator();

// Um indicador visual customizado simulando um led neon redondo para as abas
const NeonTabBarIcon = ({ focused, color }) => (
  <View style={[
    styles.iconDot, 
    { backgroundColor: color },
    focused && {
      shadowColor: color,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 1,
      shadowRadius: 10,
      elevation: 5
    }
  ]} />
);

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#00F0FF',
        tabBarInactiveTintColor: '#535770',
        tabBarStyle: {
          backgroundColor: '#0D0E12',
          borderTopWidth: 1,
          borderTopColor: 'rgba(0, 240, 255, 0.15)',
          height: 65,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen 
        name="Principal" 
        component={PrincipalScreen} 
        options={{
          tabBarLabel: 'Rádio',
          tabBarIcon: ({ focused, color }) => <NeonTabBarIcon focused={focused} color={color} />,
        }}
      />
      <Tab.Screen 
        name="Sobre" 
        component={SobreScreen} 
        options={{
          tabBarLabel: 'Sobre',
          tabBarIcon: ({ focused, color }) => <NeonTabBarIcon focused={focused} color={color} />,
        }}
      />
      <Tab.Screen 
        name="Contato" 
        component={ContatoScreen} 
        options={{
          tabBarLabel: 'Contato',
          tabBarIcon: ({ focused, color }) => <NeonTabBarIcon focused={focused} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});