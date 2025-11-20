// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import "./globals.css";
import type { Metadata } from "next";
import { Jost, Instrument_Serif } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "./ConvexClientProvider";
import Header from "@/components/Header";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
})

export const metadata: Metadata = {
  title: "VagaBond - AI Travel Organizer",
  description: "Your personal AI travel assistant",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      appearance={{
        layout: {
          unsafe_disableDevelopmentModeWarnings: true,
        },
        variables: {
          colorPrimary: "#2563eb",
          colorBackground: "#ffffff",
          colorInputBackground: "#f8fafc",
          colorInputText: "#1e293b",
          colorText: "#1e293b",
          colorTextSecondary: "#64748b",
          colorSuccess: "#059669",
          colorWarning: "#d97706",
          colorDanger: "#dc2626",
          borderRadius: "0.5rem",
        },
        elements: {
          formButtonPrimary: {
            backgroundColor: "#2563eb",
            "&:hover": {
              backgroundColor: "#1d4ed8",
            },
            "&:active": {
              backgroundColor: "#1e40af",
            },
          },
          card: {
            boxShadow:
              "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
          },
          headerTitle: {
            color: "#1e293b",
          },
          headerSubtitle: {
            color: "#64748b",
          },
          socialButtonsBlockButton: {
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            "&:hover": {
              backgroundColor: "#f1f5f9",
            },
          },
          formFieldInput: {
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            "&:focus": {
              borderColor: "#2563eb",
              boxShadow: "0 0 0 3px rgb(37 99 235 / 0.1)",
            },
          },
          footerActionLink: {
            color: "#2563eb",
            "&:hover": {
              color: "#1d4ed8",
            },
          },
        },
      }}
    >
      <html lang="en">
        <body className={`${jost.variable} ${instrumentSerif.variable} antialiased`}>
          <ConvexClientProvider>
            <Header />
            {children}
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}