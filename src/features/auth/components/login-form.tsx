"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { loginAction } from "@/features/auth/actions/auth"
import { guestLoginAction } from "@/features/auth/actions/guest-login"
import styles from "./signin.module.css"

export function LoginForm(props: React.ComponentProps<"div">) {
  const [error, formAction, isPending] = useActionState(loginAction, null)
  const [guestError, guestFormAction, isGuestPending] = useActionState(
    guestLoginAction,
    null
  )

  return (
    <div {...props}>
      <form action={formAction} className={styles.credentials}>
        <Field className={styles.field}>
          <FieldLabel className={styles.label} htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            className={styles.input}
            placeholder="nama@email.com"
            required
          />
        </Field>
        <Field className={styles.field}>
          <FieldLabel className={styles.label} htmlFor="password">Kata sandi</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className={styles.input}
            required
          />
        </Field>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <Button type="submit" className={styles.submit} disabled={isPending}>
          {isPending ? "Memproses..." : "Masuk"}
        </Button>
      </form>

      <form action={guestFormAction} className={styles.guest}>
        <p className={styles.guestNote}>Akses baca laporan tanpa akun.</p>
        {guestError && <p className={styles.error} role="alert">{guestError}</p>}
        <Button
          type="submit"
          variant="outline"
          className={styles.guestButton}
          disabled={isGuestPending}
        >
          {isGuestPending ? "Memproses..." : "Masuk sebagai tamu"}
        </Button>
      </form>
    </div>
  )
}
