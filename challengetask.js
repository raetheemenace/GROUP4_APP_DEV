const plants = [
  { name: "plant1", daysSinceWater: 2, every: 3 },     
  { name: "plant2", daysSinceWater: 5, every: 14 }, 
  { name: "plant3", daysSinceWater: 6, every: 7 },  
  { name: "plant4", daysSinceWater: 5, every: 5 } 
];

const sorted = [...plants].sort(
  (a, b) => (a.every - a.daysSinceWater) - (b.every - b.daysSinceWater)
);

const soonest = sorted.find((p) => true);

console.log("Sorted plants:", sorted);
console.log(`Needs water soonest: ${soonest.name} (${soonest.every - soonest.daysSinceWater} days left)`);