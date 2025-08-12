import React, {useState} from 'react'
import { Alert, Button, TextInput, View ,Text,StyleSheet} from 'react-native';

export const Pantalla2 = () => {
    const[num1,setnum1]=useState('');
    const[num2,setnum2]=useState('');
    const[resultado,setResultado]=useState('');
const dividir = () =>{
    const a= parseFloat(num1);
    const b= parseFloat(num2);
    if (a === 0 && b === 0){
        setResultado('Indeterminacion')
    }
    if (b === 0){
        setResultado('no ha division por cero')
    }
    else{
        const division=a/b;
        const c=division.toString();
        setResultado(c)
    }
}
  return (
    <View style={styles.container}>
        <Text style={styles.label}>
            Numero 1:
        </Text>
        <TextInput 
        style={styles.input}
        keyboardType="numeric"
        value={num1}
        onChangeText={setnum1}
        />
        <Text style={styles.label}>
            Numero 2:
        </Text>
        <TextInput 
        style={styles.input}
        keyboardType="numeric"
        value={num2}
        onChangeText={setnum2}
        />
        <Button title="Dividir" onPress={dividir}/>
        <Text style={styles.label}>
            Resultado:
        </Text>
        <View style={styles.resultadoBox}>
            <Text style={styles.resultadoText}>
                {resultado}
            </Text>
        </View>
    </View>
  )
};
const styles= StyleSheet.create({
container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems:'center'
  },
  label: {
    fontSize: 18,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFF',
    marginBottom: 15,
    fontSize: 16,
    width:250,
    textAlign:'center'
  },
  resultadoBox: {
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFF',
    marginTop: 10,
    minHeight: 50,
    justifyContent: 'center',
    width:250,
  },
  resultadoText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

})
