//Part 1
// Starting String
let csvStr = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant, 26";

//  Variables
let currentCell = "";
let currentRow = [];
let allRows = [];

// Loop through string, for loop to have access to the index
for (let i = 0; i < csvStr.length; i++) {
    let char = csvStr[i];

    if (char == ",") { // If char hits comma mark end of cell and push current cell to current row
        currentRow.push(currentCell);
        currentCell = "";
    } else if (char == "\n") { // If char hits \n mark end of row and push last cell
        currentRow.push(currentCell);
        allRows.push(currentRow);
        currentRow = [];
        currentCell = "";
    } else { // Normal char build in current cell
        currentCell += char;
    }
    // If last char in string print final cells
    if (i == csvStr.length - 1) {
        currentRow.push(currentCell);
        allRows.push(currentRow);
    }
}

for (let i = 0; i < allRows.length; i++) {
    let row = allRows[i]
    // console.log(...row)
}
// // Part 2---------------------------------------------------------


const columnCounts = [] // New array to count columns

allRows.forEach((element) => { // Loop through each row in allRows
    // console.log(element.length)
    columnCounts.push(element.length); // Push length of current row into columnCounts
});
const nestedArrays = allRows

console.log(...columnCounts)
console.log(nestedArrays)


// // Part 3-------------------------------------------------------

//Extract the first row from allRows as header
const header = allRows[0]
const arrayOfObjects = [] // Create empty array to hold objects

for (let i = 1; i < allRows.length; i++) { // Loop through allRows skipping the header
    let row = allRows[i];
    let obj = {};
    for (let j = 0; j < header.length; j++) { // Loop through header columns
        obj[header[j].toLowerCase()] = row[j]; // Make headers lowercase and assign values from row depending on cell
    }
    arrayOfObjects.push(obj) // Append objects to arrayOf Objects
}

console.log(arrayOfObjects);

// Part 4 -----------------------------------------------------------------------

arrayOfObjects.pop()
console.log(arrayOfObjects)
// console.log(header)

const newObjArray = ["48", "Barry", "Runner", "25"] // New Array for new objects

let newObj = {}
for (let i = 0; i < header.length; i++) { // Loop through header array,
    // Assign values from newObjArray to newObj and lowercase keys
    newObj[header[i].toLowerCase()] = newObjArray[i]
}

// Append newObj into arrayOfObjects at index 0 without deleting indices
arrayOfObjects.splice(0, 0, newObj)
console.log(arrayOfObjects)

const finalObjArray = ["7", "Bilbo", "None", "111"] // New Array for Bilbo Baggins

let finalObj = {}
for (let i = 0; i < header.length; i++) { // Loop through header array
    // Assign values from newObjArray to newObj and lowercase keys
    finalObj[header[i].toLowerCase()] = finalObjArray[i]
}
arrayOfObjects.push(finalObj)
console.log(arrayOfObjects)

totalAge = 0; // Create Variable for total age of group
for (let i = 0; i < arrayOfObjects.length; i++) { // Loop through array to find find age values
    // console.log(arrayOfObjects[i].age)
    totalAge += Number(arrayOfObjects[i].age) // Add up the values to get totalAge and convert strings to number/integer
    // console.log(totalAge)
}

avgAge = totalAge / arrayOfObjects.length // Calculate average age
console.log(`The average age of the people in our CSV is ${avgAge}`)

// Part 5 -------------------------------------------------------------------------------------
