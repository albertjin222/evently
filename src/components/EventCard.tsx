import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import type { EventItem } from '../data/mockEvents';

interface EventCardProps {
  event: EventItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function EventCard({ event, isFavorite, onToggleFavorite }: EventCardProps) {
  const date = new Date(event.date).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.card}>
      <View style={[styles.banner, { backgroundColor: event.imageColor }]}>
        <Text style={styles.bannerText}>{event.category}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.subtitle}>{event.subtitle}</Text>
        <Text style={styles.meta}>
          {date} · {event.venue}, {event.city}
        </Text>
        <View style={styles.row}>
          <Text style={styles.price}>From ${event.price}</Text>
          <View style={styles.actions}>
            <Pressable onPress={() => onToggleFavorite(event.id)}>
              <Text style={styles.favorite}>{isFavorite ? '★ Saved' : '☆ Save'}</Text>
            </Pressable>
            <Link href={`/event/${event.id}`} style={styles.link}>
              Details
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#cbd5e1',
  },
  banner: { padding: 16 },
  bannerText: { color: '#fff', fontWeight: '700' },
  content: { padding: 16 },
  title: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  subtitle: { color: '#64748b', marginTop: 4 },
  meta: { color: '#475569', marginTop: 8 },
  row: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: { fontWeight: '700', color: '#7c3aed' },
  actions: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  favorite: { color: '#2563eb', fontWeight: '600' },
  link: { color: '#0f172a', fontWeight: '600' },
});
