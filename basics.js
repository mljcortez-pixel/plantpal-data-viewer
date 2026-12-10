const appName = "PlantTracker";
let counter = 1;

const greet = (user) => `Welcome to ${appName}, ${user}! Visit #${counter++}`;

console.log(greet("Alex"));
console.log(greet("Sam"));