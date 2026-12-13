import Script from 'next/script';
import type { Metadata } from 'next';
import { Providers } from '@/components/learner-provider';
import './globals.css';
export const metadata: Metadata = {
  title: { default: 'AlgoPath — Learn. Understand. Code. Master.', template: '%s | AlgoPath' },
  description:
    'Your thoughtful path from your first line of code to confident problem solving. Learn programming and DSA with interactive lessons, practice, and real-world applications.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script
          id="algopath-theme"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('algopath:theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
