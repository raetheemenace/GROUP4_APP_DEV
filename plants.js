const initialPlants = [
  { name: "Rose", daysSinceWater: 2, every: 3 },
  { name: "Sampaguita", daysSinceWater: 5, every: 14 },
  { name: "Santan", daysSinceWater: 6, every: 7 }
];

const { name, daysSinceWater } = initialPlants[0];
console.log("First plant:", name, "- Days since water:", daysSinceWater);

const plants = [...initialPlants, { name: "Makahiya", daysSinceWater: 4, every: 5 }];

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty:", thirsty);
console.log("Total days:", total);
