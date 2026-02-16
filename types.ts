
export enum PostcardStatus {
  TRAVELING = 'Traveling',
  DELIVERED = 'Delivered',
  REGISTERED = 'Registered'
}

export interface User {
  id: string;
  username: string;
  country: string;
  bio: string;
  interests: string[];
  postcardsSent: number;
  postcardsReceived: number;
  distanceTravelled: number;
}

export interface Postcard {
  id: string;
  senderId: string;
  receiverId: string;
  senderName: string;
  receiverName: string;
  senderCountry: string;
  receiverCountry: string;
  status: PostcardStatus;
  sentDate: string;
  imageUrl?: string;
  message?: string;
  distance: number;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}
