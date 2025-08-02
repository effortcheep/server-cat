import { View } from "react-native"
import { useRouter } from "expo-router"

import { Button } from "@/components/Button"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"

export default function OnboardingFirstScreen() {
  const router = useRouter()

  const handleToHome = () => {
    router.replace("/")
  }

  return (
    <View className="justify-center flex-1 p-4">
      <Text>Onboarding Screen 1</Text>
      <TextField placeholder="=123" />
      <Button text="to home" onPress={handleToHome} />
    </View>
  )
}
