export interface Mission {
  id: string;
  title: string;
  client: string;
  status: 'pending' | 'in-progress' | 'completed';
  pickup: {
    address: string;
    time: string;
  };
  delivery: {
    address: string;
    time: string;
  };
  distance: string;
  price: string;
  type: string;
}

export const missions: Mission[] = [
  {
    id: '1',
    title: 'Transport de marchandises',
    client: 'Tech Solutions SA',
    status: 'pending',
    pickup: {
      address: '15 Rue de la République, Lyon',
      time: '09:30, 7 Sept 2025',
    },
    delivery: {
      address: '27 Avenue des Champs-Élysées, Paris',
      time: '15:00, 7 Sept 2025',
    },
    distance: '465 km',
    price: '380€',
    type: 'Livraison Express'
  },
  {
    id: '2',
    title: 'Livraison de composants',
    client: 'Électronique Pro',
    status: 'in-progress',
    pickup: {
      address: '8 Rue Garibaldi, Marseille',
      time: '10:00, 7 Sept 2025',
    },
    delivery: {
      address: '22 Boulevard Victor Hugo, Nice',
      time: '13:30, 7 Sept 2025',
    },
    distance: '198 km',
    price: '220€',
    type: 'Colis Fragile'
  },
  {
    id: '3',
    title: 'Transport urgent',
    client: 'DataCenter Plus',
    status: 'completed',
    pickup: {
      address: '5 Place Bellecour, Lyon',
      time: '08:15, 6 Sept 2025',
    },
    delivery: {
      address: '14 Rue de la Paix, Saint-Étienne',
      time: '10:45, 6 Sept 2025',
    },
    distance: '62 km',
    price: '120€',
    type: 'Express Prioritaire'
  },
  {
    id: '4',
    title: 'Équipement informatique',
    client: 'Tech Innovations',
    status: 'pending',
    pickup: {
      address: '10 Rue du Commerce, Bordeaux',
      time: '11:30, 8 Sept 2025',
    },
    delivery: {
      address: '3 Avenue Jean Jaurès, Toulouse',
      time: '16:00, 8 Sept 2025',
    },
    distance: '244 km',
    price: '290€',
    type: 'Matériel Sensible'
  },
  {
    id: '5',
    title: 'Serveurs et équipements',
    client: 'Cloud Services',
    status: 'pending',
    pickup: {
      address: '18 Rue de la Liberté, Dijon',
      time: '09:00, 9 Sept 2025',
    },
    delivery: {
      address: '7 Place Stanislas, Nancy',
      time: '14:30, 9 Sept 2025',
    },
    distance: '230 km',
    price: '270€',
    type: 'Transport Sécurisé'
  }
];

export const userProfile = {
  name: "Thomas Dubois",
  role: "Chauffeur Senior",
  avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
  rating: 4.8,
  totalMissions: 127,
  vehicleType: "Camion 19T",
  licensePlate: "AB-123-CD",
  phoneNumber: "06 12 34 56 78",
  email: "thomas.dubois@email.com",
  availabilityStatus: "Disponible",
  lastConnection: "Aujourd'hui à 08:45"
};

export const missionStats = {
  pending: 3,
  inProgress: 1,
  completed: 24,
  totalEarnings: "5 280€",
  distanceTraveled: "6 820 km",
  averageRating: 4.8
};
