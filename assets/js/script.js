// Function to validate the contact form before submission
function validateForm() {
    // Get values from input fields
    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    // Check if name is empty
    if (name === '') {
        alert('Please enter your name');
        return false;
    }

    // Check if name contains only letters and spaces
    var nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        alert('Name cannot contain numbers or special characters');
        return false;
    }

  // Check if phone number is empty
if (phone === '') {
    alert('Please enter your phone number');
    return false;
}

// Check if phone number contains only digits and is exactly 11 digits long
var phoneRegex = /^[0-9]{11}$/;
if (!phoneRegex.test(phone)) {
    alert('Phone number must be exactly 11 digits');
    return false;
}

    // Check if email is empty
    if (email === '') {
        alert('Please enter your email');
        return false;
    }

    // Check if message is empty
    if (message === '') {
        alert('Please enter your message');
        return false;
    }

    // Check if message has more than 10 words
    // Count total alphabets in the message
var letterCount = message.replace(/[^A-Za-z]/g, '').length;

if (letterCount <= 10) {
    alert('Message must be more than 10 alphabets');
    return false;
}


    // All fields are valid, allow form submission
    return true;
}
