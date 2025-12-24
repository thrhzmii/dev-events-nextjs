import type {Metadata} from "next";
import {Schibsted_Grotesk, Martian_Mono} from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/navbar/Navbar";

const schibstedGrotesk = Schibsted_Grotesk({
    variable: "--font-schibsted_grotesk",
    subsets: ["latin"],
});

const martianMono = Martian_Mono({
    variable: "--font-martian_mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "DevEvent",
    description: "The Hub for Every Day Event You Musn't Miss",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body
            className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
        >

        <Navbar />
        <div className='absolute inset-0 top-0 z-[-1] min-h-screen'>
            <LightRays
                raysOrigin="top-center-offset"
                raysColor="#168eac"
                raysSpeed={1.5}
                lightSpread={0.8}
                rayLength={3.0}
                followMouse={true}
                mouseInfluence={0.1}

                noiseAmount={0.1}
                distortion={0.05}
                className="custom-rays"
            />
        </div>

        <main>
            {children}
        </main>

        </body>
        </html>
    );
}
