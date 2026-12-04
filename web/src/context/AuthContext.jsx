import {createContext,useContext,useEffect,useState} from "react";
import {
  getCurrentUser,
  login as loginApi,
  logout as logoutApi,
} from "../services/auth/authApi";

const AuthContext = createContext(null);

export function AuthProvider({children}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);


  async function checkAuth() {
    try {
      const response = await getCurrentUser();
      setUser(response.user);

    } catch {
      setUser(null);

    } finally {
      setLoading(false);
    }
  }


  async function login(email, password) {
    const response = await loginApi({email,password});
    setUser(response.user);
    return response;
  }


  async function logout() {
    try {
      await logoutApi();
    } finally {
      setUser(null);
    }
  }


  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    logout,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}