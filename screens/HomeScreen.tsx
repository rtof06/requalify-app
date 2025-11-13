import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles';

const HomeScreen = ({ navigation }: any) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Função para alternar entre tema claro e escuro
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <View style={styles(isDarkMode).container}>
      <Text style={styles(isDarkMode).text}>Bem-vindo ao Requalify!</Text>

      <Text style={styles(isDarkMode).text}>Resumo do Usuário: Nome, Cargo</Text>

      <TouchableOpacity
        style={styles(isDarkMode).button}
        onPress={() => navigation.navigate('Perfil')}>
        <Text style={styles(isDarkMode).buttonText}>Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles(isDarkMode).button}
        onPress={() => navigation.navigate('Cursos')}>
        <Text style={styles(isDarkMode).buttonText}>Cursos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles(isDarkMode).button}
        onPress={() => navigation.navigate('Vagas')}>
        <Text style={styles(isDarkMode).buttonText}>Vagas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles(isDarkMode).button}
        onPress={() => navigation.navigate('Blog')}>
        <Text style={styles(isDarkMode).buttonText}>Blog de Notícias</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles(isDarkMode).button} onPress={toggleTheme}>
        <Text style={styles(isDarkMode).buttonText}>Alternar Tema</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
