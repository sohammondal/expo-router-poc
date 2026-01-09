import { Redirect } from 'expo-router';

export default function FavouritesIndex() {
  // Redirect to listings by default
  return <Redirect href="/(main)/(tabs)/(tenant)/favourites/listings" />;
}

