const plants = [
  {
    name: "Monstera",
    daysSinceWater: 5,
    every: 7
  },
  {
    name: "Snake Plant",
    daysSinceWater: 12,
    every: 14
  },
  {
    name: "Pothos",
    daysSinceWater: 4,
    every: 5
  }
];

// Destructuring: get the first plant's information
const { name, daysSinceWater, every } = plants[0];

console.log("First Plant:");
console.log(`Name: ${name}`);
console.log(`Days Since Watering: ${daysSinceWater}`);
console.log(`Water Every: ${every} days`);

// Spread operator: add a fourth plant
const updatedPlants = [
  ...plants,
  {
    name: "Peace Lily",
    daysSinceWater: 6,
    every: 7
  }
];

// map: get the names of all plants
const names = updatedPlants.map((p) => p.name);

// filter: find plants that need watering soon
const thirsty = updatedPlants.filter(
  (p) => p.daysSinceWater >= p.every - 1
);

// reduce: calculate the total days since watering
const total = updatedPlants.reduce(
  (sum, p) => sum + p.daysSinceWater,
  0
);

console.log("\nPlant Names:");
console.log(names);

console.log("\nPlants That Need Watering Soon:");
console.log(thirsty);

console.log("\nTotal Days Since Watering:");
console.log(total);
