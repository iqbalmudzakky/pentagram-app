import { ApolloProvider } from "@apollo/client/react";

import AppNavigation from "./src/navigations/AppNavigation";
import client from "./src/services/api";

export default function App() {
  return (
    <ApolloProvider client={client}>
      <AppNavigation />
    </ApolloProvider>
  );
}
