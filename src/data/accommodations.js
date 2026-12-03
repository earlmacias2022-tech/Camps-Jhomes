// Accommodation details are kept here so the cards can be updated without
// changing the layout component.

export const accommodationGroups = [
  {
    id: 'tent-camping',
    title: 'Tent Camping',
    description: 'Enjoy the outdoors and spend a quiet night surrounded by nature.',
    items: [
      {
        id: 'own-tent',
        name: 'Bring Your Own Tent',
        description: 'Set up your own tent and enjoy the campsite experience.',
        price: 300,
        priceUnit: 'base rate',
        extraCharge: '+ ₱50 per person',
        image: null,
      },
    ],
  },
  {
    id: 'private-stays',
    title: 'Private Accommodation',
    description: 'A more private and comfortable place to rest during your stay.',
    items: [
      {
        id: 'cabin',
        name: 'Cabin',
        description: 'A cozy private stay for small groups and families.',
        price: 1800,
        priceUnit: 'per night',
        capacity: '4–6 guests',
        image: null,
      },
      {
        id: 'house',
        name: 'House',
        description: 'A private space suited for a small group.',
        price: 800,
        priceUnit: 'per night',
        capacity: '2–3 guests',
        image: null,
      },
    ],
  },
  {
    id: 'family-packages',
    title: 'Family Packages',
    description: 'Room for a bigger group to spend time together.',
    items: [
      {
        id: 'family-package-12',
        name: 'Family Package',
        description: 'A group package for up to 12 guests.',
        price: 3500,
        priceUnit: 'per night',
        capacity: '12 guests',
        extraCharge: '+ ₱200 per additional guest',
        image: null,
      },
      {
        id: 'family-package-20',
        name: 'Family Package',
        description: 'A group package for up to 20 guests.',
        price: 4500,
        priceUnit: 'per night',
        capacity: '20 guests',
        extraCharge: '+ ₱200 per additional guest',
        image: null,
      },
    ],
  },
];
