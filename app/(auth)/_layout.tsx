import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 150 }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="login-email" />
      <Stack.Screen name="register" />
      <Stack.Screen name="phone" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="captcha" />
      <Stack.Screen name="apple-error" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
