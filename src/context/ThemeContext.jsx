import React, { createContext, useState, useContext } from "react";

// Step 1: Create Context object
const ThemeContext = createContext();

// Step 2: Create a Provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Step 3: Create a custom hook for easy access
export const useTheme = () => useContext(ThemeContext);
