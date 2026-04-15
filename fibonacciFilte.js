// Name: Hermla Weldemkel

var readlineSync = require('readline-sync');

var n = parseInt(readlineSync.question("Prompt the user for the number of Fibonacci numbers to generate: "));

if (n <= 0) {
    console.log("Please enter a number greater than 0.");
} else {
    var sequence = [];

    for (var i = 0; i < n; i++) {
        if (i === 0) {
            sequence.push(0);
        } else if (i === 1) {
            sequence.push(1);
        } else {
            // Fixed: Corrected the formula to add the previous two numbers [i-1] and [i-2].
            var nextNum = sequence[i - 1] + sequence[i - 2];
            sequence.push(nextNum);
        }
    }

    console.log("Full sequence: [" + sequence.join(', ') + "]");

    var oddNumbers = [];
    for (var j = 0; j < sequence.length; j++) {
        // Fixed: Used the modulo operator (%) to correctly filter only the odd numbers.
        if (sequence[j] % 2 !== 0) {
            oddNumbers.push(sequence[j]);
        }
    }

    console.log("Odd Fibonacci numbers: [" + oddNumbers.join(', ') + "]");
}