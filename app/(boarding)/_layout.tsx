import { Stack } from 'expo-router';

export default function BoardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[id]" />
      <Stack.Screen name="book/[id]" />
      <Stack.Screen name="stay/[id]" />
    </Stack>
  );
}
