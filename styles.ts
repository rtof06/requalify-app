import { StyleSheet } from 'react-native';

const lightTheme = {
  background: '#fff',
  text: '#000',
  buttonBackground: '#8A2BE2', // roxo
  buttonText: '#fff',
};

const darkTheme = {
  background: '#121212', // fundo escuro
  text: '#fff',
  buttonBackground: '#8A2BE2', // roxo
  buttonText: '#fff',
};

const styles = (isDarkMode: boolean) => {
  const theme = isDarkMode ? darkTheme : lightTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      color: theme.text,
      fontSize: 18,
      marginBottom: 20,
    },
    button: {
      backgroundColor: theme.buttonBackground,
      padding: 10,
      borderRadius: 5,
      marginBottom: 10,
    },
    buttonText: {
      color: theme.buttonText,
      fontSize: 16,
    },
  });
};

export default styles;
