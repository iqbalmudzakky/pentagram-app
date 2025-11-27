import { ApolloProvider } from "@apollo/client/react";

import AppNavigation from "./src/navigations/AppNavigation";
import client from "./src/services/api";
import { AuthProvider } from "./src/contexts/authContext";

export default function App() {
  return (
    <AuthProvider>
      <ApolloProvider client={client}>
        <AppNavigation />
      </ApolloProvider>
    </AuthProvider>
  );
}
