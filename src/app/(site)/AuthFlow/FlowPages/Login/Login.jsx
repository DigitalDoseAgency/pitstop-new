'use client';
import React from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { RxCrossCircled } from "react-icons/rx";
import { FaGoogle, FaApple } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/navigation";

import style from './login.module.css';

const Login = ({ onClose, onNext }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    // Call onNext to move to the verification step
    onNext();
  };

  const router = useRouter();
  const goToPage = () => {
    router.push("/Registration");
    onClose()
  };
  return (
    <div className={style.overlay}>
      <div className={style.loginPopUp}>
        <section className={style.formImg}>
          <Image
            src="/AuthAssets/image 177.png"
            alt="Login Car Visual"
            fill
            className={style.formMainImg}
          />
          <Image src='/AuthAssets/Pitstop Logo Variations - Black Logo For PNGs-04 1.png' alt="Login Car Visual" width={201} height={77} className={style.loginLogo} />
        </section>

        <section className={style.form}>
          <div className={style.formContainer}>
            <span className={style.formHeading}>
              <h1>Log In to Continue</h1>
              <RxCrossCircled className={style.closeIcon} onClick={onClose} />
            </span>

            <form className={style.loginForm} onSubmit={handleSubmit(onSubmit)}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Dinesh Pawar"
                {...register("name", { required: true })}
              />
              {errors.name && <span className={style.error}>Name is required</span>}

              <label>Mobile Number or Email ID</label>
              <input
                type="text"
                placeholder="Phone or email "
                {...register("contact", {
                  required: true,
                  validate: (value) => {
                    const mobileRegex = /^[6-9]\d{9}$/;
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return mobileRegex.test(value) || emailRegex.test(value);
                  },
                })}
              />
              {errors.contact && (
                <span className={style.error}><p>Enter a valid mobile number or email ID</p></span>
              )}

              <div className={style.checkboxContainer}>
                <div className={style.checkboxLabel}>
                  <MdOutlineEmail size={35} color="#374151" />
                  <div>
                    <p><strong>Get instant updates</strong></p>
                    <p>from PITSTOP on your Email</p>
                  </div>
                </div>
                <input type="checkbox" id="updates" />
              </div>

              <button type="submit" className={style.otpBtn}>GET OTP</button>

              <div className={style.divider}>
                <span>OR</span>
              </div>

              <div className={style.oauthButtons}>
                <button type="button" className={style.google}><FcGoogle className={style.authIcons} /> <h2>Google</h2></button>
                <button type="button" className={style.apple}><FaApple className={style.authIconsApple} /> <h2>Apple</h2></button>
              </div>

              <div className={style.registerText}>
                Don’t have an account? <span onClick={goToPage} >Register</span>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
