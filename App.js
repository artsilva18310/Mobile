import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BotaoCriativo({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.botao}
      activeOpacity={0.7} // Efeito de transparência ao clicar
      onPress={onPress}
    >
      <Text style={styles.texto}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, // sombra no Android
  },
  texto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

