// Registration Form Validation 

// This function checks if the email follows a proper format as required
function validateEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); // Checks for text before @, a domain after @, a period, and an extension with no spaces.
}

// This function checks if the phone number follows one of the two required formats
function validatePhone(phone) {
	return /^\d{3}-\d{3}-\d{4}$|^\(\d{3}\) \d{3}-\d{4}$/.test(phone); // There are two checks in there Accepts 123-456-7890 or (123) 456-7890.
}

// This function displays each error message from the errors array
function showErrors(errors, errorBox) {
    errorBox.innerHTML = "";

    for (let i = 0; i < errors.length; i++) {
        errorBox.innerHTML += "<p>" + errors[i] + "</p>";
    }

    if (errors.length > 0) {
        errorBox.classList.add("error");
    } else {
        errorBox.classList.remove("error");
    }
}

// Displays the success message in green
function showSuccess(message) {
    const successBox = document.getElementById("formSuccess");
    successBox.textContent = message;
    successBox.classList.add("success");
}

const form = document.getElementById("membershipForm"); // finds registration form using ID

// Check if the form exists on the current page
if (form) {
    form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Clears any previous success message
    const successBox = document.getElementById("formSuccess");
    successBox.textContent = "";
    successBox.classList.remove("success");

    // This array collects every error message
    let errors = [];

// .value gets what the user entered and .trim() removes any extra spaces at the beginning and end
        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const age = document.getElementById("age").value;
        const membership = document.getElementById("membership").value;
        const goals = document.getElementById("goals").value.trim();
        const startDate = document.getElementById("startDate").value;
        const terms = document.getElementById("terms").checked;
        const workoutTime = document.querySelector('input[name="workoutTime"]:checked'); 

        // The switch selects the monthly price based on the membership
        let price = "";

        switch (membership) { // checks which membership was selected and assigns its monthly price
            case "Basic":
                price = "$25";
                break;
            case "Premium":
                price = "$45";
                break;
            case "Student":
                price = "$20";
                break;
            case "Family":
                price = "$70";
                break;
        }

        // Check that the required fields are filled in
        if (name === "") {
            errors.push("Please enter your full name.");
        }

        if (email === "") {
            errors.push("Please enter your email.");
        } else if (!validateEmail(email)) {
            errors.push("Please enter a valid email address.");
        }

// Check that the phone number follows one of the two required formats
	if (phone === "") {
    		errors.push("Please enter your phone number.");
} 	else if (!validatePhone(phone)) {
    		errors.push("Please enter a valid phone number (123-456-7890).");
}
        if (age === "") {
            errors.push("Please enter your age.");
        }

        if (membership === "") {
            errors.push("Please select a membership plan.");
        }

        if (goals === "") {
            errors.push("Please enter your fitness goals.");
        }

        if (!workoutTime) {
            errors.push("Please select your preferred workout time.");
        }

        if (startDate === "") {
            errors.push("Please select a membership start date.");
        }

        if (!terms) {
            errors.push("You must agree to the terms.");
        }

        // Check that the age is between 16 and 99
        if (age !== "" && (age < 16 || age > 99)) { // if no age was entered, or if age is less than 16 or greater than 99
            errors.push("Age must be between 16 and 99.");
        }

        // Finds the area where error messages will appear
        const errorBox = document.getElementById("formErrors");
        errorBox.innerHTML = ""; // clears previous error messages before it displays new ones

        showErrors(errors, errorBox); // calling the function to display all errors 

        // If there are errors it stops there. And doesnt show success message
        if (errors.length > 0) {
            return;
        }
          // if there are no errors, it will display the success message and memberhsip price from the switch
        showSuccess("Thank you for joining Apex Fitness! Your registration was successful. Your monthly price is " + price);

    });
}

// Goal Tracker 

// Find the Update Progress button 
const updateButton = document.getElementById("updateProgress");

// Check if the button exists on the current page
if (updateButton) {
	updateButton.addEventListener("click", updateGoalProgress);
}

// This function calculates and displays the users progress 
function updateGoalProgress() { 

	const goalType = document.getElementById("goalType");
	const target = document.getElementById("targetGoal").value;
	const current = document.getElementById("currentProgress").value;

// Check that the user entered all the information
if (goalType.value === "" || target === "" || current === "") {
        	document.getElementById("motivation").textContent =
            		"Please complete all fields.";
        return;
    }

// Convert the input into ints 
	const targetNumber = parseInt(target);
	const currentNumber = parseInt(current);
	if (targetNumber <= 0 || currentNumber < 0) {
    document.getElementById("motivation").textContent =
        "Please enter valid numbers.";
    return;
}

// Calculate the progress percentage 
let percentage = Math.round((currentNumber / targetNumber) * 100); 

// Keep the progress bar from going above 100%
if (percentage > 100) {
        percentage = 100;
    }

// Update the progress bar width 
document.getElementById("progressFill").style.width =
        percentage + "%";

// Display the percentage and current progress 
const goalName = goalType.options[goalType.selectedIndex].textContent;

    document.getElementById("progressText").textContent =
	percentage + "% complete · " + currentNumber + " of " +
        targetNumber + " " + goalName.toLowerCase(); // so it looks natural and not upper case like the select option

// This array stores motivational messages
	const messages = [
        "Great start! Keep working toward your goal.",
        "You're making progress. Keep it up!",
        "You're getting closer. Don't give up!",
        "Goal reached! Great job!"
    ];

    // Displays a message of the array based on how much has been completed, displays it right under
if (percentage >= 100) {
    document.getElementById("motivation").textContent = messages[3];
} else if (percentage >= 60) {
    document.getElementById("motivation").textContent = messages[2];
} else if (percentage >= 30) {
    document.getElementById("motivation").textContent = messages[1];
} else {
    document.getElementById("motivation").textContent = messages[0];
}
}
