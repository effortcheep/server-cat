import { Link } from "expo-router"

import { Button } from "@/components/Button"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { Switch } from "@/components/Toggle/Switch"
import { useAppTheme } from "@/theme/context"

export default function IndexScreen() {
  const {
    setThemeContextOverride, // Function to set the theme
    themeContext, // The current theme context ("light" | "darK")
  } = useAppTheme()

  return (
    <Screen preset="scroll">
      <Switch
        value={themeContext === "dark"}
        onValueChange={(value: boolean) => setThemeContextOverride(value ? "dark" : "light")}
        accessibilityMode="icon"
      />
      <Link href="/detail" asChild>
        <Button text="to next screen" />
      </Link>
      <Text tx="welcomeScreen:postscript" />
    </Screen>
  )
}
