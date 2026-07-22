import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useEvents } from '../src/hooks/useEvents';
import { useFavorites } from '../src/hooks/useFavorites';

export default function FavoritesScreen() {
  const { data } = useEvents();
  const { favoriteIds } = useFavorites();
  const favorites = (data ?? []).filter((event) => favoriteIds.includes(event.id));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your favorites</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No saved events yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.venue} · ${item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#cbd5e1',
  },
  title: { fontWeight: '600', fontSize: 16 },
  meta: { color: '#64748b', marginTop: 4 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 40 },
});
