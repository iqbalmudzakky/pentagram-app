// // implementasikan context disini
// import { createContext, useState } from "react";
// import { SecureStore } from "expo-secure-store";

// export const AuthContext = createContext(false);

// export function AuthProvider({ children }) {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const token = SecureStore.getItem("token");
//   if (token) {
//     setIsLoggedIn(true);
//   }

//   return (
//     <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }
