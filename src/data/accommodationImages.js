import campPhoto1 from '../assets/images/903610443_122194638938771527_7852971238890958690_n.jpg';
import campPhoto2 from '../assets/images/906875391_122195481320771527_3201868907713223376_n.jpg';
import campPhoto3 from '../assets/images/907801973_122194949720771527_9001520062329838021_n.jpg';
import campPhoto4 from '../assets/images/910908496_122195632112771527_1831073695606338755_n.jpg';
import campPhoto5 from '../assets/images/914357100_122195932910771527_7778948333167321123_n.jpg';

export const accommodationImages = [
  { key: 'camp-photo-1', label: 'Camp photo 1', src: campPhoto1 },
  { key: 'camp-photo-2', label: 'Camp photo 2', src: campPhoto2 },
  { key: 'camp-photo-3', label: 'Camp photo 3', src: campPhoto3 },
  { key: 'camp-photo-4', label: 'Camp photo 4', src: campPhoto4 },
  { key: 'camp-photo-5', label: 'Camp photo 5', src: campPhoto5 },
];

export function getAccommodationImage(imageKey) {
  return accommodationImages.find((image) => image.key === imageKey)?.src;
}
