import { View } from "react-native"
import { useRouter } from "expo-router"

import { Button } from "@/components/Button"
import { Text } from "@/components/Text"

export default function ProfileScreen() {
  const router = useRouter()

  const handleToLogin = () => {
    router.replace("/onboarding")
  }

  return (
    <View>
      <Text tx="welcomeScreen:postscript" />
      <Button text="toLogin" onPress={handleToLogin} />
    </View>
  )
}
