// Name: Hermla Weldemkel

var readlineSync = require('readline-sync');

var input = readlineSync.question("Enter a string: ");

var frequencies = {};
var firstRepeat = null;
var foundRepeat = false;

var cleanString = input.toLowerCase();

for (var i = 0; i < cleanString.length; i++) {
    var char = cleanString[i];

    if (char >= 'a' && char <= 'z') {
        
        // Fixed: Added (frequencies[char] || 0) to prevent NaN errors when a letter first appears.
        frequencies[char] = (frequencies[char] || 0) + 1;

        // Fixed: Used a foundRepeat flag to ensure we only capture the very first letter that repeats.
        if (frequencies[char] === 2 && !foundRepeat) {
            firstRepeat = char;
            foundRepeat = true;
        }
    }
}

console.log("Letter frequencies:");
// Fixed: Used a for-in loop to correctly display the frequency table from the object.
for (var letter in frequencies) {
    console.log(letter + ": " + frequencies[letter]);
}

console.log("First repeated letter: " + firstRepeat);