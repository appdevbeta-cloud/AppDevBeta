import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="pet-name" />
      <Stack.Screen name="pet-birthday" />
      <Stack.Screen name="pet-type" />
      <Stack.Screen name="pet-gender" />
      <Stack.Screen name="pet-photos" />
    </Stack>
  );
}
