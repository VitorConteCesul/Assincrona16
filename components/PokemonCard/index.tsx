import React from 'react';
import { CardContainer, PokemonName, PokemonUrl } from './styles';

interface Props {
  name: string;
  url: string;
}

export default function PokemonCard({ name, url }: Props) {
  return (
    <CardContainer>
      <PokemonName>{name}</PokemonName>
      <PokemonUrl numberOfLines={1}>{url}</PokemonUrl>
    </CardContainer>
  );
}

