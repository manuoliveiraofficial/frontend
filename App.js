import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {
  // Estados para os campos do formulário
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState(''); // Adicionado campo nome, pois o backend requer

  // Função para cadastrar usuário
  const cadastrarUsuario = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      const url = "http://localhost:3000/usuarios"; // Alterado para localhost (funciona no Expo web)
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email, senha }) // Envia dados em JSON
      });

      if (response.ok) {
        Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
        // Limpa os campos após sucesso
        setNome('');
        setEmail('');
        setSenha('');
      } else {
        const errorData = await response.json();
        Alert.alert('Erro', errorData.error || 'Erro ao cadastrar');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro de conexão');
      console.error(error);
    }
  };

  // Função original para buscar usuários (mantida para referência)
  const pegarUsuarios = async () => {
    console.log("Iniciando a chamado..");
    const url = "http://localhost:3000/usuarios"; // Alterado para localhost

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
      });

      const data = await response.json();
      
      data.forEach(usuario => {
        console.log(usuario.nome);
        console.log(usuario.email);
        console.log('\n');
      });
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>
      
      {/* Campo Nome */}
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      
      {/* Campo Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      {/* Campo Senha */}
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true} // Oculta a senha
      />
      
      {/* Botão para cadastrar */}
      <Button title='Cadastrar Usuário' onPress={cadastrarUsuario} />
      
      {/* Botão original para buscar usuários */}
      <View style={styles.buttonSpacing}>
        <Button title='Buscar Usuários' onPress={pegarUsuarios} />
      </View>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  buttonSpacing: {
    marginTop: 10,
  },
});
