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
  },
  {
    name: "Aloe Vera",
    moistureLevel: 38,
    moistureThreshold: 20,
    daysSinceWater: 11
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

// map, filter, and reduce
const names = updatedPlants.map((p) => p.name);

const thirsty = updatedPlants.filter(
  (p) => p.daysSinceWater >= p.every - 1
);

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

// GitHub version: preserve the other plant dataset
const githubPlants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Fern", daysSinceWater: 3, every: 3 },
  { name: "Pothos", daysSinceWater: 5, every: 5 }
];

const [firstPlant] = githubPlants;

console.log("\nGitHub Plant Dataset:");
console.log("First plant:", firstPlant.name);
console.log("All plant names:", githubPlants.map((p) => p.name));
console.log(
  "Thirsty plants:",
  githubPlants.filter((p) => p.daysSinceWater >= p.every - 1)
);
console.log(
  "Total days since water:",
  githubPlants.reduce((sum, p) => sum + p.daysSinceWater, 0)
);
