# Training Institute Student Portal

## Project Description

Training Institute Student Portal is a responsive frontend web application developed using HTML, CSS, Bootstrap and TypeScript.

The application helps training institute staff register students, manage student records, assign courses, update student statuses and track course enrolments.

This project was developed as part of Frontend Development Project-Based Practice Assignment 3.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- TypeScript
- JavaScript (compiled from TypeScript)
- Browser localStorage

## Features

### Student Dashboard
- Total Students
- Active Students
- Completed Students
- Available Courses
- Automatic dashboard updates

### Student Management
- Register new students
- View student records
- Edit student details
- Delete students with confirmation
- Update student status
- Unique student IDs
- Form validation

### Search and Filtering
- Search by student name
- Search by email
- Search by phone number
- Filter students by course
- Filter students by status
- Combine search and filters

### Course Management
- Display available courses
- Show course duration
- Show course fees
- Display course-wise student enrolment counts

### Student Details
- View complete student information
- Bootstrap modal for student details

### Data Storage
- Save student records using localStorage
- Restore records after browser refresh
- Handle invalid stored data safely

### Responsive Design
- Bootstrap dashboard cards
- Responsive student registration form
- Responsive student table
- Mobile-friendly layout

## Available Courses

1. Java Full Stack
2. Python Development
3. Data Analytics
4. Web Development

## Student Status

- Active
- Completed
- On Hold

## Project Structure

```text
Training Institute Student Portal/
├── index.html
├── styles.css
├── app.ts
├── app.js
└── README.md
```

## How to Run

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Install TypeScript if required:

```bash
npm install -g typescript
```

4. Compile TypeScript:

```bash
tsc app.ts --target ES2020
```

5. Open `index.html` in Chrome or Microsoft Edge.

## Validation Rules

- Full name must contain at least 3 characters.
- Email must have a valid format.
- Phone number must contain exactly 10 digits.
- Age must be between 16 and 100.
- Course selection is required.
- Joining date must be valid.
- Student status must be Active, Completed or On Hold.
- Duplicate student emails are not allowed.

## TypeScript Concepts Used

- Interfaces
- Union types
- Generics
- Classes
- Private properties
- Typed arrays
- Functions
- DOM manipulation
- Event handling
- Array methods: find(), filter(), map(), reduce()
- Type guards
- JSON.stringify()
- JSON.parse()
- localStorage

## Sample Data

The application initially contains six fictional student records and four courses for demonstration purposes.

## Testing

1. Register a student.
2. Validate empty fields.
3. Reject duplicate emails.
4. Edit a student.
5. Delete a student.
6. Search by name, email or phone.
7. Filter by course.
8. Filter by status.
9. View student details.
10. Refresh the browser and verify saved records.
11. Test mobile responsiveness.

## Developer

Nagesh

## Assignment

Frontend Development Practice Assignment 3

## Backend

No backend or database is required.

All student records are managed using TypeScript and browser localStorage.

Link:

file:///C:/Users/nages/OneDrive/Documents/Training%20Institute%20Student%20Portal/index.html
