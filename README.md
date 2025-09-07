Anshumat Foundation Website
This project is a modern, single-file React application built for the Anshumat Foundation, a non-profit organization dedicated to empowering individuals through knowledge, mentorship, and career development. The website is designed to be professional, inspiring, and fully responsive.

This application is built entirely within a single App.jsx file, making it easy to understand and integrate into a Vite development environment.

Features
Modern & Professional UI: Clean, trustworthy design suitable for a non-profit organization.

Fully Responsive: Optimized for a seamless experience on mobile, tablet, and desktop devices.

Smooth Animations: Built-in CSS animations trigger on scroll to create an engaging user experience.

Component-Based Structure: Logically divided into reusable React components for each section of the page.

Interactive Sections: Includes a hero section, mission statement, initiatives showcase, impact counters, testimonials, and a functional contact form.

Tech Stack
Framework: React.js (v18+)

Build Tool: Vite

Styling: Bootstrap 5 (via CDN)

Language: JavaScript (ES6+) & JSX

Prerequisites
Before you begin, ensure you have the following installed on your system:

Node.js (LTS version recommended)

npm (comes with Node.js) or yarn

Getting Started
Follow these steps to set up and run the project locally.

1. Create a New Vite Project
First, create a new React project using Vite.

# Using npm
npm create vite@latest anshumat-foundation -- --template react

# Using yarn
yarn create vite anshumat-foundation --template react

2. Navigate to Project Directory
Move into the newly created project folder.

cd anshumat-foundation

3. Replace the App Component
Copy the entire code from the App.jsx file provided in the Canvas and replace the contents of src/App.jsx in your local project.

4. Add Bootstrap 5 CDN
Since this project uses Bootstrap for styling, you need to add the Bootstrap CDN links to your index.html file. Open the index.html file in the root of your project and add the following lines inside the <head> tag:

<!-- Bootstrap CSS -->
<link href="[https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css](https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css)" rel="stylesheet" integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" crossorigin="anonymous">

<!-- Optional: Bootstrap JavaScript Bundle with Popper -->
<script src="[https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js](https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js)" integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL" crossorigin="anonymous" defer></script>

5. Install Dependencies
Install the necessary project dependencies.

# Using npm
npm install

# Using yarn
yarn

6. Run the Development Server
Start the Vite development server to view the website.

# Using npm
npm run dev

# Using yarn
yarn dev

The application will now be running on http://localhost:5173 (or another port if 5173 is busy).

Customization
All the content, including text, images, and colors, is located within the App.jsx file. You can easily customize the following:

Text: Modify the text directly within the JSX of each component function (e.g., HeroSection, MissionSection).

Images: Change the placeholder URLs from https://placehold.co to your desired image paths.

Colors & Styles: The primary color scheme and custom animations are defined in the styles constant at the bottom of the file. You can adjust the CSS here to match your brand.