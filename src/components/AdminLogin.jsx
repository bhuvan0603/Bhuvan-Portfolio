
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const ADMIN_EMAIL = 'bhuvanendracherukuri365@gmail.com'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState(ADMIN_EMAIL)
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const sendOtp = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    const normalizedEmail = email.trim().toLowerCase()

    if (normalizedEmail !== ADMIN_EMAIL) {
      setError('This email address is not authorized to access the admin dashboard.')
      return
    }

    setLoading(true)

    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: normalizedEmail,
        options: {
          shouldCreateUser: false,
        },
      })

      if (otpError) throw otpError

      setOtpSent(true)
      setMessage('A one-time code has been sent to your admin email address.')
    } catch (err) {
      setError(err.message || 'Unable to send the login code. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const verifyOtp = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter the 6-digit code from your email.')
      return
    }

    setLoading(true)

    try {
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: otp.trim(),
        type: 'email',
      })

      if (verifyError) throw verifyError

      if (data.user?.email?.toLowerCase() !== ADMIN_EMAIL) {
        await supabase.auth.signOut()
        throw new Error('This account is not authorized to access the admin dashboard.')
      }

      onLogin?.(data.session)
    } catch (err) {
      setError(err.message || 'Code verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#101010] text-[#f5f1e8] flex items-center justify-center px-5 py-12">
      <section className="w-full max-w-md border border-[#ffffff24] bg-[#181818] p-8 sm:p-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#b7a889]">
          Private access
        </p>

        <h1 className="text-4xl font-normal">
          Admin <span className="italic">Login</span>
        </h1>

        <p className="mt-4 text-sm leading-6 text-[#b9b5ad]">
          Sign in to manage your portfolio, projects, certificates and resume.
          This area is restricted to the portfolio owner.
        </p>

        {!otpSent ? (
          <form onSubmit={sendOtp} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm">
                Admin email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                className="w-full border border-[#ffffff30] bg-[#101010] px-4 py-3 text-sm text-white outline-none focus:border-[#b7a889]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#d6c4a1] px-5 py-3 text-sm font-semibold text-[#17130d] transition hover:bg-[#ead8b5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending code...' : 'Send login code'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-otp" className="mb-2 block text-sm">
                Six-digit verification code
              </label>
              <input
                id="admin-otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder="000000"
                required
                className="w-full border border-[#ffffff30] bg-[#101010] px-4 py-3 text-center text-xl tracking-[0.5em] text-white outline-none focus:border-[#b7a889]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#d6c4a1] px-5 py-3 text-sm font-semibold text-[#17130d] transition hover:bg-[#ead8b5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify and sign in'}
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setOtpSent(false)
                setOtp('')
                setMessage('')
                setError('')
              }}
              className="w-full py-2 text-sm text-[#b7a889] hover:text-white"
            >
              Change email address
            </button>
          </form>
        )}

        {message && (
          <p role="status" className="mt-5 text-sm text-[#a8d5ad]">
            {message}
          </p>
        )}

        {error && (
          <p role="alert" className="mt-5 text-sm text-[#f0a6a6]">
            {error}
          </p>
        )}

        <p className="mt-8 border-t border-[#ffffff20] pt-5 text-xs leading-5 text-[#85817a]">
          Private administrator access. Portfolio visitors do not need to sign in.
        </p>
      </section>
    </main>
  )
}
