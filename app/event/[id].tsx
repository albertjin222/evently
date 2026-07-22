import { Link, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useEvent } from '../src/hooks/useEvents';
import { useFavorites } from '../src/hooks/useFavorites';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: event, isLoading } = useEvent(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (isLoading || !event) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#7c3aed" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.hero, { backgroundColor: event.imageColor }]}>
        <Text style={styles.heroText}>{event.category}</Text>
      </View>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.subtitle}>{event.subtitle}</Text>
      <Text style={styles.meta}>
        {new Date(event.date).toLocaleString()} · {event.venue}, {event.city}
      </Text>
      <Text style={styles.price}>Tickets from ${event.price}</Text>

      <Pressable style={styles.favoriteButton} onPress={() => toggleFavorite(event.id)}>
        <Text style={styles.favoriteText}>
          {isFavorite(event.id) ? 'Remove from favorites' : 'Add to favorites'}
        </Text>
      </Pressable>

      <Link href={{ pathname: '/checkout', params: { eventId: event.id } }} style={styles.checkoutLink}>
        Continue to checkout
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { borderRadius: 16, padding: 32, marginBottom: 16 },
  heroText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#0f172a' },
  subtitle: { color: '#64748b', marginTop: 6 },
  meta: { marginTop: 12, color: '#475569' },
  price: { marginTop: 16, fontSize: 20, fontWeight: '700', color: '#7c3aed' },
  favoriteButton: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#ede9fe',
    alignItems: 'center',
  },
  favoriteText: { color: '#5b21b6', fontWeight: '600' },
  checkoutLink: {
    marginTop: 16,
    textAlign: 'center',
    color: '#2563eb',
    fontWeight: '700',
    fontSize: 16,
  },
});
