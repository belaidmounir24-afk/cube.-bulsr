import { VocabularyItem } from './types';

export const VOCABULARY_DB: {
  fruits_en_bons: VocabularyItem[];
  fruits_en_intrus: VocabularyItem[];
  verbes_en_bons: VocabularyItem[];
  verbes_en_intrus: VocabularyItem[];
  animals_en_bons: VocabularyItem[];
  animals_en_intrus: VocabularyItem[];
  transport_en_bons: VocabularyItem[];
  transport_en_intrus: VocabularyItem[];
  weather_en_bons: VocabularyItem[];
  weather_en_intrus: VocabularyItem[];
  colors_en_bons: VocabularyItem[];
  colors_en_intrus: VocabularyItem[];
  family_en_bons: VocabularyItem[];
  family_en_intrus: VocabularyItem[];
  clothes_en_bons: VocabularyItem[];
  clothes_en_intrus: VocabularyItem[];
} = {
  // 1. Food
  fruits_en_bons: [
    { word: 'APPLE', img: 'apple' },
    { word: 'BREAD', img: 'bread' },
    { word: 'MILK', img: 'milk' },
    { word: 'CHEESE', img: 'cheese' },
    { word: 'BANANA', img: 'banana' },
    { word: 'CAKE', img: 'cake' },
    { word: 'WATER', img: 'water' },
    { word: 'EGG', img: 'egg' },
    { word: 'PIZZA', img: 'pizza' },
    { word: 'RICE', img: 'rice' },
  ],
  fruits_en_intrus: [
    { word: 'CAR', img: 'car' },
    { word: 'CHAIR', img: 'chair' },
    { word: 'BLUE', img: 'blue' },
    { word: 'SHOES', img: 'shoes' },
    { word: 'DOOR', img: 'door' },
    { word: 'WINDOW', img: 'window' },
    { word: 'PHONE', img: 'phone' },
    { word: 'CLOUD', img: 'cloud' },
    { word: 'TRAIN', img: 'train' },
    { word: 'KEY', img: 'key' },
  ],

  // 2. Verbs
  verbes_en_bons: [
    { word: 'RUN', img: 'run' },
    { word: 'JUMP', img: 'jump' },
    { word: 'WALK', img: 'walk' },
    { word: 'SIT', img: 'sit' },
    { word: 'READ', img: 'read' },
    { word: 'SLEEP', img: 'sleep' },
    { word: 'WRITE', img: 'write' },
    { word: 'SPEAK', img: 'speak' },
    { word: 'DRINK', img: 'drink' },
    { word: 'SING', img: 'sing' },
  ],
  verbes_en_intrus: [
    { word: 'TABLE', img: 'table' },
    { word: 'GREEN', img: 'green' },
    { word: 'HOUSE', img: 'house' },
    { word: 'DOG', img: 'dog' },
    { word: 'SNOW', img: 'snow' },
    { word: 'SHIRT', img: 'shirt' },
    { word: 'MOON', img: 'moon' },
    { word: 'BOOK', img: 'book' },
    { word: 'PAPER', img: 'paper' },
    { word: 'PEN', img: 'pen' },
  ],

  // 3. Animals
  animals_en_bons: [
    { word: 'CAT', img: 'cat' },
    { word: 'DOG', img: 'dog' },
    { word: 'BIRD', img: 'bird' },
    { word: 'FISH', img: 'fish' },
    { word: 'LION', img: 'lion' },
    { word: 'HORSE', img: 'horse' },
    { word: 'TIGER', img: 'tiger' },
    { word: 'WOLF', img: 'wolf' },
    { word: 'EAGLE', img: 'eagle' },
    { word: 'BEAR', img: 'bear' },
  ],
  animals_en_intrus: [
    { word: 'TREE', img: 'tree' },
    { word: 'LAMP', img: 'lamp' },
    { word: 'RED', img: 'red' },
    { word: 'PLANE', img: 'plane' },
    { word: 'GLASS', img: 'glass' },
    { word: 'WATCH', img: 'watch' },
    { word: 'ROAD', img: 'road' },
    { word: 'RAIN', img: 'rain' },
    { word: 'BAG', img: 'bag' },
    { word: 'WALL', img: 'wall' },
  ],

  // 4. Transport
  transport_en_bons: [
    { word: 'CAR', img: 'car' },
    { word: 'BUS', img: 'bus' },
    { word: 'TRAIN', img: 'train' },
    { word: 'BIKE', img: 'bike' },
    { word: 'PLANE', img: 'plane' },
    { word: 'BOAT', img: 'boat' },
    { word: 'TAXI', img: 'taxi' },
    { word: 'TRUCK', img: 'truck' },
    { word: 'SHIP', img: 'ship' },
    { word: 'METRO', img: 'metro' },
  ],
  transport_en_intrus: [
    { word: 'APPLE', img: 'apple' },
    { word: 'CAT', img: 'cat' },
    { word: 'CLOUD', img: 'cloud' },
    { word: 'YELLOW', img: 'yellow' },
    { word: 'HAT', img: 'hat' },
    { word: 'CHAIR', img: 'chair' },
    { word: 'SLEEP', img: 'sleep' },
    { word: 'BOOK', img: 'book' },
    { word: 'PIZZA', img: 'pizza' },
    { word: 'TREE', img: 'tree' },
  ],

  // 5. Weather
  weather_en_bons: [
    { word: 'SUNNY', img: 'sunny' },
    { word: 'RAIN', img: 'rain' },
    { word: 'SNOW', img: 'snow' },
    { word: 'CLOUD', img: 'cloud' },
    { word: 'WIND', img: 'wind' },
    { word: 'STORM', img: 'storm' },
    { word: 'FOG', img: 'fog' },
    { word: 'ICE', img: 'ice' },
    { word: 'RAINBOW', img: 'rainbow' },
    { word: 'THUNDER', img: 'thunder' },
  ],
  weather_en_intrus: [
    { word: 'BREAD', img: 'bread' },
    { word: 'BUS', img: 'bus' },
    { word: 'SHOES', img: 'shoes' },
    { word: 'LION', img: 'lion' },
    { word: 'TABLE', img: 'table' },
    { word: 'ORANGE', img: 'orange' },
    { word: 'PEN', img: 'pen' },
    { word: 'DOOR', img: 'door' },
    { word: 'BIKE', img: 'bike' },
    { word: 'CHEESE', img: 'cheese' },
  ],

  // 6. Colors
  colors_en_bons: [
    { word: 'RED', img: 'red' },
    { word: 'BLUE', img: 'blue' },
    { word: 'GREEN', img: 'green' },
    { word: 'YELLOW', img: 'yellow' },
    { word: 'ORANGE', img: 'orange' },
    { word: 'PURPLE', img: 'purple' },
    { word: 'PINK', img: 'pink' },
    { word: 'BLACK', img: 'black' },
    { word: 'WHITE', img: 'white' },
    { word: 'BROWN', img: 'brown' },
  ],
  colors_en_intrus: [
    { word: 'MILK', img: 'milk' },
    { word: 'RUN', img: 'run' },
    { word: 'BIRD', img: 'bird' },
    { word: 'TRAIN', img: 'train' },
    { word: 'WIND', img: 'wind' },
    { word: 'SHIRT', img: 'shirt' },
    { word: 'LAMP', img: 'lamp' },
    { word: 'CAR', img: 'car' },
    { word: 'KEY', img: 'key' },
    { word: 'BEAR', img: 'bear' },
  ],

  // 7. Family
  family_en_bons: [
    { word: 'MOM', img: 'mom' },
    { word: 'DAD', img: 'dad' },
    { word: 'SISTER', img: 'sister' },
    { word: 'BROTHER', img: 'brother' },
    { word: 'BABY', img: 'baby' },
    { word: 'GRANDMA', img: 'grandma' },
    { word: 'GRANDPA', img: 'grandpa' },
    { word: 'AUNT', img: 'aunt' },
    { word: 'UNCLE', img: 'uncle' },
    { word: 'COUSIN', img: 'cousin' },
  ],
  family_en_intrus: [
    { word: 'CAKE', img: 'cake' },
    { word: 'FISH', img: 'fish' },
    { word: 'BOAT', img: 'boat' },
    { word: 'STORM', img: 'storm' },
    { word: 'PURPLE', img: 'purple' },
    { word: 'COAT', img: 'coat' },
    { word: 'WATCH', img: 'watch' },
    { word: 'PHONE', img: 'phone' },
    { word: 'RICE', img: 'rice' },
    { word: 'WINDOW', img: 'window' },
  ],

  // 8. Clothes
  clothes_en_bons: [
    { word: 'SHIRT', img: 'shirt' },
    { word: 'PANTS', img: 'pants' },
    { word: 'SHOES', img: 'shoes' },
    { word: 'HAT', img: 'hat' },
    { word: 'COAT', img: 'coat' },
    { word: 'DRESS', img: 'dress' },
    { word: 'SOCKS', img: 'socks' },
    { word: 'JACKET', img: 'jacket' },
    { word: 'SKIRT', img: 'skirt' },
    { word: 'SCARF', img: 'scarf' },
  ],
  clothes_en_intrus: [
    { word: 'EGG', img: 'egg' },
    { word: 'JUMP', img: 'jump' },
    { word: 'TIGER', img: 'tiger' },
    { word: 'TAXI', img: 'taxi' },
    { word: 'RAINBOW', img: 'rainbow' },
    { word: 'YELLOW', img: 'yellow' },
    { word: 'BABY', img: 'baby' },
    { word: 'WATER', img: 'water' },
    { word: 'CLOUD', img: 'cloud' },
    { word: 'KEY', img: 'key' },
  ],
};
