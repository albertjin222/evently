export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  venue: string;
  city: string;
  date: string;
  price: number;
  category: string;
  imageColor: string;
}

export const mockEvents: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Neon Nights Festival',
    subtitle: 'Electronic · All ages',
    venue: 'Harbor Pavilion',
    city: 'San Francisco',
    date: '2026-08-14T20:00:00Z',
    price: 79,
    category: 'Music',
    imageColor: '#7c3aed',
  },
  {
    id: 'evt-2',
    title: 'Product Design Summit',
    subtitle: 'Talks + workshops',
    venue: 'Union Hall',
    city: 'Austin',
    date: '2026-09-03T09:30:00Z',
    price: 149,
    category: 'Conference',
    imageColor: '#2563eb',
  },
  {
    id: 'evt-3',
    title: 'Farm-to-Table Supper Club',
    subtitle: 'Seasonal tasting menu',
    venue: 'Willow Street Kitchen',
    city: 'Portland',
    date: '2026-08-22T18:30:00Z',
    price: 95,
    category: 'Food',
    imageColor: '#16a34a',
  },
  {
    id: 'evt-4',
    title: 'Indie Film Premiere',
    subtitle: 'Q&A with director',
    venue: 'Roxie Theater',
    city: 'San Francisco',
    date: '2026-08-09T19:00:00Z',
    price: 24,
    category: 'Film',
    imageColor: '#dc2626',
  },
];

export async function fetchEvents(): Promise<EventItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return mockEvents;
}

export async function fetchEventById(id: string): Promise<EventItem | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockEvents.find((event) => event.id === id);
}
