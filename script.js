
// ========================================
// STEP 2: LOGICAL AND (&&)
// ========================================

console.log("===== LOGICAL AND (&&) =====");

let age = 20;
let feePaid = true;

// Both conditions must be true
let examAllowed = age >= 18 && feePaid;

console.log("Age:", age);
console.log("Fee Paid:", feePaid);
console.log("Exam Allowed:", examAllowed);


// ========================================
// STEP 3: LOGICAL OR (||)
// ========================================

console.log("===== LOGICAL OR (||) =====");

let emailCorrect = false;
let phoneCorrect = true;

// At least one condition must be true
let loginAllowed = emailCorrect || phoneCorrect;

console.log("Email Correct:", emailCorrect);
console.log("Phone Correct:", phoneCorrect);
console.log("Login Allowed:", loginAllowed);


// ========================================
// STEP 4: LOGICAL NOT (!)
// ========================================

console.log("===== LOGICAL NOT (!) =====");

let isBlocked = false;

// NOT reverses the boolean value
let accessAllowed = !isBlocked;

console.log("Is Blocked:", isBlocked);
console.log("Access Allowed:", accessAllowed);


// ========================================
// STEP 5: COMBINE LOGICAL OPERATORS
// ========================================

console.log("===== COMBINED LOGICAL OPERATORS =====");

let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

// User must be logged in AND
// must be premium OR have a coupon

let specialDiscount = isLoggedIn && (isPremium || hasCoupon);

console.log("Logged In:", isLoggedIn);
console.log("Premium Member:", isPremium);
console.log("Has Coupon:", hasCoupon);
console.log("Special Discount:", specialDiscount);


// ========================================
// STEP 6: PRACTICE TASK
// ========================================

console.log("===== PRACTICE TASK =====");

// Change these values and observe the results

let studentAge = 17;
let studentFeePaid = true;

let studentResult = studentAge >= 18 && studentFeePaid;

console.log("Student Age:", studentAge);
console.log("Student Fee Paid:", studentFeePaid);
console.log("Student Can Enter Exam:", studentResult);

// Result is false because age is below 18,
// even though the fee has been paid.
