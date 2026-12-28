import { createTheme } from "@mantine/core";
import { Archivo } from "next/font/google";

// Downloaded at build time and served with the app, so the browser never
// asks Google Fonts. Variable in weight and width.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

// Mantine shows the hand over its buttons and links only with
// cursorType "pointer". Its default has changed between minor releases, so
// the app sets it itself.
export const theme = createTheme({
  fontFamily: archivo.style.fontFamily,
  cursorType: "pointer",
});
