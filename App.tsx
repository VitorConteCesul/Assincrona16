import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Posts from './src/screens/Posts2';
import Pokedex from './src/screens/Pokedex';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen name="Posts" component={Posts} />
          <Tab.Screen name="Pokedex" component={Pokedex} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
