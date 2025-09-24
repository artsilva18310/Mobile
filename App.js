import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BotaoCriativo from './BotaoCriativo';

// Tela Inicial (index)
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela Inicial</Text>
      <BotaoCriativo title="Ir para Tela 1" onPress={() => navigation.navigate('Tela1')} />
      <BotaoCriativo title="Ir para Tela 2" onPress={() => navigation.navigate('Tela2')} />
    </View>
  );
}

// Tela 1
function Tela1({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Tela 1</Text>
      <BotaoCriativo title="Voltar" onPress={() => navigation.goBack()} />
      <Text style={styles.texto}>Observação: Bem-vindo à Tela 1</Text>
      <Text style={styles.texto}>Observação 2: CS o Melhor jogo</Text>
      <Text style={styles.texto}>Observação 3: Inter o Maior do Sul😎</Text>
      

    </ScrollView>
  );
}

// Tela 2
function Tela2({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Tela 2</Text>
      <BotaoCriativo title="Voltar" onPress={() => navigation.goBack()} />
      <Text style={styles.texto}>Observação 1: Bem-vindo à Tela 2</Text>
      <Text style={styles.texto}>Observação 2: Fortinite o melhor </Text>
      <Text style={styles.texto}>Observação 3: Gremio tem mundial</Text>
      
    </ScrollView>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="O começo de tudo" component={HomeScreen} />
        <Stack.Screen name="Tela1" component={Tela1} />
        <Stack.Screen name="Tela2" component={Tela2} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  texto: {
    fontSize: 16,
    marginVertical: 8,
    textAlign: 'center',
  },
});
