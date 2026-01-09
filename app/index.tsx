import { Redirect, useLocalSearchParams } from 'expo-router';

export default function Index() {
  const searchParams = useLocalSearchParams();

  // Redirect to (main) with search params passthrough
  return <Redirect href={{ pathname: '/(main)', params: searchParams }} />;
}

