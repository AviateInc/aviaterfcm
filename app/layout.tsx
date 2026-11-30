import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";
import SplashScreen from "./components/splash-screen";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Aviate RFCM",
    description: "Home of Aviate Roofing, Flooring and Construction Materials.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={ `${ geistSans.variable } ${ geistMono.variable } h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <SplashScreen>
                    { children }
                    <Footer />
                </SplashScreen>
            </body>
        </html>
    );
}
