console.log("Node.js is working!");
console.log("Node version:", process.version);
console.log("Platform & Arch:", process.platform, process.arch);

const numbers = [10, 20, 30, 40];
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("Sum test:", total);