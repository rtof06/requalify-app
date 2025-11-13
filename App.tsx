import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import PerfilScreen from './screens/PerfilScreen';
import CursosScreen from './screens/CursosScreen';
import VagasScreen from './screens/VagasScreen';
import BlogScreen from './screens/BlogScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Perfil" component={PerfilScreen} />
        <Tab.Screen name="Cursos" component={CursosScreen} />
        <Tab.Screen name="Vagas" component={VagasScreen} />
        <Tab.Screen name="Blog" component={BlogScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
