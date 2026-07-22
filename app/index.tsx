import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { EventCard } from '../src/components/EventCard';
import { useEvents } from '../src/hooks/useEvents';
import { useFavorites } from '../src/hooks/useFavorites';

export default function DiscoverScreen() {
  const { data, isLoading, error } = useEvents();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text>Failed to load events.</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={data ?? []}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={<Text style={styles.heading}>Discover events near you</Text>}
      renderItem={({ item }) => (
        <EventCard
          event={item}
          isFavorite={isFavorite(item.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, backgroundColor: '#f8fafc' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#0f172a' },
});
