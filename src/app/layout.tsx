import type { Metadata, Viewport } from "next";
import "@mantine/core/styles.css";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { archivo, theme } from "./theme";

export const metadata: Metadata = {
  title: "Gewicht",
  description: "Gewichtstrend aus Google Health",
  robots: { index: false, follow: false },
};

// Chrome on Android lays the page out above the keyboard instead of behind
// it, so the bottom sheet's field and „Eintragen“ stay in sight while typing.
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={archivo.className} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
