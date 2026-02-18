
// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
    return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


// Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array
function filterArray(arr, conditionFunction) {
    return arr.filter(conditionFunction);
}



// Function factorielle
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Funtion Nombre premier
function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

//Function Fibonacci 
function fibonacci(n) {
    let sequence = [];

    for (let i = 0; i < n; i++) {

        if (i === 0) {
            sequence.push(0);
        }
        else if (i === 1) {
            sequence.push(1);
        }
        else {
            sequence.push(sequence[i - 1] + sequence[i - 2]);
        }

    }

    return sequence;
}


// pour tester

console.log(reverseString("hello"));
console.log(countCharacters("hello"));
console.log(capitalizeWords("hello world"));

console.log(findMax([1, 5, 3, 9]));
console.log(findMin([1, 5, 3, 9]));
console.log(sumArray([1, 2, 3, 4]));

console.log(filterArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0));

console.log(factorial(5));
console.log(isPrime(7));
console.log(fibonacci(7));
