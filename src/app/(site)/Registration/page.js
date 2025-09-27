'use client'

import { Suspense } from 'react'
import Register from "./Register"
import Loader from '../../loader'

export default function Page() {
  return (
    <Suspense fallback={<Loader/>}>
      <Register />
    </Suspense>
  )
}
