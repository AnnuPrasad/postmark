
import React from 'react';
import { PostcardStatus, Postcard, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  username: 'SarahTravels',
  country: 'United Kingdom',
  bio: 'Lover of vintage tea sets, rainy days, and hand-written notes.',
  interests: ['History', 'Tea', 'Hiking', 'Architecture'],
  postcardsSent: 12,
  postcardsReceived: 8,
  distanceTravelled: 45200,
};

export const MOCK_GALLERY: Postcard[] = [
  {
    id: 'pc1',
    senderId: 'u2',
    receiverId: 'u1',
    senderName: 'Yuki',
    receiverName: 'Sarah',
    senderCountry: 'Japan',
    receiverCountry: 'USA',
    status: PostcardStatus.REGISTERED,
    sentDate: '2024-03-15',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    message: 'Greetings from Kyoto! The cherry blossoms are in full bloom.',
    distance: 9500,
  },
  {
    id: 'pc2',
    senderId: 'u3',
    receiverId: 'u1',
    senderName: 'Marco',
    receiverName: 'Sarah',
    senderCountry: 'UK',
    receiverCountry: 'Spain',
    status: PostcardStatus.REGISTERED,
    sentDate: '2024-02-10',
    imageUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800&auto=format&fit=crop',
    message: 'Ciao! Rome is as sunny as ever. Hope this finds you well.',
    distance: 1200,
  },
  {
    id: 'pc3',
    senderId: 'u1',
    receiverId: 'u4',
    senderName: 'Sarah',
    receiverName: 'Elena',
    senderCountry: 'France',
    receiverCountry: 'Australia',
    status: PostcardStatus.TRAVELING,
    sentDate: '2024-04-20',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
    message: 'Parisian architecture has always fascinated me!',
    distance: 16000,
  }
];

export const COLORS = {
  primary: '#4A5D4E', // Sage Green
  secondary: '#C96E58', // Postmark Red
  accent: '#D9D2C5', // Paper Accent
  bg: '#FFFFFF', // Pure white for minimalist look
  text: '#1A1A1A',
};
