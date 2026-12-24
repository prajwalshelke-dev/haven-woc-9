// AI-assisted practice. Use whole units and hours on the same day.
const target = 1000
const raised = 700
const closingHour = 18
const currentHour = 18

// Extra donations should never make the amount still needed negative.
const remaining = Math.max(0, target - raised)

console.log("Still needed", remaining)
console.log("Target reached?", raised >= target)
console.log("Donations open?", currentHour < closingHour)

// Try 1000 raised at 17, then 1100 at 18. Which answers change?
