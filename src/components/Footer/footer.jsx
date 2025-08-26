import React from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import style from "./footer.module.css";

const Footer = () => {
  const Company = [
    { id: 1, label: "About", link: "#" },
    { id: 2, label: "Services", link: "#" },
    { id: 3, label: "Refund Policy", link: "#" },
    { id: 4, label: "How It Works", link: "#" },
  ];

  const Help = [
    { id: 1, label: "Customer Support", link: "#" },
    { id: 2, label: "Terms & Conditions", link: "#" },
    { id: 3, label: "Privacy Policy", link: "#" },
    { id: 4, label: "FAQs", link: "#" },
  ];

  const UsefulLinks = [
    { id: 1, label: "Car selling in Dubai", link: "#" },
    { id: 2, label: "Car selling in Abu Dhabi", link: "#" },
  ];

  const socialLinks = [
    { id: 1, icon: <FaFacebookF />, link: "https://facebook.com" },
    { id: 2, icon: <FaXTwitter />, link: "https://twitter.com" },
    { id: 3, icon: <FaYoutube />, link: "https://youtube.com" },
    { id: 4, icon: <FaInstagram />, link: "https://instagram.com" },
  ];

  const renderLinks = (title, items) => (
    <section className={style.linkSection}>
      <h1>{title}</h1>
      <ul>
        {items.map(({ id, label, link }) => (
          <li key={id}>
            <a href={link}>{label}</a>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <footer className={style.footer}>
      {/* Logo + Description */}
      <section className={style.logoSection}>
        <Image
          src="/NavAssets/PitStopLog.webp"
          alt="PitStop Logo"
          width={161}
          height={42}
          className={style.logo}
        />
        <p className={style.tagline}>
          Your one-stop destination for all things automotive! Rent, buy,
          sell cars, find spare parts, and connect with top garages—all in
          one place.
        </p>
      </section>

      {/* Links */}
    

      {/* Social + App Download */}
      <div className={style.bottomSection}>
        <div className={style.socialIcons}>
          {socialLinks.map(({ id, icon, link }) => (
            <a key={id} href={link} target="_blank" rel="noreferrer">
              {icon}
            </a>
          ))}
        </div>

        <div className={style.appDownload}>
          <span className={style.downloadText}>DOWNLOAD PITSTOP APP</span>

          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noreferrer"
            className={style.appleBadge}
          >
            <FaApple className={style.appleIcon} />
            <div className={style.appleText}>
              <span className={style.small}>Get it on</span>
              <span className={style.big}>App Store</span>
            </div>
          </a>

          <a
            href="https://play.google.com"
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src="/NavAssets/playstore.png"
              alt="Get it on Google Play"
              width={120}
              height={40}
              className={style.storeBadge}
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
