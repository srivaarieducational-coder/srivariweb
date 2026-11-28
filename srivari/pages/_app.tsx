import '@/styles/global.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import LoadingScreen from '@/components/LoadingScreen'
import ScrollToTop from '@/components/ScrollToTop'
import { EnquiryProvider } from '@/context/EnquiryContext'
import PageLayout from '@/layouts/PageLayout'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Sri Vaari Educational Counselling — Education &amp; Career Guidance</title>
        <meta
          name="description"
          content="Clear and personalized education, course, and college guidance to help students make confident career decisions."
        />
      </Head>
      <LoadingScreen />
      <EnquiryProvider>
        <ScrollToTop />
        <PageLayout>
          <Component {...pageProps} />
        </PageLayout>
      </EnquiryProvider>
    </>
  )
}
