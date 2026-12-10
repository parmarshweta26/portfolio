import bougainvilleaBookmark from '../assets/images/made-with-hands/bougainvillea-bookmark.jpg';
import ixoraPetalBookmark from '../assets/images/made-with-hands/ixora-petal-bookmark.jpg';
import rainbowStringArt from '../assets/images/made-with-hands/rainbow-string-art.jpg';
import royalEnfieldSketch from '../assets/images/made-with-hands/royal-enfield-sketch.jpg';
import stagStringArt from '../assets/images/made-with-hands/stag-string-art.jpg';
import teLightningStringArt from '../assets/images/made-with-hands/te-lightning-string-art.jpg';

export interface HandCraftItem {
  id: string;
  image: string;
  alt: string;
  naturalWidth: number;
  naturalHeight: number;
}

export const madeWithHandsIntro =
  '"Before screens, there were threads, knots, paint and paper. These are the things I make when design has no brief."';

export const handCraftItems: HandCraftItem[] = [
  {
    id: 'rainbow-string-art',
    image: rainbowStringArt,
    alt: 'Handmade rainbow and clouds string art crafted with colorful thread on wood',
    naturalWidth: 556,
    naturalHeight: 366,
  },
  {
    id: 'bougainvillea-bookmark',
    image: bougainvilleaBookmark,
    alt: 'Handmade transparent bookmark pressed with pink bougainvillea bracts',
    naturalWidth: 576,
    naturalHeight: 1024,
  },
  {
    id: 'te-lightning-string-art',
    image: teLightningStringArt,
    alt: 'Custom TE monogram string art with vibrant orange lightning bolt motif',
    naturalWidth: 740,
    naturalHeight: 660,
  },
  {
    id: 'stag-string-art',
    image: stagStringArt,
    alt: 'Geometric white stag portrait string art on deep teal textured board',
    naturalWidth: 712,
    naturalHeight: 1024,
  },
  {
    id: 'ixora-petal-bookmark',
    image: ixoraPetalBookmark,
    alt: 'Handmade transparent bookmark pressed with red four-petal flowers',
    naturalWidth: 576,
    naturalHeight: 1024,
  },
  {
    id: 'royal-enfield-sketch',
    image: royalEnfieldSketch,
    alt: 'Detailed pencil sketch of a Royal Enfield motorcycle front headlight and tank',
    naturalWidth: 1024,
    naturalHeight: 919,
  },
];
