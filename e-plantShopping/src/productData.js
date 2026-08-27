// Product catalog for Paradise Nursery, grouped into 3 categories with 6 plants each.
import lavender from './assets/plants/lavender.svg';
import jasmine from './assets/plants/jasmine.svg';
import rosemary from './assets/plants/rosemary.svg';
import mint from './assets/plants/mint.svg';
import basil from './assets/plants/basil.svg';
import eucalyptus from './assets/plants/eucalyptus.svg';

import snakePlant from './assets/plants/snake-plant.svg';
import peaceLily from './assets/plants/peace-lily.svg';
import spiderPlant from './assets/plants/spider-plant.svg';
import aloeVera from './assets/plants/aloe-vera.svg';
import bostonFern from './assets/plants/boston-fern.svg';
import arecaPalm from './assets/plants/areca-palm.svg';

import pothos from './assets/plants/pothos.svg';
import zzPlant from './assets/plants/zz-plant.svg';
import succulent from './assets/plants/succulent-echeveria.svg';
import cactus from './assets/plants/cactus-barrel.svg';
import jadePlant from './assets/plants/jade-plant.svg';
import bambooPalm from './assets/plants/bamboo-palm.svg';

export const productCategories = [
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', image: lavender, cost: 1200 },
      { name: 'Jasmine', image: jasmine, cost: 1450 },
      { name: 'Rosemary', image: rosemary, cost: 950 },
      { name: 'Mint', image: mint, cost: 650 },
      { name: 'Basil', image: basil, cost: 700 },
      { name: 'Eucalyptus', image: eucalyptus, cost: 1600 },
    ],
  },
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: snakePlant, cost: 1800 },
      { name: 'Peace Lily', image: peaceLily, cost: 1550 },
      { name: 'Spider Plant', image: spiderPlant, cost: 1100 },
      { name: 'Aloe Vera', image: aloeVera, cost: 900 },
      { name: 'Boston Fern', image: bostonFern, cost: 1300 },
      { name: 'Areca Palm', image: arecaPalm, cost: 2400 },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'Pothos', image: pothos, cost: 850 },
      { name: 'ZZ Plant', image: zzPlant, cost: 1950 },
      { name: 'Echeveria Succulent', image: succulent, cost: 550 },
      { name: 'Barrel Cactus', image: cactus, cost: 700 },
      { name: 'Jade Plant', image: jadePlant, cost: 1000 },
      { name: 'Bamboo Palm', image: bambooPalm, cost: 2100 },
    ],
  },
];
