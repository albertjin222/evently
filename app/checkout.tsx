import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useEvent } from '../src/hooks/useEvents';

export default function CheckoutScreen() {
  const { eventId } = useLocalSearchParams<{ eventId?: string }>();
  const { data: event } = useEvent(eventId ?? 'evt-1');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Checkout</Text>
      {event ? (
        <>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.lineItem}>General admission · ${event.price}</Text>
          <Text style={styles.lineItem}>Service fee · $4.50</Text>
          <Text style={styles.total}>Total · ${event.price + 4.5}</Text>
        </>
      ) : null}

      <View style={styles.stripeBox}>
        <Text style={styles.stripeTitle}>Stripe PaymentSheet (placeholder)</Text>
        <Text style={styles.stripeBody}>
          Wire `@stripe/stripe-react-native` here using `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
        </Text>
      </View>

      <Pressable style={styles.payButton}>
        <Text style={styles.payText}>Pay securely</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  lineItem: { color: '#475569', marginBottom: 6 },
  total: { marginTop: 12, fontSize: 18, fontWeight: '700', color: '#7c3aed' },
  stripeBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
  },
  stripeTitle: { fontWeight: '700', marginBottom: 8 },
  stripeBody: { color: '#475569' },
  payButton: {
    marginTop: 24,
    backgroundColor: '#7c3aed',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  payText: { color: '#fff', fontWeight: '700' },
});
