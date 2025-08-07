'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaCheckCircle } from 'react-icons/fa';
import Image from 'next/image';
import style from './successful.module.css';

const Successful = ({ onClose }) => {
  return (
    <div className={style.overlay}>
      <motion.div
        className={style.loginPopUp}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 10 }}
      >
        <div className={style.SuccessfulContainer}>
          <Image
            src='/AuthAssets/Pitstop Logo Variations - Black Logo For PNGs-04 1.png'
            width={201}
            height={77}
            className={style.SuccessfulLogo}
            alt='Logo'
          />

          <motion.div
            className={style.successBadge}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <FaCheckCircle className={style.checkIcon} />
            <p className={style.successText}>Verified Successfully</p>
          </motion.div>

          <motion.div
            className={style.carIconWrapper}
            initial={{ x: -200 }}
            animate={{ x: 0 }}
            transition={{ delay: 0.6, duration: 1.2, type: 'spring' }}
          >
            <FaCar className={style.carIcon} />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Successful;
