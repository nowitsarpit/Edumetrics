import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("studentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

 const login = (username, role) => {
  const userData = { name: username, role };
  localStorage.setItem("studentUser", JSON.stringify(userData));
  setUser(userData);
};


  const logout = () => {
    localStorage.removeItem("studentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
