// Name: Hermla Weldemkel

var readlineSync = require('readline-sync');

// Fixed: I put in parseInt so the start and end points were treated as numbers for the loop to work.
var start = parseInt(readlineSync.question("Enter start number: "));
var end = parseInt(readlineSync.question("Enter end number: "));

var count = 0;

for (var i = start; i <= end; i++) {
    // Fixed: I changed the math to (i % 2 === 0) to correctly check if a number is even.
    if (i % 2 === 0) {
        // Fixed: I corrected "=+ 1" to "+= 1" so the counter actually adds up instead of just staying at 1.
        count += 1;
    }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);