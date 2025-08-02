import { Stack } from "expo-router"

export default function OnBoardingLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "onboarding" }} />
    </Stack>
  )
}
