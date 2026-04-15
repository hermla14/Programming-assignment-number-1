// Name: Hermla Weldemkel

var readlineSync = require("readline-sync");

var n = parseInt(readlineSync.question("Enter a positive number (<=1000): "));

function isPrime(num) {
    if (num < 2) return false;
    // Fixed: numbers less than 2 are not prime (invalid prime condition)

    for (var i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

var primes = [];

for (var i = 2; i <= n; i++) {
    if (isPrime(i)) {
        primes.push(i);
        // Fixed: add valid prime numbers to array
    }
}

console.log("Primes up to " + n + ": " + JSON.stringify(primes));

var largestGap = 0;
var gapStart = 0;
var gapEnd = 0;
var totalGap = 0;

for (var i = 1; i < primes.length; i++) {
    var gap = primes[i] - primes[i - 1];

    totalGap += gap;

    if (gap > largestGap) {
        largestGap = gap;
        gapStart = primes[i - 1];
        gapEnd = primes[i];
    }
}

var avgGap = 0;

if (primes.length > 1) {
    avgGap = (totalGap / (primes.length - 1)).toFixed(2);
}

console.log("The largest gap is " + largestGap + ", between " + gapStart + " and " + gapEnd);
console.log("The average gap is " + avgGap);