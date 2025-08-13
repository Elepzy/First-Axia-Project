# User Profile Directory

This project is a User Profile Directory that fetches and displays user data from an external API. Each user is presented in a card format, showcasing basic information and allowing for additional details to be viewed.

## Features

- Fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users).
- Displays user profiles in a card layout.
- Each card includes:
  - Full Name
  - Email
  - Company
  - City
- Toggle to view additional information such as phone and website.
- Search functionality to filter users by name or username.

## Technologies Used

- ReactJS
- Tailwind CSS
- JavaScript (Fetch API)

## Project Structure

```
user-profile-directory
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── UserCard.jsx
│   │   └── SearchBar.jsx
│   ├── App.jsx
│   ├── index.js
│   └── styles
│       └── index.css
├── tailwind.config.js
├── package.json
├── postcss.config.js
└── README.md
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd user-profile-directory
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Usage

Once the application is running, you can view the user profiles displayed in a grid format. Use the search bar to filter users by name or username. Click on the "View More" toggle on each card to see additional details.

## Stretch Features

- Implement loading and error states.
- Add a dark mode toggle.
- Filter users by city or company.