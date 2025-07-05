import React from 'react'
import './howItWorks.css'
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

      <div className="how-it-works-section">
        <h1 className='how-it-works-heading'>How It <span style={{ color: "#F4B520" }}>Works</span></h1>
        <h2>For Buyers</h2>
        <div className="for-buyers">
          <div>
            <img src={searchAndFilter} alt="searchAndFilter" />
            <h3>Search & Filter</h3>
            <p>Narrow down your options </p>
            <p>with advanced search tools.</p>
          </div>
          <div>
            <img src={viewAndCompare} alt="viewAndCompare" />
            <h3>View & Compare </h3>
            <p>Compare multiple listings to</p>
            <p>make an informed decision</p>
          </div>
          <div>
            <img src={contactSeller} alt="contactSeller" />
            <h3>Contact Seller</h3>
            <p>Get in touch with sellers </p>
            <p>instantly</p>
          </div>
          <div>
            <img src={calender} alt="calender" />
            <h3>Schedule Viewing</h3>
            <p>Book a test drive at </p>
            <p>your convenience.</p>
          </div>
          <div>
            <img src={compareDeal} alt="compareDeal" />
            <h3>Complete the Deal</h3>
            <p>Seal the deal with </p>
            <p>a smooth transaction.</p>
          </div>
        </div>


        <h2>For Sellers</h2>

        <div className="for-sellers">
          <div>
            <img src={vaadin} alt="vaadin" />
            <h3>List Your Vehicle</h3>
            <p>Create a listing and </p>
            <p>reach potential buyers.</p>

          </div>
          <div>
            <img src={recive} alt="recive" />
            <h3>Receive Inquires</h3>
            <p>Get instant buyer interest </p>
            <p>and offers.</p>
          </div>
          <div>
            <img src={Group} alt="Group" />
            <h3>Chat & Negotiate</h3>
            <p>Communicate directly to </p>
            <p>close the best deal.</p>
          </div>
          <div>
            <img src={Vector} alt="Vector" />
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
