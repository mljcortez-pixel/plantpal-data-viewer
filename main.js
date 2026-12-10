import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 5, every: 7 },
  { name: "Snake Plant", daysSinceWater: 12, every: 14 },
  { name: "Pothos", daysSinceWater: 4, every: 5 }
];

console.log("Plant Watering Schedule:");

plants.forEach((plant) => {
  const remainingDays = daysLeft(plant);

  console.log(
    `${plant.name}: ${remainingDays} day(s) until watering`
  );
});

const samplePlant = {
  name: "Aloe Vera",
  daysSinceWater: 4,
  every: 10
};

console.log(
  `${samplePlant.name} has ${daysLeft(samplePlant)} days left until watering.`
);
