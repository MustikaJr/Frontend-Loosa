import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [nama, setNama] = useState(localStorage.getItem("nama"));

  function masuk(tokenBaru, namaBaru) {
    localStorage.setItem("token", tokenBaru);
    localStorage.setItem("nama", namaBaru);
    setToken(tokenBaru);
    setNama(namaBaru);
  }

  function keluar() {
    localStorage.removeItem("token");
    localStorage.removeItem("nama");
    setToken(null);
    setNama(null);
  }

  const nilai = { token: token, nama: nama, masuk: masuk, keluar: keluar };
  return <AuthContext value={nilai}>{children}</AuthContext>;
}

export function useAuth() {
  return useContext(AuthContext);
}