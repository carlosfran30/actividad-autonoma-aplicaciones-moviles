import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Pantalla1 } from './Screens/Pantalla1';
import { Pantalla2 } from './Screens/Pantalla2';
import { Nativestack } from './Navigator/Native stack';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    /*<Pantalla1/>*/
    /*<Pantalla2/>*/
    <NavigationContainer>
      <Nativestack/>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
