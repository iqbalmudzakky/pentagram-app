import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

// GraphQL endpoint
const API_URL = Constants.expoConfig.extra.API_URL;
console.log("🌐 GraphQL Endpoint:", API_URL);

const httpLink = new HttpLink({
  uri: API_URL,
  credentials: 'include',
});

// Error handling link
const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${JSON.stringify(locations)}, Path: ${path}`
      );
    });
  }
  if (networkError) {
    console.error(`[Network error]: ${networkError}`);
    console.error("Network error details:", {
      name: networkError.name,
      message: networkError.message,
      statusCode: networkError.statusCode,
    });
  }
});

const authLink = setContext(async (_, { headers }) => {
  try {
    // Retrieve token from SecureStore
    const token = await SecureStore.getItemAsync("token");
    
    console.log("🔐 Apollo authLink - Token:", token ? `✅ Present (${token.substring(0, 20)}...)` : "❌ Missing");
    
    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : "",
      },
    };
  } catch (error) {
    console.error("❌ Error retrieving token in authLink:", error);
    return {
      headers: {
        ...headers,
      },
    };
  }
});

const client = new ApolloClient({
  link: errorLink.concat(authLink).concat(httpLink),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
    query: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
    mutate: {
      errorPolicy: 'all',
    },
  },
});

export default client;
