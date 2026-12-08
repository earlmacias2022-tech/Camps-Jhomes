// Add image imports here when you want to use more Camp J Homes photos.
import campPhoto1 from '../assets/images/903610443_122194638938771527_7852971238890958690_n.jpg';
import campPhoto2 from '../assets/images/906875391_122195481320771527_3201868907713223376_n.jpg';
import campPhoto3 from '../assets/images/907801973_122194949720771527_9001520062329838021_n.jpg';
import campPhoto4 from '../assets/images/910908496_122195632112771527_1831073695606338755_n.jpg';
import campPhoto5 from '../assets/images/914357100_122195932910771527_7778948333167321123_n.jpg';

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
        image: campPhoto1,
        imagePosition: 'center 54%',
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
        image: campPhoto2,
        imagePosition: 'center 46%',
      },
      {
        id: 'house',
        name: 'House',
        description: 'A private space suited for a small group.',
        price: 800,
        priceUnit: 'per night',
        capacity: '2–3 guests',
        image: campPhoto3,
        imagePosition: 'center 58%',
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
        image: campPhoto4,
        imagePosition: 'center 50%',
      },
      {
        id: 'family-package-20',
        name: 'Family Package',
        description: 'A group package for up to 20 guests.',
        price: 4500,
        priceUnit: 'per night',
        capacity: '20 guests',
        extraCharge: '+ ₱200 per additional guest',
        image: campPhoto5,
        imagePosition: 'center 55%',
      },
    ],
  },
];
