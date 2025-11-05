import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Favorite Recipes',
    description: 'A collection of your favorite recipes.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}