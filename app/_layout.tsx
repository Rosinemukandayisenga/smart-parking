import { Stack } from "expo-router";

export default function Layout() {
  // Keep header hidden globally
  return <Stack screenOptions={{ headerShown: false }} />;
}
