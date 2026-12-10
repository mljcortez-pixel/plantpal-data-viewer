import { daysLeft } from "./careUtils.js";

const samplePlant = { name: "Aloe Vera", daysSinceWater: 4, every: 10 };
console.log(`${samplePlant.name} has ${daysLeft(samplePlant)} days left until watering.`);