'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import useRegistrationStore from "../../store/registrationStore"
import style from './register.module.css'

const Register = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = searchParams.get('type') // ✅ Extract query param

  const { registrationType, stepsConfig, setRegistrationType } = useRegistrationStore()
  const [selectedType, setSelectedType] = useState(registrationType || "")
  const types = Object.keys(stepsConfig)

  useEffect(() => {
    if (type) {
      console.log('Auto-selecting:', type);
      setSelectedType(type); // use as-is
      setRegistrationType(type);
    } else {
      // Clear selection if no type in query
      setSelectedType("");
      setRegistrationType("");
    }
  }, [type, setRegistrationType]);

  const handleNext = () => {
    if (!selectedType) return

    // Save selected type to store
    setRegistrationType(selectedType)

    // Redirect to its form flow page
    switch (selectedType) {
      case 'individual':
        router.push('/Registration/Types/INDIVIDUAL')
        break
      case 'business':
        router.push('/Registration/Types/BUSINESS')
        break
      case 'towpartner': // ✅ lowercase to match .toLowerCase() earlier
        router.push('/Registration/Types/TOWPARTNER')
        break
      default:
        break
    }
  }

  return (
    <main className={style.registerMainPage}>
      <div className={style.registerSection}>

        {/* Left Image Section */}
        <section className={style.imageSection}>
          <Image src='/RegisterAssets/Frame 2087327278.png' alt='formImg' width={250} height={350} className={style.registerImg} />
          <Image src='/RegisterAssets/unnamed (4) 1.png' alt='formImg' width={250} height={350} className={style.registerImgMobile} />
          <Image src='/RegisterAssets/Pitstop Logo Variations - Black Logo For PNGs-03 2.png' alt='formImg' width={180} height={150} className={style.logo} />
        </section>

        {/* Right Form Section */}
        <section className={style.registerAs}>
          <h1>How would you like to use <span className={style.pitstop}>Pitstop?</span></h1>
          <div className={style.container}>
            <label className={style.label}>REGISTER AS</label>
            <select
              className={style.select}
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="" disabled>TYPE</option>
              {types.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleNext} disabled={!selectedType}>
            NEXT
          </button>
        </section>
      </div>
    </main>
  )
}

export default Register
