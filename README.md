# 🌌 Star War Character App

A React + Vite based web application that displays Star Wars characters using the **SWAPI** (Star Wars API).  
The app includes a **JWT-based fake login system**, character listing with pagination, species-based UI theme, and a modal to view full details of each character.

This project is deployed on Netlify and can be accessed here: https://charming-dragon-ef6d37.netlify.app/


## 🚀 Tech Stack

| Technology | Usage |
|------------|--------|
| **React (Vite)** | Frontend framework |
| **Tailwind CSS** | UI styling |
| **SWAPI** | Public REST API for Star Wars data |
| **JWT (Dummy)** | Fake authentication for login |
| **JavaScript (ES6+)** | Core logic & state management |

## 🛠️ Installation & Running Locally

Make sure Node.js is installed (v16+ recommended)

###  Clone the repository

```bash
git clone https://github.com/Akshit-Kumar098/Star-Wars-Character-App
cd star-war-character-app
npm install
npm run dev

## 🔥 Features
✅ User login with fake JWT authentication  
✅ Protected routes — user must be logged in to access the app  
✅ Fetch characters from SWAPI (`https://swapi.dev/api/people`)  
✅ Pagination to navigate across character pages  
✅ Random image assigned to each character card  
✅ Species-based card background color styling  
✅ Modal view to show detailed character information  
✅ Responsive UI built with Tailwind CSS  


Fake JWT Authentication Flow
User enters email & password on Login page
On successful match, a dummy JWT token is generated and stored in LocalStorage
App checks token to allow or restrict page access
Logout removes token and redirects to Login page

🌍 API Used
API	Description
https://swapi.dev/api/people	Fetches Star Wars characters
https://swapi.dev/api/species	Fetches species details per character

🧑‍💻 Author
Akshit Kumar
Front-End Developer