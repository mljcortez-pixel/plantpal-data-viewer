const plants = [
  {
    name: "Snake Plant",
    moistureLevel: 28,
    moistureThreshold: 30,
    daysSinceWater: 8
  },
  {
    name: "Peace Lily",
    moistureLevel: 18,
    moistureThreshold: 40,
    daysSinceWater: 5
  },
  {
    name: "Golden Pothos",
    moistureLevel: 45,
    moistureThreshold: 35,
    daysSinceWater: 3
  },
  {
    name: "Rubber Plant",
    moistureLevel: 22,
    moistureThreshold: 30,
    daysSinceWater: 9
  },
  {
    name: "Spider Plant",
    moistureLevel: 15,
    moistureThreshold: 25,
    daysSinceWater: 7
  }
];

// Question 1: What are the names of all registered plants?
console.log("PlantPal Plant List:");
console.log(plants.map((plant) => plant.name));

// Question 2: Which plants need watering?
const plantsNeedingWater = plants.filter(
  (plant) => plant.moistureLevel <= plant.moistureThreshold
);

console.log("\nPlants That Need Watering:");
console.log(plantsNeedingWater.map((plant) => plant.name));

// Question 3: What is the average moisture level of all plants?
const totalMoisture = plants.reduce(
  (total, plant) => total + plant.moistureLevel,
  0
);

const averageMoisture = totalMoisture / plants.length;

console.log("\nAverage Plant Moisture Level:", averageMoisture.toFixed(2) + "%");

// PlantPal Plant Care Report
console.log("\nPlantPal Care Report:");
console.table(plants);