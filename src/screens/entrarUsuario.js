import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import Texto from '../components/texto';
import Imagem from '../components/imagem';
import { useNavigation } from '@react-navigation/native';

export default function EntrarUsuario() {
    const navigation = useNavigation();
    
    const openScreen = (screenName) => {
        navigation.navigate(screenName);
    };

  // Estados para os campos do formulário
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState(''); 

  // Função para verificar o usuário
  const entrarUsuario = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      const url = "http://localhost:3000/usuarios/login";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, senha })
      });

      if (response.ok) {
        const usuario = await response.json();
        Alert.alert('Sucesso', `Bem-vindo, ${usuario.nome}!`);
        // Redireciona para página inicial
        openScreen('PaginaInicial');
      } else {
        const errorData = await response.json();
        Alert.alert('Erro', errorData.error || 'Usuário não encontrado');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro de conexão');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
        <Imagem style={styles.backButton} action={() => openScreen('SegundaPagina')} source={require('../../assets/botao-voltar.png')}></Imagem>
        
      
      {/* Campo Email */}
      <Text style={styles.texto}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      {/* Campo Senha */}
      <Text style={styles.texto}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true} // Oculta a senha
      />
      
      {/* Botão para cadastrar */}
      <Texto style={styles.button} text='Entrar' action={() => entrarUsuario()} />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  backButton: {
    width: 28,
    height: 28,
    position: 'fixed',
    top: 20,
    left: 20
  },
  container: {
    flex: 1,
    paddingTop: 80,
    backgroundColor: '#000',
    padding: 20,
  },
  texto: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#3a3a3a',
    marginBottom: 25,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: '#fff',
  },
  buttonSpacing: {
    marginTop: 10,
  },
  button: {
    display: 'flex',
    padding: 20,
    backgroundColor: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
