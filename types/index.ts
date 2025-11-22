export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
  }
  
  export interface PokemonListItem {
    name: string;
    url: string;
  }
  
  export interface PokemonDetail {
    id: number;
    name: string;
    sprites: { front_default: string | null };
    types: { slot: number; type: { name: string } }[];
  }
  
  