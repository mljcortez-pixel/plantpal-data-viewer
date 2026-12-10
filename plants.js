const initialPlants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Fern", daysSinceWater: 3, every: 3 }
];

const [firstPlant] = initialPlants;
console.log("First plant:", firstPlant.name);

const plants = [
  ...initialPlants,
  { name: "Pothos", daysSinceWater: 5, every: 5 }
];

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("All plant names:", names);
console.log("Thirsty plants:", thirsty);
console.log("Total days since water:", total);