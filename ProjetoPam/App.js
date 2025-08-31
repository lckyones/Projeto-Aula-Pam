import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Pressable } from 'react-native';
 
export default function App() {
  const [cep, setCep] = useState('');
  const [resultado, setResultado] = useState([]);
 
 
const buscarCep = (xcep) => {
  let url = `https://viacep.com.br/ws/${xcep}/json/`;
  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.erro) {
        alert('CEP não encontrado.');
      } else {
        console.log(data);
        setResultado(data);
      }
    }).catch(error => {
      console.error(error);
      alert('Erro ao buscar CEP.');
    });
}

  return (
  <View style={styles.container}>
   <View style={styles.box}>

<Text style={{
        fontSize: 30, marginBottom: 20, color: 'purple', fontWeight: 'bold',
      }} >PESQUISAR CEP:</Text>
 
      <TextInput
        style={{
          height: 50,
          borderColor: 'purple',
          borderWidth: 3,
          borderRadius: 60,
          width: '85%',
          marginBottom: 30,
          marginTop: 30,
          paddingHorizontal: 10,
        }}
        keyboardType='numeric'
        placeholder='Digite o CEP...'
        onChangeText={(texto) => { setCep(texto) }}
      />
     <Pressable
      style={{
          width: '30%',
          height: 38,
          borderRadius: 10,
          borderWidth: 2,
          borderColor: 'purple',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#b685e7ff'
        }}
        onPress={() => { buscarCep(cep) }}
      >
        <Text style= {{
          color: 'white',
          fontWeight: 'bold',
        }}>PESQUISAR</Text>
      </Pressable>
 
      {
       resultado && Object.keys(resultado).length > 0 ? (
    <View style={styles.caixinha}>
    <Text style={styles.resultadoText}>CEP: {resultado.cep}</Text>
    <Text style={styles.resultadoText}>Logradouro: {resultado.logradouro}</Text>
    <Text style={styles.resultadoText}>Bairro: {resultado.bairro}</Text>
    <Text style={styles.resultadoText}>Cidade: {resultado.localidade}</Text>
    <Text style={styles.resultadoText}>Estado: {resultado.uf}</Text>
  </View>
        ) : null
      }

<StatusBar style="auto" />
 
    </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eabfffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    box: {
    backgroundColor: '#e4aeffff',
    width: '45%',
    height: '70%',
    borderWidth: 4,
    borderColor: 'purple',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
    caixinha: {
    color: 'purple', 
    marginTop: 20,
    borderWidth: 2,       
    borderColor: 'purple', 
    borderRadius: 5,       
    padding: 10,  
    marginBottom: 5,
    backgroundColor: '#eabfffff'
  },
   resultadoText: {
    color: 'purple',   // cor do texto
    fontSize: 16,
    marginTop: 5,
    marginBottom: 5,
  },
});