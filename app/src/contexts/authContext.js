import { createContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

export const AuthContext = createContext({
  isLoggedIn: false,
  isLoading: true,
  user: null,
  setIsLoggedIn: () => {},
  setUser: () => {},
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const checkAuth = async () => {
    try {
      console.log("🔐 Checking authentication...");
      const token = await SecureStore.getItemAsync("token");
      const userDataString = await SecureStore.getItemAsync("user");
      
      console.log("🔐 Token found:", token ? "✅ Yes" : "❌ No");
      console.log("🔐 User data found:", userDataString ? "✅ Yes" : "❌ No");
      
      if (token) {
        setIsLoggedIn(true);
        if (userDataString) {
          try {
            const userData = JSON.parse(userDataString);
            setUser(userData);
            console.log("✅ User restored:", userData.username);
          } catch (parseError) {
            console.error("❌ Error parsing user data:", parseError);
          }
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    } catch (error) {
      console.error("❌ Error checking auth:", error);
      setIsLoggedIn(false);
      setUser(null);
    } finally {
      setIsLoading(false);
      console.log("✅ Auth check complete");
    }
  };

  const login = async (token, userData) => {
    try {
      console.log("🔐 Saving login credentials...");
      console.log("🔐 Token:", token ? `✅ Present (${token.substring(0, 20)}...)` : "❌ Missing");
      console.log("🔐 User:", userData);
      
      // Save token
      await SecureStore.setItemAsync("token", token);
      console.log("✅ Token saved to SecureStore");
      
      // Save user data
      if (userData) {
        await SecureStore.setItemAsync("user", JSON.stringify(userData));
        console.log("✅ User data saved to SecureStore");
        setUser(userData);
      }
      
      // Update state
      setIsLoggedIn(true);
      console.log("✅ Login state updated");
      
      return true;
    } catch (error) {
      console.error("❌ Error during login:", error);
      return false;
    }
  };

  const logout = async () => {
    try {
      console.log("🔓 Logging out...");
      
      // Clear token
      await SecureStore.deleteItemAsync("token");
      console.log("✅ Token cleared");
      
      // Clear user data
      await SecureStore.deleteItemAsync("user");
      console.log("✅ User data cleared");
      
      // Update state
      setIsLoggedIn(false);
      setUser(null);
      console.log("✅ Logout complete");
      
      return true;
    } catch (error) {
      console.error("❌ Error during logout:", error);
      // Still update state even if deletion fails
      setIsLoggedIn(false);
      setUser(null);
      return false;
    }
  };

  // Check authentication status on app start
  useEffect(() => {
    checkAuth();
  }, []);

  // DEBUG: Log what's being provided
  console.log("🎯 AuthProvider rendering:", {
    isLoggedIn,
    isLoading,
    hasUser: !!user,
    loginType: typeof login,
    logoutType: typeof logout,
  });

  return (
    <AuthContext.Provider 
      value={{ 
        isLoggedIn, 
        isLoading, 
        user,
        setIsLoggedIn, 
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
