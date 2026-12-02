import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"

import { LoginForm } from "@/features/auth/components/login-form"
import styles from "@/features/auth/components/signin.module.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Masuk pengurus | Manused",
  description: "Masuk ke Manused sebagai pengurus atau buka laporan sebagai tamu.",
}

export default function Page() {
  return (
    <div className={`${inter.className} ${styles.page}`} lang="id">
      <header className={styles.header}>
        <span className={styles.wordmark}>manused</span>
        <div className={styles.homeArea}>
          <Link className={styles.homeLink} href="/" prefetch={false}>
            <ArrowLeft aria-hidden="true" size={16} />
            Ke beranda
          </Link>
        </div>
      </header>

      <div className={styles.brand}>
        <div className={styles.brandInner}>
          <p className={styles.brandTitle}>
            <span>MANUNGGAL</span>{" "}
            <span>SEDYO</span>
          </p>
          <div className={styles.brandDetails}>
            <p>Karang Taruna Manunggal Sedyo</p>
            <p>Plandakan–Jolobrunan, Demakijo, Klaten</p>
          </div>
        </div>
      </div>

      <main aria-labelledby="judul-masuk" className={styles.main}>
        <div className={styles.content}>
          <h1 id="judul-masuk" className={styles.heading}>Masuk pengurus</h1>
          <p className={styles.intro}>Gunakan email dan kata sandi akun pengurus.</p>
          <LoginForm className={styles.form} />
        </div>
      </main>
    </div>
  )
}
