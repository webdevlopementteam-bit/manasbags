const p = (file, w, h, category, name) => ({
  src: `/bags/${file}.png`,
  w,
  h,
  category,
  name,
  alt: `${name}, ${category.toLowerCase()} by Manas Bags`,
});

export const bags = {
  laptop1: p("laptop-1", 352, 326, "Laptop Bag", "Felt & Tan Executive"),
  laptop2: p("laptop-2", 372, 326, "Laptop Bag", "Caramel Leatherette"),
  travel1: p("travel-1", 431, 339, "Travel Bag", "Houndstooth Navy Duffel"),
  travel2: p("travel-2", 436, 350, "Travel Bag", "Sky Blue Weekender"),
  travel3: p("travel-3", 508, 333, "Travel Bag", "Croc-Texture Brown Duffel"),
  travel4: p("travel-4", 454, 339, "Travel Bag", "Navy & Beige Classic"),
  backpack1: p("backpack-1", 337, 491, "Backpack", "Navy Gold-Trim Daypack"),
  backpack2: p("backpack-2", 336, 484, "Backpack", "Royal Blue Geo Backpack"),
  gym1: p("gym-1", 453, 199, "Gym Bag", "Black Shoe-Pocket Duffel"),
  gym2: p("gym-2", 465, 249, "Gym Bag", "Royal Blue Sports Duffel"),
  gym3: p("gym-3", 406, 229, "Gym Bag", "Charcoal Neon-Zip Duffel"),
};

export const gifts = [
  p("gift-1", 490, 436, "Drinkware Set", "Hand-Painted Copper Set"),
  p("gift-2", 508, 385, "Executive Set", "Navy Diary, Pen & Flask"),
  p("gift-3", 431, 317, "Executive Set", "Tan Diary, Pen & Bottle"),
  p("gift-4", 267, 337, "Diaries", "Executive Diary"),
];

/* Laptop bags are smaller cut-outs, so they get a size boost on the hero turntable only. */
export const turntable = [
  { ...bags.laptop1, boost: 1.1 },
  bags.travel4,
  bags.backpack2,
  bags.gym2,
  { ...bags.laptop2, boost: 1.1 },
  bags.travel3,
  bags.backpack1,
  bags.travel2,
];
