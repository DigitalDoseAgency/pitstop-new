"use client";

import { useState } from 'react';
import Image from 'next/image'; // Import the Image component
import { FaSearch, FaPlus, FaMinus } from 'react-icons/fa';
import styles from './faqs.module.css';

// FAQ data organized by category
const allFaqs = {
  "Buy/Sell": [
    {
      question: "How do I list a vehicle for sale?",
      answer: "To list a vehicle, navigate to the 'Buy/Sell' section, click on 'List Your Vehicle', and follow the prompts to add details, photos, and your asking price."
    },
    {
      question: "What are the fees for selling a vehicle?s",
      answer: "We offer different plans for sellers. You can find detailed information on our pricing page, which outlines fees for basic, featured, and premium listings."
    },
    {
      question: "How can I verify a seller's information?",
      answer: "Our platform provides verified badges for sellers who have completed our identity and vehicle checks. We also recommend communicating directly with sellers and arranging to inspect the vehicle in person."
    },
    {
      question: "What is the process for buying a vehicle?",
      answer: "Once you find a vehicle you like, you can contact the seller directly through our platform. We recommend arranging a test drive and inspection before finalizing the purchase."
    },
    {
      question: "Can I negotiate the price with a seller?",
      answer: "Yes, you can directly communicate with the seller through our messaging system to negotiate the price and other terms of the sale."
    },
    {
      question: "How do I report a fraudulent listing?",
      answer: "If you suspect a fraudulent listing, please use the 'Report' button on the vehicle's page. Our team will investigate and take appropriate action immediately."
    },
    {
      question: "Is there a safe way to handle payments?",
      answer: "We recommend using secure payment methods and not sharing personal financial information. Our platform offers a secure payment option for your peace of mind."
    },
    {
      question: "What documents are required to transfer ownership?",
      answer: "The required documents vary by location but typically include the vehicle title, bill of sale, and proof of insurance. We provide a checklist to guide you through the process."
    }
  ],
  "Rental": [
    {
      question: "How can I rent a car or bike from your platform?",
      answer: "To rent a vehicle, simply browse our available listings, select the vehicle you want, and follow the on-screen instructions to complete the booking. You will need to provide a valid driver's license and payment information."
    },
    {
      question: "Can I rent a vehicle for long-term use?",
      answer: "Yes, we offer daily, weekly, and monthly rental plans based on your needs. Select the rental duration that suits you best during the booking process."
    },
    {
      question: "What are the requirements for renting a vehicle?",
      answer: "You must be at least 21 years old, possess a valid driver's license, and have a credit card in your name to rent a vehicle."
    },
    {
      question: "Is insurance included with the rental?",
      answer: "Basic insurance is included with every rental. You can also opt for additional coverage during the booking process for extra protection."
    },
    {
      question: "What if I need to cancel my reservation?",
      answer: "Cancellation policies vary by rental provider. You can find the specific policy for your reservation in the booking details and can cancel directly from your account page."
    },
    {
      question: "What happens if I return the vehicle late?",
      answer: "Late returns may incur additional fees. Please contact the rental provider as soon as possible if you anticipate a delay to discuss options."
    },
    {
      question: "Can I add an extra driver to my rental agreement?",
      answer: "Yes, you can usually add an extra driver for an additional fee. The extra driver must meet the same age and license requirements as the primary driver."
    },
    {
      question: "What should I do in case of a breakdown or accident?",
      answer: "In the event of a breakdown or accident, please contact our 24/7 roadside assistance or the rental provider's emergency number immediately. Instructions are provided in your rental agreement."
    }
  ],
  "Spare Parts": [
    {
      question: "How do I find the right spare parts for my vehicle?",
      answer: "You can use our search bar and filters to find parts by vehicle make, model, year, and part type. Our system will show you compatible parts from verified sellers."
    },
    {
      question: "How can I check the authenticity of a spare part?",
      answer: "We work with trusted suppliers and sellers to ensure authenticity. Look for product descriptions and seller ratings. You can also ask the seller for additional information or photos."
    },
    {
      question: "What is the return policy for spare parts?",
      answer: "Our return policy for spare parts is subject to the individual seller's terms. Please check the specific return policy on the product page before making a purchase."
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping times vary depending on the seller's location and your delivery address. Estimated delivery times are provided on the product page before you place an order."
    },
    {
      question: "What if the part doesn't fit my vehicle?",
      answer: "Please double-check the part's compatibility with your vehicle's specifications before purchasing. If there is a discrepancy and the part is not as described, you may be eligible for a return or exchange based on the seller's policy."
    },
    {
      question: "Can I get assistance with installation?",
      answer: "While we do not provide installation services directly, we can help you find a local garage from our list of trusted service providers who can assist you with the installation."
    },
    {
      question: "Are used parts available for purchase?",
      answer: "Yes, our platform features both new and used spare parts. You can use the search filters to specify your preference for 'New' or 'Used' parts."
    },
    {
      question: "What payment methods are accepted for spare parts?",
      answer: "We accept all major credit cards, debit cards, and secure online payment methods. You can choose your preferred option at checkout."
    }
  ],
  "Services": [
    {
      question: "How do I book a vehicle service?",
      answer: "To book a service, go to the 'Services' section, choose the type of service you need, select a service provider, and schedule an appointment at your convenience."
    },
    {
      question: "Can I get a quote for a service before booking?",
      answer: "Yes, many of our service providers offer free quotes. You can request a quote directly from the service provider's page after describing your needs."
    },
    {
      question: "What types of services are available?",
      answer: "We offer a wide range of services, including routine maintenance, repairs, detailing, and more. You can browse our full list of services on the 'Services' page."
    },
    {
      question: "How can I review a service provider?",
      answer: "After your service is complete, you will receive an email with a link to leave a review. Your feedback helps other users and the service providers improve their quality."
    },
    {
      question: "Are the service providers certified?",
      answer: "We partner with certified and verified service providers to ensure high-quality service. You can see their certifications and ratings on their individual profile pages."
    },
    {
      question: "What is the cancellation policy for a service booking?",
      answer: "Cancellation policies are set by each service provider. Please check the specific policy on the provider's booking page before confirming your appointment."
    },
    {
      question: "Can I get an online consultation?",
      answer: "Some of our service providers offer online consultations. You can check their profile page or contact them directly to see if this option is available."
    }
  ],
  "Garage Services": [
    {
      question: "How can I find a reliable garage near me?",
      answer: "Our platform uses your location to show you a list of nearby garages with user ratings and reviews, helping you choose a trusted and convenient option."
    },
    {
      question: "What payment methods are accepted at the garages?",
      answer: "Most garages accept various payment methods, including credit cards, debit cards, and online payments. You can check the accepted payment methods on the garage's profile page."
    },
    {
      question: "Do I need to book an appointment for a garage service?",
      answer: "We highly recommend booking an appointment to ensure the garage can accommodate you and that a mechanic is available to work on your vehicle."
    },
    {
      question: "Can I see the price list for services?",
      answer: "Yes, most garages provide a detailed price list for their common services on their profile page. For custom jobs, you can request a quote."
    },
    {
      question: "What are the operating hours of the garages?",
      answer: "You can view the operating hours of each garage on its profile page. We also recommend calling ahead to confirm their availability."
    },
    {
      question: "What if I'm not satisfied with the service?",
      answer: "If you are not satisfied with the service, please contact the garage directly to resolve the issue. You can also leave a detailed review to share your experience with other users."
    },
    {
      question: "Do garages offer a warranty on their services?",
      answer: "Many garages offer a warranty on their parts and labor. The specifics of the warranty will be outlined by the garage before the work begins."
    },
    {
      question: "Is there a mobile mechanic service available?",
      answer: "Some garages may offer a mobile mechanic service. You can use our search filters to find garages that provide this service in your area."
    }
  ],
  "Towing Services": [
    {
      question: "How do I request a towing service?",
      answer: "In an emergency, click the 'Tow' button on our homepage. Our system will use your location to connect you with the nearest available towing service."
    },
    {
      question: "How is the towing price calculated?",
      answer: "Towing prices are generally based on the distance towed, vehicle type, and time of day. You will receive an estimated quote before confirming the service."
    },
    {
      question: "What information should I provide when requesting a tow?",
      answer: "Please provide your exact location, a description of your vehicle, the reason for the tow, and the destination address. This helps the towing service assist you quickly and efficiently."
    },
    {
      question: "How long will it take for the tow truck to arrive?",
      answer: "Arrival times vary depending on your location, traffic, and the availability of tow trucks. You will receive an estimated time of arrival when you confirm the service."
    },
    {
      question: "What if my vehicle is located in a hard-to-reach area?",
      answer: "Our towing partners are equipped to handle a variety of situations. Please provide as many details as possible about your location when you make the request to ensure they send the right equipment."
    },
    {
      question: "Can I request a tow to a specific garage?",
      answer: "Yes, you can specify the destination address for your tow, whether it's your home, a specific garage, or any other location."
    },
    {
      question: "What if I don't know the exact address?",
      answer: "You can use your phone's GPS to share your live location with the towing service. Our system also allows you to pin your location on a map for accuracy."
    }
  ],
};

const Faqs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeItem, setActiveItem] = useState("Buy/Sell");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const filterFaqs = (faqs) => {
    if (!searchTerm) {
      return faqs;
    }
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(lowercasedSearchTerm) ||
        faq.answer.toLowerCase().includes(lowercasedSearchTerm)
    );
  };

  const allCategories = [...Object.keys(allFaqs)];

  const handleItemClick = (item) => {
    setActiveItem(item);
    setOpenFaqIndex(null); // Close all FAQs when changing category
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  let filteredFaqs = filterFaqs(allFaqs[activeItem]);
  

  return (
    <div className={styles.buysellFeaturepage}>
      {/* Main Content */}
      <div className={styles.contentWrapper}>
        <header className={styles.headerContainer}>
          <div className={styles.faqTitleContainer}>
            <Image
              src="/HomeAssets/FAQs/headerBg.png"
              alt="Frequently Asked Questions Background"
              fill={true}
              className={styles.headerImage}
            />
            <h1 className={styles.frequentlyAskedQuestions}>
              Frequently Asked Questions
            </h1>
          </div>
          <p className={styles.findTheTopicsContainer}>
            Find the <span className={styles.topics}>topics</span> you need to get
            the help you're looking for
          </p>
          <div className={styles.mainContentSearchContainer}>
            <input
              type="text"
              className={styles.mainContentSearchInput}
              placeholder="Search for a question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className={styles.mainContentSearchIcon} />
          </div>
        </header>

        {/* Sidebar and FAQ List Container */}
        <div className={styles.sidebarAndFaqContainer}>
          {/* Left Sidebar Menu */}
          {/* Using inline styles to adjust the width of the sidebar and main content */}
          <aside className={styles.sidebar} style={{ flex: '0 0 20%' }}>
            <div className={styles.navLinks}>
              {allCategories.map((item) => (
                <div
                  key={item}
                  className={`${styles.navItem} ${activeItem === item ? styles.active : ""}`}
                  onClick={() => handleItemClick(item)}
                >
                  {item}
                </div>
              ))}
            </div>
          </aside>

          {/* Right Main Content Area */}
          <main className={styles.mainContent} style={{ flex: '0 0 80%' }}>
            <div className={styles.faqList}>
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div key={index} className={styles.faqItem}>
                    <div className={styles.faqQuestion} onClick={() => toggleFaq(index)}>
                      {openFaqIndex === index ? <FaMinus className={styles.faqIcon} /> : <FaPlus className={styles.faqIcon} />}
                      <b className={styles.text}>{faq.question}</b>
                    </div>
                    {openFaqIndex === index && (
                      <div className={styles.faqAnswer}>
                        <div className={styles.text3}>{faq.answer}</div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>No FAQs match your search.</div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Faqs;
