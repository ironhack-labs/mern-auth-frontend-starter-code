import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type User = {
  _id: string;
  email: string;
  username: string;
};

type AuthContextType = {
  loggedUser: User | null;
  setLoggedUser: (user: User | null) => void;
};

const AuthContext = createContext<AuthContextType>({
  loggedUser: null,
  setLoggedUser: () => {},
});

function AuthWrapper({ children }: { children: ReactNode }) {
  const [loggedUser, setLoggedUser] = useState<User | null>(null);

  const authenticateUser = async () => {
    // this function will call the /api/auth/verify route to check the token validity on first user visit. This is why it is called on the useEffect of this component.
  };

  useEffect(() => {
    authenticateUser();
  }, []);

  const passedContext = {
    loggedUser,
    setLoggedUser,
  };

  return (
    <AuthContext.Provider value={passedContext}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthWrapper };
