import type { AppProps } from 'next/app'
import '../styles/globals.css'
import { ThemeProvider } from '../contexts/ThemeContext'
import ErrorBoundary from '../components/ErrorBoundary'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0F2A1E" />
        
        
        {/* Favicon */}
        <link rel="icon" href="/images/logo.webp" />
        <link rel="apple-touch-icon" href="/images/logo.webp" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Nexus Smart Pack Ltd",
              "url": "https://nexussmartpack.co.ke",
              "logo": "https://nexussmartpack.co.ke/images/logo.webp",
              "description": "Nairobi-based web development, AI automation, graphic design and digital marketing for businesses across East Africa.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Nairobi",
                "addressCountry": "Kenya"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+254-700-000-000",
                "contactType": "customer service",
                "email": "info@nexussmartpack.co.ke"
              }
            })
          }}
        />
      </Head>
      <ErrorBoundary>
        <ThemeProvider>
          <Component {...pageProps} />
        </ThemeProvider>
      </ErrorBoundary>
    </>
  )
}