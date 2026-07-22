import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Tabs screenOptions={{ headerShown: true }}>
        <Tabs.Screen name="index" options={{ title: 'Discover' }} />
        <Tabs.Screen name="favorites" options={{ title: 'Favorites' }} />
        <Tabs.Screen name="checkout" options={{ title: 'Checkout' }} />
        <Tabs.Screen
          name="event/[id]"
          options={{ href: null, headerShown: true, title: 'Event' }}
        />
      </Tabs>
      <StatusBar style="auto" />
    </QueryClientProvider>
  );
}
