# Cash Flow Tracker (Week 2 JavaScript Project)

This is a simple Cash Flow Tracker built using HTML, CSS, and Vanilla JavaScript.

The main goal of this project is to understand how JavaScript works with user input, performs calculations, and updates the UI dynamically without refreshing the page.

---

## Project Overview

This application allows a user to:
- Enter their total salary
- Add multiple expenses with name and amount
- View total expenses and remaining balance
- Delete individual expenses
- See a visual representation using a pie chart

The data is stored in the browser using localStorage, so it remains available even after refreshing the page.

---

## Features

### 1. Salary Input
- User can enter total salary
- Value is displayed on the screen after saving

### 2. Expense Management
- Add expense name and amount
- Each expense is shown in a list
- Multiple expenses can be added

### 3. Real-Time Calculation
- Total expenses are calculated automatically
- Remaining balance is updated instantly

### 4. Delete Functionality
- Each expense has a delete button
- Clicking it removes the expense from the list
- Values update immediately

### 5. Data Persistence (localStorage)
- Salary and expenses are saved in the browser
- Data remains even after page refresh
- Automatically loads previous data on page load

### 6. Chart Visualization
- Pie chart created using Chart.js
- Shows comparison between:
  - Total Expenses
  - Remaining Balance

---

## Technologies Used

- **HTML** – Structure of the web page  
- **CSS** – Styling and layout  
- **JavaScript (Vanilla JS)** – Logic and interactivity  
- **Chart.js** – For creating pie chart  
- **localStorage** – For saving data in browser  

---

## How It Works

1. User enters salary and clicks "Save Salary"
2. User adds expenses using name and amount
3. Each expense is stored as an object inside an array
4. Total expenses are calculated using loop
5. Remaining balance is calculated as:

   Remaining Balance = Salary - Total Expenses

6. UI updates instantly using DOM manipulation
7. Data is saved in localStorage
8. On page refresh, stored data is loaded again
9. Chart updates whenever data changes

---

## Folder Structure
project-folder/
│
├── index.html # Structure of the application
├── style.css # Styling
├── script.js # JavaScript logic
├── README.md # Project description
└── Prompts.md # Development thought process

---

## How to Run the Project

1. Download or clone the repository
2. Open the project folder
3. Open `index.html` in your browser

No additional setup or installation is required.

---

## Key Concepts Used

- DOM Manipulation (`getElementById`, `createElement`)
- Event Listeners (`click` events)
- Arrays and Objects
- Loops for calculations
- Input validation
- localStorage (`setItem`, `getItem`)
- JSON (`stringify`, `parse`)
- Chart.js integration

---

## Challenges Faced

- Input values were treated as strings initially  
  → Solved using `Number()`  

- localStorage stored data as `[object Object]`  
  → Solved using `JSON.stringify()` and `JSON.parse()`  

- Chart not updating properly  
  → Solved using `.destroy()` before re-rendering  

---

## Learning Outcome

This project helped in understanding:
- How JavaScript interacts with HTML elements
- How to manage dynamic data in arrays
- How to update UI without reloading the page
- How real applications handle data persistence
- Basic idea of how frontend frameworks like React work internally

---

## Final Note

This project was built as part of Week 2 JavaScript practice focusing on logic, DOM manipulation, and data handling.

The main focus was on functionality rather than design, as per the requirements.