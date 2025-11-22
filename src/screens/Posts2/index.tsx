import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { Container } from './styles';
import PostCard from '../../../components/PostCard';
import { getJSON } from '../../../services/api';
import { Post } from '../../../types';

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await getJSON<Post[]>('https://jsonplaceholder.typicode.com/posts');
      setPosts(data);
    } catch (err) {
      console.warn('Erro ao buscar posts', err);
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
          data={posts}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <PostCard title={item.title} body={item.body} />}
        />
      )}
    </Container>
  );
}



