// AI-assisted practice. All amounts are made-up whole units.
let raised = 400
const input = "300" // A form gives us text, even when we type digits.

// Predict both totals before running this file.
console.log("Adding the text gives", raised + input)

const donation = Number(input)
raised = raised + donation
console.log("Adding the number gives", raised)

// Try "600" and then "300abc". What does Number() return each time?
