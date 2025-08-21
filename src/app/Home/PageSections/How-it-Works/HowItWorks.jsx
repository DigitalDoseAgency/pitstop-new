'use client';
import React from 'react';
import style from './howItWorks.module.css';

const HowItWorks = () => {
  const cardsData = [
    {
      id: '01',
      title: 'Search spare parts or cars, bike',
      description: 'Easily find the right parts, vehicles, or rentals for your needs.',
    },
    {
      id: '02',
      title: 'Select Services You Need',
      description:
        'Browse through inspection, garage services, and towing services based on your location and preferences.',
    },
    {
      id: '03',
      title: 'Book or Buy Instantly',
      description: 'Choose from a variety of options and book services or buy parts in just a few clicks.',
    },
    {
      id: '04',
      title: 'Track Your Request',
      description: 'Once your request is confirmed, track the progress of your service in real-time.',
    },
  ];

  return (
    <section className={style.howItWorksSection}>
      <h1 className={style.heading}>
        <span className={style.HowItWorksTextBtn}>
          How It
        </span>
        <span className={style.yellow}> Works</span>

      </h1>
      <div className={style.gridContainer}>
        {cardsData.map((card) => (
          <div key={card.id} className={style.cardBox}>
            <div className={style.cardContent}>
              <span className={style.cardId}>{card.id}</span>
              <div>
                <h1>{card.title}</h1>
                <h2>{card.description}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
