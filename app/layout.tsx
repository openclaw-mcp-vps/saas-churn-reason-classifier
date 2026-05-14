import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnClassify — Automatically classify why customers churned',
  description: 'Analyzes support tickets, usage patterns, and cancellation feedback to automatically categorize churn reasons with confidence scores.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0ef9a991-e88f-4e79-bf26-940842d060c3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
