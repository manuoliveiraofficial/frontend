import { registerRootComponent } from 'expo';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import PaginaInicial from '../screens/paginaInicial';
import SegundaPagina from '../screens/segundaPagina';
import LoginPagina from '../screens/loginPagina';
import PrimeiraPagina from '../screens/primeiraPagina';
import CadastrarUsuario from '../screens/cadastrarUsuario';
import EntrarUsuario from '../screens/entrarUsuario';
import SeInscrever from '../screens/seInscrever';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="PaginaInicial"
      >
        <Stack.Screen name="Login" component={LoginPagina} />
        <Stack.Screen name="PaginaInicial" component={PaginaInicial} />
        <Stack.Screen name="PrimeiraPagina" component={PrimeiraPagina} />
        <Stack.Screen name="SegundaPagina" component={SegundaPagina} />
        <Stack.Screen name="Cadastro" component={CadastrarUsuario} />
        <Stack.Screen name="Entrar" component={EntrarUsuario} />
        <Stack.Screen name="Inscricao" component={SeInscrever} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

registerRootComponent(App);