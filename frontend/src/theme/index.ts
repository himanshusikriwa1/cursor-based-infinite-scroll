
import { MD3LightTheme } from "react-native-paper";

const theme = {
  ...MD3LightTheme,

  roundness: 3,

  colors: {
    ...MD3LightTheme.colors,

    // Brand colors
    primary: "#2563EB",
    onPrimary: "#FFFFFF",
    primaryContainer: "#E8EFFF",
    onPrimaryContainer: "#173B83",

    // Secondary colors
    secondary: "#0F766E",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#DDF5EE",
    onSecondaryContainer: "#115E59",

    // App backgrounds
    background: "#F4F7FB",
    surface: "#FFFFFF",
    surfaceVariant: "#EEF2F7",

    // Text colors
    onBackground: "#172B4D",
    onSurface: "#172B4D",
    onSurfaceVariant: "#64748B",

    // Borders and states
    outline: "#DCE3ED",
    outlineVariant: "#EDF0F5",
    error: "#DC2626",
  },
};

export default theme;
