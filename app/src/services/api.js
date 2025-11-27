import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import Constants from "expo-constants";

const client = new ApolloClient({
  link: new HttpLink({
    uri: Constants.expoConfig.extra.API_URL,
  }),
  cache: new InMemoryCache(),
});

export default client;
