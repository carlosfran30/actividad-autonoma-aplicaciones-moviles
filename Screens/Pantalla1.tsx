import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Text, View, Button, StyleSheet,Image } from 'react-native';

export const Pantalla1 = () => {
    const navigation=useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <Image 
        source={require('./ecuacion.jpeg')} 
        style={{ width: 200, height: 300, marginBottom: 20 }}resizeMode="contain" 
      />
      <Button
        title="Acceder"
        onPress={() => navigation.navigate('Operacion')}
        color="#007BFF"
        
      />
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff', 
    alignItems: 'center', 
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontFamily:'Roboto',
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#000000ff', 
  },
});
