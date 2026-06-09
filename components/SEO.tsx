import Head from 'next/head'
import { useRouter } from 'next/router'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  type?: string
  keywords?: string
}

export default function SEO({
  title = 'Nexus Smart Pack Ltd — AI & Digital Solutions for East Africa',
  description = 'Nairobi-based web development, AI automation, graphic design and digital marketing for businesses across Kenya, Tanzania, Uganda and Rwanda.',
  image = '/images/logo.webp',
  type = 'website',
  keywords = 'AI solutions, web development, graphic design, digital marketing, East Africa, Kenya, Nexus Smart Pack'
}: SEOProps) {
  const router = useRouter()
  const baseUrl = 'https://nexussmartpack.co.ke'
  const currentUrl = `${baseUrl}${router.asPath}`
  const fullImageUrl = image.startsWith('http') ? image : `${baseUrl}${image}`

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Nexus Smart Pack Ltd" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Nexus Smart Pack Ltd" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />

      <link rel="canonical" href={currentUrl} />
    </Head>
  )
}
