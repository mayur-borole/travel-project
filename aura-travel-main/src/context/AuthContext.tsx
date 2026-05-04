import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { loginUser, signupUser, type AuthUser } from "@/services/api";
import { clearStoredUser, loadStoredUser, saveStoredUser } from "@/services/session";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (name: string, email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(loadStoredUser());
  }, []);

  const login = async (email: string, password: string) => {
    const authUser = await loginUser(email, password);
    saveStoredUser(authUser);
    setUser(authUser);
    return authUser;
  };

  const signup = async (name: string, email: string, password: string) => {
    const authUser = await signupUser(name, email, password);
    saveStoredUser(authUser);
    setUser(authUser);
    return authUser;
  };

  const logout = () => {
    clearStoredUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
