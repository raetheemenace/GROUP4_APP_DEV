import { daysLeft } from "./careUtils.js";

const fern = { name: "Fern", daysSinceWater: 2, every: 3 };
console.log(`${fern.name} has ${daysLeft(fern)} day(s) left.`);