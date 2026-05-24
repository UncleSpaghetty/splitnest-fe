import { Redirect } from 'expo-router';

export default function Index() {
  // For the prototype, always redirect to the main tabs
  // In production, check auth state and redirect accordingly
  return <Redirect href="/(auth)/splash" />;
}
