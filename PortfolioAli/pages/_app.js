import '../styles/globals.css';

// components
import Layout from '../components/Layout';
import Transition from '../components/Transition'
// router
import { useRouter } from 'next/router';
// head
import Head from 'next/head';
// framer-motion
import {AnimatePresence,motion} from 'framer-motion'

function MyApp({ Component, pageProps }) {
  const router = useRouter()
  return(
  <>
  <Head>
    <title>Ali Raza | Frontend Developer</title>
    <meta name="description" content="Ali Raza - Frontend Developer specializing in React.js, Next.js and Tailwind CSS. Building responsive, high-performance web applications." />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
  </Head>
  <Layout>
  <AnimatePresence mode='wait'>
  <motion.div key={router.route} className='h-full'>
   <Transition/>

    <Component {...pageProps} />

  </motion.div>
  </AnimatePresence>
  </Layout>
  </>

)}

export default MyApp;
