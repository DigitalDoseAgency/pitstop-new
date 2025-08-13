import React from 'react'
import Image from 'next/image';
import { FaFacebookF, FaXTwitter, FaYoutube, FaInstagram } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import style from './footer.module.css'

const footer = () => {

  const Company = [
    {
      id: 1,
      list: <>About</>,
      link: ""
    },
    {
      id: 2,
      list: <>Services</>,
      link: ""
    },
    {
      id: 3,
      list: <>Refund&nbsp;Policy</>,
      link: ""
    },
    {
      id: 4,
      list: <>How&nbsp;It&nbsp;Works</>,
      link: ""
    },
  ];
  const Help = [
    {
      id: 1,
      list: <>Customer&nbsp;Support</>,
      link: ""
    },
    {
      id: 2,
      list: <>Terms&nbsp;&amp;&nbsp;Conditions</>,
      link: ""
    },
    {
      id: 3,
      list: <>Privacy&nbsp;Policy</>,
      link: ""
    },
    {
      id: 4,
      list: <>FAQs</>,
      link: ""
    },
  ];
  const USefulLinks = [
    {
      id: 1,
      list: <>Car&nbsp;selling&nbsp;in&nbsp;Dubai</>,
      link: ""
    },
    {
      id: 2,
      list: <>Car&nbsp;selling&nbsp;in&nbsp;Abu&nbsp;Dhabi</>,
      link: ""
    },
  ];


  const socialLinks = [
    {
      id: 1,
      icon: <FaFacebookF />,
      link: "https://facebook.com",
    },
    {
      id: 2,
      icon: <FaXTwitter />,
      link: "https://twitter.com",
    },
    {
      id: 3,
      icon: <FaYoutube />,
      link: "https://youtube.com",
    },
    {
      id: 4,
      icon: <FaInstagram />,
      link: "https://instagram.com",
    },
  ];


  return (
    <>

      <footer className={style.DesktopFooter}>
        <div className={style.upperSection}>

          <section className={style.LogoSection}>
            <Image src="/NavAssets/PitStopLog.webp" alt="Logo" width={161} height={42} className={style.logo} />
            <p>
              "Your one-stop destination for all things automotive! Rent, buy, sell cars, find spare parts, and connect with top garages—all in one place. Experience seamless car services with trusted dealers and hassle-free transactions!"
            </p>
          </section>


          <section className={style.componySection}>
            <h1>Company</h1>
            <ul>
              {Company.map((item) => (
                <li key={item.id}>
                  <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                    {item.list}
                  </a>
                </li>
              ))}
            </ul>
          </section>



          <section className={style.componySection}>
            <h1>Help</h1>
            <ul>
              {Help.map((item) => (
                <li key={item.id}>
                  <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                    {item.list}
                  </a>
                </li>
              ))}
            </ul>
          </section>



          <section className={style.componySection}>
            <h1>Useful Links</h1>
            <ul>
              {USefulLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                    {item.list}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        
        <div className={style.belowSection}>
          <div className={style.socialIcons}>
            {socialLinks.map(({ id, icon, link }) => (
              <a key={id} href={link} target="_blank" rel="noopener noreferrer">
                {icon}
              </a>
            ))}
          </div>


          <div className={style.appDownload}>
            <span className={style.downloadText}>DOWNLOAD PITSTOP APP</span>

            {/* Apple Store Button */}
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className={style.appleBadge}
            >
              <FaApple className={style.appleIcon} />
              <div className={style.appleText}>
                <span className={style.small}>Get it on</span>
                <span className={style.big}>App Store</span>
              </div>
            </a>

            {/* Google Play Badge (image) */}
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/NavAssets/playstore.png"
                alt="Get it on Google Play"
                className={style.storeBadge}
              />
            </a>
          </div>

        </div>
      </footer>
      <footer className={style.mobileFooter}>
        <section className={style.LogoSection}>
          <Image src="/NavAssets/PitStopLog.webp" alt="Logo" width={161} height={42} className={style.logo} />
          <p>
            |   Find. Fix. Drive.
          </p>
        </section>

        <div className={style.companyAndUseFul}>
          <section className={style.componySection}>
            <h1>Company</h1>
            <ul>
              {Company.map((item) => (
                <li key={item.id}>
                  <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                    {item.list}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className={style.componySection}>
            <h1>Useful Links</h1>
            <ul>
              {USefulLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                    {item.list}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className={style.HelpSection}>
          <h1>Help</h1>
          <ul>
            {Help.map((item) => (
              <li key={item.id}>
                <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                  {item.list}
                </a>
              </li>
            ))}
          </ul>
        </section>


        <div className={style.belowSection}>
          <div className={style.socialIcons}>
            {socialLinks.map(({ id, icon, link }) => (
              <a key={id} href={link} target="_blank" rel="noopener noreferrer">
                {icon}
              </a>
            ))}
          </div>


          <span className={style.downloadText}>DOWNLOAD PITSTOP APP</span>
          <div className={style.appDownload}>

            {/* Apple Store Button */}
            <span>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className={style.appleBadge}
              >
                <FaApple className={style.appleIcon} />
                <div className={style.appleText}>
                  <span className={style.small}>Get it on</span>
                  <span className={style.big}>App Store</span>
                </div>
              </a>

              {/* Google Play Badge (image) */}
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/NavAssets/playstore.png"
                  alt="Get it on Google Play"
                  className={style.storeBadge}
                />
              </a>
            </span>
          </div>

        </div>

      </footer>
    </>

  )
}

export default footer
