# React UI Problems — Vite + React

## Folder Structure

```
react-problems/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── index.css
    │   └── App.css
    └── components/
        ├── Calculator.jsx      ← Problem 1
        ├── Calculator.css
        ├── UserForm.jsx        ← Problem 2
        ├── UserForm.css
        ├── ResumeBuilder.jsx   ← Problem 3
        └── ResumeBuilder.css
```

## Step-by-Step Execution

### Prerequisites
- Node.js v18 or above → https://nodejs.org
- npm (comes with Node.js)

Check versions:
```bash
node -v
npm -v
```

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start development server
```bash
npm run dev
```
Open your browser at: http://localhost:5173

### Step 3 — Build for production
```bash
npm run build
```
Output goes to the `dist/` folder.

### Step 4 — Preview production build locally
```bash
npm run preview
```

## Features per Problem

### Problem 1 — Calculator
- Addition, Subtraction, Multiplication, Division
- Decimal values supported
- Percentage and sign toggle (+/-)
- Expression shown above result

### Problem 2 — User Data Form
- Fields: First Name, Last Name, Email, Phone, DOB, Gender, Address
- Empty fields highlighted in red on submit
- Email format validated with descriptive error message
- Success screen shown on valid submission

### Problem 3 — Resume Builder
- Tabbed editor: Basics, Education, Experience, Skills, Achievements
- Professional Summary and Career Objective fields
- Add/remove multiple education and experience entries
- Academic and non-academic skills as tags
- Live two-panel preview updates as you type
