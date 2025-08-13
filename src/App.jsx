import React, { useEffect, useState } from 'react';

// Dark mode toggle button
const DarkModeToggle = ({ darkMode, setDarkMode }) => (
  <button
    className="fixed top-4 right-4 px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 shadow"
    onClick={() => setDarkMode((d) => !d)}
  >
    {darkMode ? "Light Mode" : "Dark Mode"}
  </button>
);

// Search bar
const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };
  return (
    <input
      type="text"
      placeholder="Search by name or username"
      value={searchTerm}
      onChange={handleChange}
      className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full max-w-md"
    />
  );
};

// User card
const getAvatar = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff&size=128`;

const UserCard = ({
  fullName,
  email,
  company,
  city,
  phone,
  website,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="card flex flex-col items-center">
      <img
        src={getAvatar(fullName)}
        alt={fullName}
        className="w-20 h-20 rounded-full mb-3"
      />
      <div className="card-header">{fullName}</div>
      <div className="card-body">{email}</div>
      <div className="card-body">{company}</div>
      <div className="card-body">{city}</div>
      <span
        className="toggle-details"
        onClick={() => setShowDetails((s) => !s)}
      >
        {showDetails ? "Hide Details" : "More Details"}
      </span>
      {showDetails && (
        <div className="mt-2 text-sm">
          <div>Phone: {phone}</div>
          <div>Website: {website}</div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(
    () => window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSearch = (searchTerm) => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto p-4 min-h-screen
      bg-gradient-to-br from-blue-200 via-purple-200 to-blue-400
      dark:from-gray-900 dark:via-blue-900 dark:to-black">
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="flex justify-center mb-4">
        <SearchBar onSearch={handleSearch} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            fullName={user.name}
            email={user.email}
            company={user.company.name}
            city={user.address.city}
            phone={user.phone}
            website={user.website}
          />
        ))}
      </div>
    </div>
  );
};

export default App;