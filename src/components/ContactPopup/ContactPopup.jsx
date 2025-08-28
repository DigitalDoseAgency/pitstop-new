import React from "react";
import styles from "./ContactPopup.module.css";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const ContactPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>

        <h2 className={styles.title}>Contact us</h2>
        <p className={styles.subtitle}>
          Anything on your mind? just reach out! <br />
          Pitstop support team is available 9am to 9 pm <br />
          Mon – Sun
        </p>

        <div className={styles.inputBox}>
          <FaEnvelope className={styles.icon} />
          <input type="email" value="Dinegfy@gmail.com" readOnly />
        </div>

        <div className={styles.inputBox}>
          <FaPhoneAlt className={styles.icon} />
          <input type="text" value="85859658545" readOnly />
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
