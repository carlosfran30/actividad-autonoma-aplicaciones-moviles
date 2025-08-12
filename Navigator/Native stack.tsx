import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Pantalla2 } from '../Screens/Pantalla2'
import { Pantalla1 } from '../Screens/Pantalla1'
import { useNavigation } from '@react-navigation/native';
import { View,Text,Button } from 'react-native';

const Stack = createNativeStackNavigator();

export const Nativestack = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Bienvenida" component={Pantalla1} options={{headerShown: false}}/>
        <Stack.Screen name="Operacion" component={Pantalla2} options={{title:"Regresar a pagina de Bienvendida"}}/>
    </Stack.Navigator>    
  );
}

