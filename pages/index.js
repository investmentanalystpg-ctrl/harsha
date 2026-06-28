import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <Head>
        <title>Harsha - Website Maker</title>
      </Head>
      <main>
        <h1>Harsha - Website Maker</h1>
        <p>Build websites, buy domains, get hosting, AI chat, free phone & email (first month), and subscriptions.</p>
        <ul>
          <li>Website making charge: ₹200 (one-time)</li>
          <li>Domain cost: ₹200 (per month shown)</li>
          <li>Hosting cost: ₹100 (monthly)</li>
        </ul>
        <Link href="/dashboard"><a>Go to dashboard (demo)</a></Link>
        <br />
        <Link href="/checkout"><a>Checkout (demo)</a></Link>
      </main>
    </div>
  )
}
