'use client'
import React from 'react'
import styles from './howItWorks.module.css'
import Image from 'next/image'
import searchAndFilter from './assets/searchAndFilter.svg'
import viewAndCompare from './assets/viewAndCompare.svg'
import contactSeller from './assets/contactSeller.svg'
import calender from './assets/calender.svg'
import compareDeal from './assets/compareDeal.svg'
import vaadin from './assets/vaadin_modal-list.svg'
import recive from './assets/recive.svg'
import Group from './assets/Group.svg'
import Vector from './assets/Vector.svg'

const HowItWorks = () => {
  return (
    <>
      <div className={styles["how-it-works-section"]}>
        <h1 className={styles['how-it-works-heading']}>How It <span style={{ color: "#F4B520" }}>Works</span></h1>
        <h2>For Buyers</h2>
        <div className={styles["for-buyers"]}>
          <div>
            <Image src={searchAndFilter} alt="searchAndFilter" width={60} height={60} />
            <h3>Search & Filter</h3>
            <p>Narrow down your options </p>
            <p>with advanced search tools.</p>
          </div>
          <div>
            <Image src={viewAndCompare} alt="viewAndCompare" width={60} height={60} />
            <h3>View & Compare </h3>
            <p>Compare multiple listings to</p>
            <p>make an informed decision</p>
          </div>
          <div>
            <Image src={contactSeller} alt="contactSeller" width={60} height={60} />
            <h3>Contact Seller</h3>
            <p>Get in touch with sellers </p>
            <p>instantly</p>
          </div>
          <div>
            <Image src={calender} alt="calender" width={60} height={60} />
            <h3>Schedule Viewing</h3>
            <p>Book a test drive at </p>
            <p>your convenience.</p>
          </div>
          <div>
            <Image src={compareDeal} alt="compareDeal" width={60} height={60} />
            <h3>Complete the Deal</h3>
            <p>Seal the deal with </p>
            <p>a smooth transaction.</p>
          </div>
        </div>

        <h2>For Sellers</h2>

        <div className={styles["for-sellers"]}>
          <div>
            <Image src={vaadin} alt="vaadin" width={60} height={60} />
            <h3>List Your Vehicle</h3>
            <p>Create a listing and </p>
            <p>reach potential buyers.</p>
          </div>
          <div>
            <Image src={recive} alt="recive" width={60} height={60} />
            <h3>Receive Inquires</h3>
            <p>Get instant buyer interest </p>
            <p>and offers.</p>
          </div>
          <div>
            <Image src={Group} alt="Group" width={60} height={60} />
            <h3>Chat & Negotiate</h3>
            <p>Communicate directly to </p>
            <p>close the best deal.</p>
          </div>
          <div>
            <Image src={Vector} alt="Vector" width={60} height={60} />
            <h3>Finalize the Sale</h3>
            <p>Complete the transaction </p>
            <p>with ease.</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default HowItWorks