import { Stack } from 'expo-router';

export default function AdoptionLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[id]" />
      <Stack.Screen name="apply/[id]" />
      <Stack.Screen name="tracking/[id]" />
    </Stack>
  );
}
