import Head from "next/head";
import "../styles/globals.css";
import { Poppins } from "next/font/google";
import { SpringleHeader } from "../components/Header";
import { SpringleFooter } from "../components/Footer";
import styles from "../styles/SpringleHome.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export default function MyApp({ Component, pageProps }) {
  return <>
    <Head>
      <link rel="icon" href="/favicon.png" />
      <meta name="theme-color" content="#102b25" />
    </Head>
    <div className={poppins.className + " " + styles.home}>
      <SpringleHeader />
      <div id="main-content" tabIndex={-1}><Component {...pageProps} /></div>
      <SpringleFooter />
    </div>
  </>;
}
