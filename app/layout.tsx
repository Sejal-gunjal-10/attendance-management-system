import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "./providers";
import Tanstackprovider from "@/components/Provider/TanStackProvider";
import StoreProvider from "@/components/Provider/StoreProvider";
import { SectionsProvider } from "@/lib/sectionContext";
import { AuthAdminProvider } from "@/lib/AuthUsers/AuthAdmin";
import { AuthTeacherProvider } from "@/lib/AuthUsers/AuthTeacher";
import { AuthStudentSProvider } from "@/lib/AuthUsers/AuthStudents";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduTrack | Student Attendance Management",
  description: "Premium student attendance management system",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <StoreProvider>
            <Tanstackprovider>
              <AuthAdminProvider>
                <AuthTeacherProvider>
                  <AuthStudentSProvider>
                    <SectionsProvider>
                      {children}
                      <Toaster />
                    </SectionsProvider>
                  </AuthStudentSProvider>
                </AuthTeacherProvider>
              </AuthAdminProvider>
            </Tanstackprovider>
          </StoreProvider>
        </Providers>
      </body>
    </html>
  );
}

import "./globals.css";
