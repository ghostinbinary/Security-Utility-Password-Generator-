# Password Generator

A modern, secure, and user-friendly password generator built with vanilla HTML, CSS, and JavaScript. Perfect for quickly creating strong passwords without installing any software.


## Example Screenshot

![Password Generator Screenshot](screenshot.png)


## Live Demo
Try Now: [Live Demo](https://ghostinbinary.github.io/Security-Utility-Password-Generator-/)


## Features

-  **Customizable Length** - Generate passwords from 4 to 32 characters
-  **Character Options** - Include uppercase, lowercase, numbers, and symbols
-  **Strength Indicator** - Visual feedback on password security
-  **One-Click Copy** - Easy clipboard integration
-  **Password History** - Keep track of recently generated passwords
-  **Responsive Design** - Works perfectly on all devices
-  **Modern UI** - Clean and intuitive interface


## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript


## Usage

1. Choose your desired password length using the slider
2. Select which character types to include:
   - Uppercase letters (A-Z)
   - Lowercase letters (a-z)
   - Numbers (0-9)
   - Symbols (!@#$% etc.)
3. Click "Generate Password" button
4. Copy the generated password using the copy button
5. View your password history in the "Recently Generated" section

## Security

- Passwords are generated using `Math.random()` for client-side generation
- No passwords are stored or sent to any server
- All generation happens locally in your browser
- For maximum security in production applications, consider using `crypto.getRandomValues()`

## Installation

- Clone this repository
git clone https://github.com/ghostinbinary/Security-Utility-Password-Generator-.git
- Open index.html in your browser


⭐ Star this repo if you find it helpful!
