// app/constants/chat-data.ts

export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  isOnline: boolean;
  lastMessage: string;
};

export type ChatMessage = {
  id: string;
  text: string;
  sentByMe: boolean;
};

export const DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Doc Calvin Placio",
    specialization: "Cardiologist",
    isOnline: true,
    lastMessage: "Ayan, mas mabuti para mabilis natin ma-finalize...",
  },
  {
    id: "2",
    name: "Doc Harrold Chaps",
    specialization: "Pediatrician",
    isOnline: true,
    lastMessage: "Sige, i-send mo na lang sa email ko yung draft.",
  },
  {
    id: "3",
    name: "Doc Oliver",
    specialization: "General Physician",
    isOnline: true,
    lastMessage: "Naka-leave ako bukas, sa Huwebes na natin ituloy.",
  },
  {
    id: "4",
    name: "Dr. Maria Santos",
    specialization: "Dermatologist",
    isOnline: true,
    lastMessage: "",
  },
  {
    id: "5",
    name: "Dr. Arnel Mendoza",
    specialization: "Neurologist",
    isOnline: true,
    lastMessage: "",
  },
];

export const CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  "1": [
    {
      id: "m1",
      text: "Hello Doc! Magtatanong lang po sana ako tungkol sa schedule niyo.",
      sentByMe: true,
    },
    {
      id: "m2",
      text: "Good day! Libre ako mamayang 2:00 PM onwards.",
      sentByMe: false,
    },
    {
      id: "m3",
      text: "Sige po Doc, copy po. Meeting tayo mamaya ah.",
      sentByMe: true,
    },
    {
      id: "m4",
      text: "See you later!",
      sentByMe: false,
    },
  ],
  "2": [
    {
      id: "m1",
      text: "Doc, pwede po ba makahingi ng final draft ng report?",
      sentByMe: true,
    },
    {
      id: "m2",
      text: "Sige, i-send mo na lang sa email ko yung draft.",
      sentByMe: false,
    },
    {
      id: "m3",
      text: "Sige po Doc, sasend ko na po.",
      sentByMe: true,
    },
  ],
  "3": [
    {
      id: "m1",
      text: "Doc, tuloy pa rin po ba tayo bukas?",
      sentByMe: true,
    },
    {
      id: "m2",
      text: "Naka-leave ako bukas, sa Huwebes na natin ituloy.",
      sentByMe: false,
    },
    {
      id: "m3",
      text: "Ay sige po Doc, salamat sa update.",
      sentByMe: true,
    },
  ],
};