'use client'
import React, { useState } from 'react'
import styles from './sortByComponent.module.css'

const SortByComponent = () => {

  const [selectedOption, setSelectedOption] = useState([]);

  const handleSelectedOptions = (value) => {
    if (selectedOption.includes(value)) {
      setSelectedOption(selectedOption.filter((v) => v !== value));
    }
    else {
      setSelectedOption([...selectedOption, value])
    }
  }

  const Filters = [
    {
      category: "Best Match",
      className: "best-match"
    },
    {
      category: "Verified Listings",
      className: "verified-listings"
    },
    {
      category: "Price",
      className: "Price-option",
      options: ["Low to High", "High to Low"]
    },
    {
      category: "Kms Driven",
      className: "kms-driven",
      options: ["Low to High", "High to Low"]
    },
    {
      category: "Year",
      className: "year",
      options: ["Newest", "Oldest"]
    }
  ]

  return (
    <>
      <div className={styles.sortByComponents}>
        <h2 className={styles['sortby-main-heading']}>Sort By</h2>
        {Filters.map((filter, index) =>
          <div key={index} >
            {filter.options ? (
              <div className={`${styles['sortBy-Filter']} ${styles[filter.className]}`}>
                <h1 className={styles['category-heading']}>{filter.category}</h1>
                {filter.options.map((option, i) => {
                  const value = `${filter.category}-${option}`;
                  return (
                    <div key={i} className={styles['filter-options']}>
                      <label className={styles['option-label']}>
                        <span className={styles['option-text']}>{option}</span>
                        <input 
                          type="radio"
                          name={filter.category}
                          value={value}
                          checked={selectedOption.includes(value)}
                          onChange={() => handleSelectedOptions(value)}
                          className={styles['option-input']}
                        />
                        <span className={styles['custom-radio']}></span>
                      </label>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className={`${styles['sortBy-Filter']} ${styles[filter.className]}`}>
                <label className={styles['single-option-label']}>
                  <span className={styles['category-text']}>{filter.category}</span>
                  <input 
                    type="radio"
                    name='single-options'
                    value={filter.category}
                    checked={selectedOption.includes(filter.category)}
                    onChange={() => handleSelectedOptions(filter.category)}
                    className={styles['single-option-input']}
                  />
                  <span className={styles['custom-radio']}></span>
                </label>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}

export default SortByComponent