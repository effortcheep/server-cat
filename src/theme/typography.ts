// TODO: write documentation about fonts and typography along with guides on how to add custom fonts in own
// markdown file and add links from here

import { Platform } from "react-native"
import {
  Livvic_300Light as livvicLight,
  Livvic_400Regular as livvicRegular,
  Livvic_500Medium as livvicMedium,
  Livvic_600SemiBold as livvicSemiBold,
  Livvic_700Bold as livvicBold,
} from "@expo-google-fonts/livvic"

export const customFontsToLoad = {
  livvicLight,
  livvicRegular,
  livvicMedium,
  livvicSemiBold,
  livvicBold,
}

const fonts = {
  livvic: {
    // Cross-platform Google font.
    light: "livvicLight",
    normal: "livvicRegular",
    medium: "livvicMedium",
    semiBold: "livvicSemiBold",
    bold: "livvicBold",
  },
  helveticaNeue: {
    // iOS only font.
    thin: "HelveticaNeue-Thin",
    light: "HelveticaNeue-Light",
    normal: "Helvetica Neue",
    medium: "HelveticaNeue-Medium",
  },
  courier: {
    // iOS only font.
    normal: "Courier",
  },
  sansSerif: {
    // Android only font.
    thin: "sans-serif-thin",
    light: "sans-serif-light",
    normal: "sans-serif",
    medium: "sans-serif-medium",
  },
  monospace: {
    // Android only font.
    normal: "monospace",
  },
}

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   */
  primary: fonts.livvic,
  /**
   * An alternate font used for perhaps titles and stuff.
   */
  secondary: Platform.select({ ios: fonts.helveticaNeue, android: fonts.sansSerif }),
  /**
   * Lets get fancy with a monospace font!
   */
  code: Platform.select({ ios: fonts.courier, android: fonts.monospace }),
}
