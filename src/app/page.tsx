import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { ArrowDown, ArrowUp, ArrowUpRight, type LucideIcon } from "lucide-react"

import { formatCurrency } from "@/lib/format"
import { cn } from "@/lib/utils"
import styles from "./landing.module.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Manused | Manunggal Sedyo",
  description:
    "Buku kas dan kegiatan Karang Taruna Manunggal Sedyo di Demakijo, Klaten. Lihat laporan kas, dana sosial, arisan, dan kegiatan.",
}

const sections = [
  { href: "#tentang", label: "Tentang" },
  { href: "#fitur", label: "Fitur" },
  { href: "#akses", label: "Akses" },
]

const topics = [
  { href: "#fitur", label: "Kas" },
  { href: "#fitur", label: "Dana sosial" },
  { href: "#arisan", label: "Arisan" },
  { href: "#kegiatan", label: "Kegiatan" },
  { href: "#anggota", label: "Anggota" },
]

const novemberBalance = 1_750_000
const sampleBalances = [
  { month: "Agu", amount: 650_000, label: "650 rb" },
  { month: "Sep", amount: 950_000, label: "950 rb" },
  { month: "Okt", amount: 1_300_000, label: "1,3 jt" },
  { month: "Nov", amount: novemberBalance, label: "1,75 jt" },
]

const sampleDues = [
  { house: "Rumah A", paid: true },
  { house: "Rumah B", paid: false },
  { house: "Rumah C", paid: true },
]

const sampleEvents = [
  { day: "06", name: "Kerja bakti", description: "Bersih lingkungan" },
  { day: "13", name: "Rapat pengurus", description: "Persiapan agenda akhir tahun" },
  { day: "20", name: "Pertemuan pemuda", description: "Pertemuan bulanan" },
]

const membership = [
  { name: "Keanggotaan", description: "Status aktif dan tanggal bergabung" },
  { name: "Kelompok rumah", description: "Hubungan anggota dalam satu rumah" },
  { name: "Kepengurusan", description: "Jabatan sekarang dan riwayat penugasan" },
]

function ActionLink({
  href,
  children,
  className,
  icon: Icon = ArrowUpRight,
  primary = false,
}: {
  href: string
  children: ReactNode
  className?: string
  icon?: LucideIcon
  primary?: boolean
}) {
  const classes = cn(styles.action, primary && styles.primary, className)
  const content = (
    <>
      {children}
      <Icon aria-hidden="true" className={styles.actionIcon} size={15} />
    </>
  )

  if (href.startsWith("#")) {
    return <a className={classes} href={href}>{content}</a>
  }

  return (
    <Link className={classes} href={href} prefetch={false}>
      {content}
    </Link>
  )
}

function PreviewCaption({ children }: { children: ReactNode }) {
  return (
    <figcaption className={styles.previewCaption}>
      <strong>{children}</strong>
      <span>Data ilustrasi</span>
    </figcaption>
  )
}

function CashPreview() {
  return (
    <figure className={cn(styles.preview, styles.ledger)}>
      <PreviewCaption>Rekap kas bulanan</PreviewCaption>
      <dl className={styles.ledgerBalance}>
        <dt>Saldo akhir November</dt>
        <dd>{formatCurrency(novemberBalance)}</dd>
      </dl>
      <p id="judul-grafik-kas" className={styles.chartTitle}>Saldo akhir per bulan</p>
      <ul className={styles.chart} aria-labelledby="judul-grafik-kas">
        {sampleBalances.map(({ month, amount, label }) => (
          <li key={month}>
            <div
              aria-hidden="true"
              className={styles.barPlot}
              style={{ "--bar-ratio": amount / novemberBalance } as CSSProperties}
            >
              <span>{label}</span>
              <span className={styles.bar} />
            </div>
            <span className={styles.chartMonth}>{month}</span>
            <span className="sr-only">, {formatCurrency(amount)}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

function ArisanPreview() {
  return (
    <figure className={styles.preview}>
      <PreviewCaption>Iuran arisan · November</PreviewCaption>
      <table className={styles.duesTable} aria-label="Contoh iuran arisan November">
        <thead>
          <tr>
            <th scope="col">Rumah</th>
            <th scope="col">Status iuran</th>
          </tr>
        </thead>
        <tbody>
          {sampleDues.map(({ house, paid }) => (
            <tr key={house}>
              <th scope="row">{house}</th>
              <td>
                <span className={cn(styles.status, paid && styles.paid)}>
                  {paid ? "Sudah bayar" : "Belum bayar"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

function AgendaPreview() {
  return (
    <figure className={styles.preview}>
      <PreviewCaption>Agenda · Desember</PreviewCaption>
      <ul className={styles.agenda}>
        {sampleEvents.map(({ day, name, description }) => (
          <li key={day}>
            <time className={styles.date} dateTime={`12-${day}`}>
              <strong>{day}</strong>
              <span aria-hidden="true">DES</span>
              <span className="sr-only"> Desember</span>
            </time>
            <div>
              <strong>{name}</strong>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function Home() {
  return (
    <div className={cn(inter.className, styles.page)} id="awal" lang="id">
      <a className={styles.skip} href="#konten">Lewati ke konten</a>
      <header className={styles.header}>
        <div className={cn(styles.shell, styles.headerInner)}>
          <a className={styles.wordmark} href="#awal" aria-label="Manused, ke awal">
            manused
          </a>
          <nav aria-label="Navigasi utama" className={styles.nav}>
            {sections.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <ActionLink href="/signin">Masuk pengurus</ActionLink>
        </div>
      </header>

      <main id="konten" tabIndex={-1}>
        <section className={cn(styles.shell, styles.hero)} aria-labelledby="judul-manused">
          <div className={styles.heroDetails}>
            <p className={styles.organization}>Karang Taruna Manused</p>
            <p className={styles.location}>
              <span>Plandakan–Jolobrunan</span>
              <span>Demakijo, Klaten</span>
            </p>
          </div>
          <h1 id="judul-manused" className={styles.title} aria-label="Manunggal Sedyo">
            <span className={styles.titleLine}>MANUNGGAL</span>{" "}
            <span className={styles.titleLine}>SEDYO</span>
          </h1>
          <div className={styles.heroClosing}>
            <p>Buku kas dan kegiatan<br />pemuda-pemudi Manunggal Sedyo.</p>
            <div className={styles.actions}>
              <ActionLink href="/dashboard" primary>Lihat laporan</ActionLink>
              <ActionLink href="#fitur" icon={ArrowDown}>Jelajahi fitur</ActionLink>
            </div>
          </div>
        </section>

        <nav className={styles.strip} aria-label="Pintasan fitur">
          <ul className={cn(styles.shell, styles.topics)}>
            {topics.map(({ href, label }) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <section className={cn(styles.screen, styles.surface, styles.about)} id="tentang" aria-labelledby="judul-tentang">
          <div className={cn(styles.shell, styles.aboutInner)}>
            <h2 id="judul-tentang">Dari iuran<br />sampai kegiatan.</h2>
            <p>
              Adalah buku kas dan kegiatan Karang Taruna Manunggal Sedyo di Plandakan–Jolobrunan,
              Demakijo. Anggota bisa membuka laporan sebagai tamu dan pengurus mencatat transaksi
              serta kegiatan di satu tempat.
            </p>
          </div>
        </section>

        <section className={cn(styles.screen, styles.cash)} id="fitur" aria-labelledby="judul-fitur">
          <div className={cn(styles.shell, styles.cashInner)}>
            <div className={styles.intro}>
              <h2 id="judul-fitur">Kas &amp; <span>dana sosial.</span></h2>
              <p>
                Cek iuran, sumbangan, dan pengeluaran per bulan. Kas organisasi dan dana sosial
                punya rekap masing-masing.
              </p>
              <div className={styles.actions}>
                <ActionLink href="/dashboard/cash" primary>Lihat kas</ActionLink>
                <ActionLink href="/dashboard/sosial">Lihat dana sosial</ActionLink>
              </div>
            </div>
            <CashPreview />
          </div>
        </section>

        <section className={cn(styles.screen, styles.arisan)} id="arisan" aria-labelledby="judul-arisan">
          <div className={cn(styles.shell, styles.showcase)}>
            <div className={styles.intro}>
              <h2 id="judul-arisan">Arisan per rumah</h2>
              <p>Satu rumah, satu slot arisan. Lihat iuran, riwayat kocokan, dan dana save.</p>
            </div>
            <ArisanPreview />
            <ActionLink className={styles.showcaseAction} href="/dashboard/arisan">Lihat arisan</ActionLink>
          </div>
        </section>

        <section className={cn(styles.screen, styles.surface, styles.events)} id="kegiatan" aria-labelledby="judul-kegiatan">
          <div className={cn(styles.shell, styles.showcase)}>
            <div className={styles.intro}>
              <h2 id="judul-kegiatan">Kegiatan</h2>
              <p>
                Dari jadwal hingga biaya kegiatan. Lihat siapa yang hadir atau ikut patungan,
                serta iuran yang terkumpul.
              </p>
            </div>
            <AgendaPreview />
            <ActionLink className={styles.showcaseAction} href="/dashboard/kegiatan">Lihat kegiatan</ActionLink>
          </div>
        </section>

        <section className={cn(styles.screen, styles.members)} id="anggota" aria-labelledby="judul-anggota">
          <div className={cn(styles.shell, styles.membersInner)}>
            <div className={styles.intro}>
              <h2 id="judul-anggota">Anggota &amp;<br />kepengurusan.</h2>
              <p>
                Pengurus dapat melihat siapa yang masih aktif, mengelompokkan anggota per rumah,
                dan mencatat pergantian kepengurusan.
              </p>
            </div>
            <dl className={styles.memberDetails}>
              {membership.map(({ name, description }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={cn(styles.screen, styles.surface, styles.access)} id="akses" aria-labelledby="judul-akses">
          <div className={cn(styles.shell, styles.accessInner)}>
            <h2 id="judul-akses">BUKA<br />MANUSED.</h2>
            <div className={styles.accessOptions}>
              <div>
                <h3>Untuk tamu</h3>
                <p>Buka laporan kas, sosial, arisan, dan kegiatan tanpa akun.</p>
                <ActionLink href="/dashboard" primary>Lihat laporan</ActionLink>
              </div>
              <div>
                <h3>Untuk pengurus</h3>
                <p>Masuk dengan akun pengurus untuk mencatat dan mengelola data.</p>
                <ActionLink href="/signin">Masuk pengurus</ActionLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.surface}>
        <div className={cn(styles.shell, styles.footer)}>
          <a className={styles.wordmark} href="#awal" aria-label="Manused, ke awal">manused</a>
          <p><span>Karang Taruna Manunggal Sedyo · </span>Demakijo, Klaten</p>
          <ActionLink href="#awal" icon={ArrowUp}>Ke atas</ActionLink>
        </div>
      </footer>
    </div>
  )
}
