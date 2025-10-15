'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from './VerifywithOTP.module.css'

export default function VerifywithOTP({ onVerify = (otp) => { }, onCancel, onContinue }) {
  const length = 6
  const [values, setValues] = useState(Array(length).fill(''))
  const inputsRef = useRef([])
  const [timer, setTimer] = useState(30)
  const [resendDisabled, setResendDisabled] = useState(true)
  const timerRef = useRef(null)

  useEffect(() => {
    startTimer()
    // autofocus first input on mount
    setTimeout(() => inputsRef.current[0]?.focus(), 50)
    return () => clearInterval(timerRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function startTimer() {
    clearInterval(timerRef.current)
    setTimer(30)
    setResendDisabled(true)
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setResendDisabled(false)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  const handleChange = (index, e) => {
    const raw = e.target.value.replace(/\D/g, '') // digits only
    if (!raw) {
      updateValue(index, '')
      return
    }
    // take only first digit typed
    const digit = raw[0]
    updateValue(index, digit)
    // move focus next
    const next = index + 1
    if (next < length) inputsRef.current[next]?.focus()
  }

  const updateValue = (index, digit) => {
    setValues((prev) => {
      const copy = [...prev]
      copy[index] = digit
      return copy
    })
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (values[index]) {
        // clear current
        updateValue(index, '')
        return
      }
      // if empty, move to prev
      const prev = index - 1
      if (prev >= 0) {
        updateValue(prev, '')
        inputsRef.current[prev]?.focus()
      }
    } else if (e.key === 'ArrowLeft') {
      const prev = index - 1
      if (prev >= 0) inputsRef.current[prev]?.focus()
    } else if (e.key === 'ArrowRight') {
      const next = index + 1
      if (next < length) inputsRef.current[next]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '')
    if (!pasted) return
    const chars = pasted.split('').slice(0, length)
    const newVals = Array(length).fill('')
    chars.forEach((c, i) => (newVals[i] = c))
    setValues(newVals)
    // focus next empty or last
    const nextIndex = chars.length >= length ? length - 1 : chars.length
    setTimeout(() => inputsRef.current[nextIndex]?.focus(), 0)
  }

  const joined = values.join('')
  const canVerify = joined.length === length

  const handleResend = () => {
    // call resend API here if needed
    setValues(Array(length).fill(''))
    startTimer()
    setTimeout(() => inputsRef.current[0]?.focus(), 50)
  }

  const handleVerify = () => {
    if (canVerify) {
      onVerify(joined)   // passes the OTP up
      if (onContinue) {
        onContinue()     // move to next step/tab
      }
    }
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Verify with OTP</h2>
      <p className={styles.subtitle}>
        We’ve sent a 6–digit OTP to your registered mobile number (XXXX 5678) and email (sourabh*@gmail.com). Please enter it below to continue.
      </p>

      <div className={styles.otpWrapper}>
        <div
          className={styles.otpContainer}
          onPaste={handlePaste}
          role="group"
          aria-label="OTP input"
        >
          {values.map((val, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              inputMode="numeric"
              pattern="\d*"
              maxLength={1}
              value={val}
              onChange={(e) => handleChange(i, e)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className={styles.otpInput}
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <p className={styles.resend}>
        Didn’t receive OTP?{' '}
        <button
          type="button"
          className={styles.resendLink}
          onClick={handleResend}
          disabled={resendDisabled}
        >
          {resendDisabled ? `Resend in ${timer}s` : 'Resend'}
        </button>
      </p>

      <div className={styles.actions}>
        <button type="button" className={`${styles.btn} ${styles.cancel}`} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles.verify}`}
          disabled={!canVerify}
          onClick={handleVerify}
        >
          Verify &amp; Withdraw
        </button>
      </div>
    </div>
  )
}
