import { createContext, useState, ReactNode } from "react";
import { z } from "zod";

const TokenSchema = z.string().min(1);

type AuthContextType = {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const login = (token: string) => {
    const parsed = TokenSchema.safeParse(token);
    if (!parsed.success) {
      console.error("Invalid token:", parsed.error);
      return;
    }

    localStorage.setItem("token", parsed.data);
    setToken(parsed.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return <AuthContext value={{ token, login, logout }}>{children}</AuthContext>;
};
