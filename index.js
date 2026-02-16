// ======================================================
// MODULE 1 CAPSTONE PROJECT – JAVASCRIPT SOLUTIONS
// ======================================================



// ======================================================
// SECTION 1: CODE BUG FIXING
// ======================================================

// 1. BMI Calculator
function calculateBMI(weight, height) {
    if (weight <= 0 || height <= 0) return "Invalid input";

    const bmi = weight / (height * height);

    if (bmi < 18.5) return "Underweight";
    else if (bmi >= 18.5 && bmi < 24.9) return "Normal weight";
    else if (bmi >= 25 && bmi < 29.9) return "Overweight";
    else return "Obese";
}


// 2. Temperature Converter
function convertTemperature(temperature, unit) {
    if (unit === "C") {
        const fahrenheit = (temperature * 9/5) + 32;
        return fahrenheit.toFixed(2) + " F";
    } 
    else if (unit === "F") {
        const celsius = (temperature - 32) * 5/9;
        return celsius.toFixed(2) + " C";
    } 
    else {
        return "Invalid unit. Use 'C' for Celsius or 'F' for Fahrenheit";
    }
}


// 3. Tip Calculator
function calculateTip(billAmount, tipPercentage) {
    billAmount = Number(billAmount);
    const totalAmount = billAmount + (billAmount * tipPercentage);
    return Number(totalAmount.toFixed(2));
}


// 4. Palindrome Checker
function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}


// 5. Vowel Count
function countVowels(str) {
    const vowels = ['a','e','i','o','u'];
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i].toLowerCase())) {
            count++;
        }
    }

    return count;
}



// ======================================================
// SECTION 2: IMPROVISED PERSPECTIVE
// ======================================================

// 1. Longest Word (for...of)
function findLongestWord(sentence) {
    let max = 0;
    for (const word of sentence.split(" ")) {
        if (word.length > max) max = word.length;
    }
    return max;
}


// 2. Title Case (map)
function titleCase(sentence) {
    return sentence
        .toLowerCase()
        .split(" ")
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}


// 3. Count Occurrences (No Loop)
function countOccurrences(str, char) {
    return str.split(char).length - 1;
}


// 4. Shopping Cart Total (reduce)
function calculateTotal(cart) {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}


// 5. FizzBuzz (switch)
function fizzBuzz(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        switch (true) {
            case (i % 3 === 0 && i % 4 === 0):
                result.push("FizzBuzz");
                break;
            case (i % 3 === 0):
                result.push("Fizz");
                break;
            case (i % 4 === 0):
                result.push("Buzz");
                break;
            default:
                result.push(i.toString());
        }
    }

    return result;
}



// ======================================================
// SECTION 3: LOGIC BUILDING
// ======================================================

// 1. Prime Numbers
function findPrimes(n) {
    const primes = [];

    for (let i = 2; i <= n; i++) {
        let isPrime = true;

        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) primes.push(i);
    }

    return primes;
}


// 2. Reverse String
function reverseString(str) {
    return str.split("").reverse().join("");
}


// 3. Sign of Product
function signOfProduct(nums) {
    let negativeCount = 0;

    for (let num of nums) {
        if (num === 0) return 0;
        if (num < 0) negativeCount++;
    }

    return negativeCount % 2 === 0 ? 1 : -1;
}


// 4. Check Sign
function checkSign(a, b, c) {
    let result = "";
    result += a > 0 ? "+" : "-";
    result += b > 0 ? "+" : "-";
    result += c > 0 ? "+" : "-";
    return result;
}


// 5. URL Slug Generator
function generateSlug(title) {
    return title.toLowerCase().split(" ").join("-") + ".com";
}


// 6. Shortest Word Distance
function shortestDistance(wordsDict, word1, word2) {
    let index1 = -1;
    let index2 = -1;
    let min = Infinity;

    for (let i = 0; i < wordsDict.length; i++) {
        if (wordsDict[i] === word1) index1 = i;
        if (wordsDict[i] === word2) index2 = i;

        if (index1 !== -1 && index2 !== -1) {
            min = Math.min(min, Math.abs(index1 - index2));
        }
    }

    return min;
}


// 7. Flip Game
function findMove(s) {
    const result = [];

    for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === "+" && s[i+1] === "+") {
            result.push(
                s.substring(0, i) + "--" + s.substring(i+2)
            );
        }
    }

    return result;
}


// 8. Swap Consecutive Characters
function swapConsecutiveCharacters(str) {
    let result = "";

    for (let i = 0; i < str.length; i += 2) {
        if (i + 1 < str.length) {
            result += str[i+1] + str[i];
        } else {
            result += str[i];
        }
    }

    return result;
}


// 9. Array Intersection
function arrayIntersection(arr1, arr2) {
    const set2 = new Set(arr2);
    return [...new Set(arr1.filter(num => set2.has(num)))];
}


// 10. Insert 7
function insert7(str) {
    let count = 0;
    let result = "";

    for (let char of str) {
        if (char !== " ") count++;
        result += char;

        if (count === 6) {
            result += "7";
            count = 0;
        }
    }

    return result;
}
