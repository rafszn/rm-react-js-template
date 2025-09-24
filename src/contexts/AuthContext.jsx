import { createContext, useContext } from "react";
import { useGetCurrentUser } from "../_services/auth.service";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const { data: user, isLoading, isError } = useGetCurrentUser();
  const authPayload = {
    isAuthenticated: !!user,
    user,
    isLoading,
    isError,
  };

  return (
    <AuthContext.Provider value={authPayload}>{children}</AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("AuthContext must be used within an AuthProvider");
  }
  return context;
};
