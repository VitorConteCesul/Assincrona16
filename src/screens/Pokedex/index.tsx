import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Container } from './styles';
import { PokemonDetail, PokemonListItem } from '../../../types';
import { getJSON } from '../../../services/api';
import PokemonCard from '../../../components/PokemonCard';


export default function Pokedex() {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await getJSON<{ results: PokemonListItem[] }>('https://pokeapi.co/api/v2/pokemon?limit=50');
      setPokemons(data.results);
    } catch (err) {
      console.warn(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);
  return (
    <Container>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={async () => {
              try {
                const detail = await getJSON<PokemonDetail>(item.url);
                alert(`${detail.name} — id: ${detail.id}`);
              } catch (err) {
                console.warn(err);
              }
            }}>
              <PokemonCard name={item.name} url={item.url} />
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
    )}
    </Container>
  );
}
 

