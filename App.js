import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

export default function App() {
  const [pokemon, setPokemon] = useState('');
  const [dadosPokemon, setDadosPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarPokemon() {
    if (!pokemon.trim()) {
      Alert.alert('Erro', 'Digite o nome de um Pokémon.');
      return;
    }

    setDadosPokemon(null);
    setLoading(true);

    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`
      );

      if (!resposta.ok) {
        Alert.alert('Pokémon não encontrado');
        return;
      }

      const dados = await resposta.json();

      setDadosPokemon({
        nome: dados.name,
        altura: (dados.height / 10).toFixed(1), 
        peso: (dados.weight / 10).toFixed(1), 
        tipos: dados.types.map(tipo => tipo.type.name).join(', '),
        imagem: dados.sprites.front_default,
      });
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível conectar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar pokémons</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do Pokémon"
        value={pokemon}
        onChangeText={setPokemon}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarPokemon}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#000000"
          style={{ marginTop: 24 }}
        />
      )}

      {dadosPokemon && (
        <View style={styles.resultado}>
          <Image
            source={{ uri: dadosPokemon.imagem }}
            style={styles.imagem}
          />

          <Text style={styles.item}>
            Nome: {dadosPokemon.nome}
          </Text>

          <Text style={styles.item}>
            Altura: {dadosPokemon.altura}
          </Text>

          <Text style={styles.item}>
            Peso: {dadosPokemon.peso}
          </Text>

          <Text style={styles.item}>
            Tipo: {dadosPokemon.tipos}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c0bcbc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#c01515',
  },

  input: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#4e2525',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },

  botao: {
    marginTop: 16,
    backgroundColor: '#c01515',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },

  botaoTexto: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resultado: {
    marginTop: 32,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    elevation: 4,
  },

  imagem: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },

  item: {
    fontSize: 18,
    marginBottom: 8,
  },
});