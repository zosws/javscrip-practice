let output = document.getElementById("output");

let ID = prompt("Are you wearing your school ID? (yes/no)").toLowerCase();
if (ID === "yes") {
    alert("Welcome to the event!");
} else {
    alert("Please show your ID");
}

let student = prompt("Are you a student? (yes/no)").toLowerCase();
let senior = prompt("Are you a senior citizen? (yes/no)").toLowerCase();
if (student === "yes" || senior === "yes") {
    alert("You get a discounted fare.");
} else {
    alert("You will pay the regular fare.");
}

let score = Number(prompt("Enter your quiz score (0-100):"));
if (score < 0 || score > 100) {
    alert("Invalid Score");
} else if (score >= 90) {
    alert("Excellent");
} else if (score >= 75) {
    alert("Good Job")
} else if (score >= 60) {
    alert("You passed.");
} else {
    alert("Please study more");
}

let choice = prompt("Choose a promo: A, B, or C").toUpperCase();
switch(choice) {
    case "A":
        alert("1GB for a day");
        break;
    case "B":
        alert("5GB for 7 days");
        break;
    case "C":
        alert('10GB for 30 days');
        break;
    default:
        alert("Invalid Choice");
}

let name = prompt("Enter your full name:").toLowerCase();
let vowels = 0;
for (let i = 0; i < name.length; i++) {
    if ("aeiou".includes(name[i])) {
        vowels++;
    }
}
alert("Your name contains " + vowels + " vowels.");

let username = prompt("Enter a username:");
let hasSpace = false;
for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
        hasSpace = true;
        break;
    }
}
if (hasSpace) {
    alert("Username must not contain spaces.");
} else if (username.length < 6) {
    alert("Username must be at least 6 characters.");
} else {
    alert("Valid username.");
}

let attempts = 0;
let password;
while (attempts < 3) {
    password = prompt("Enter password:");
    if (password === "Grade9JS") {
        alert("Login successful.");
        break;
    } else {
        attempts++;
    }
}
if (attempts === 3) {
    alert("Account locked.");
}