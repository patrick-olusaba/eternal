import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface LocalUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface AuthContextType {
  user: LocalUser | null;
  loading: boolean;
  signup: (email: string, password: string, name: string) => Promise<LocalUser>;
  login: (email: string, password: string) => Promise<LocalUser>;
  loginWithGoogle: () => Promise<LocalUser | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = "eternal_users";
const SESSION_KEY = "eternal_session";

interface StoredUser {
  uid: string;
  email: string;
  password: string;
  displayName: string;
}

function getUsers(): StoredUser[] {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (session) setUser(session);
    } catch { /* noop */ }
    setLoading(false);
  }, []);

  const signup = async (email: string, password: string, name: string) => {
    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      const err = new Error("An account with this email already exists.") as any;
      err.code = "auth/email-already-in-use";
      throw err;
    }
    const newUser: StoredUser = { uid: `local-${Date.now()}`, email, password, displayName: name };
    saveUsers([...users, newUser]);
    const session: LocalUser = { uid: newUser.uid, email, displayName: name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return session;
  };

  const login = async (email: string, password: string) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      const err = new Error("Invalid email or password.") as any;
      err.code = "auth/invalid-credential";
      throw err;
    }
    const session: LocalUser = { uid: found.uid, email, displayName: found.displayName };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return session;
  };

  const loginWithGoogle = async () => null;

  const logout = async () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}