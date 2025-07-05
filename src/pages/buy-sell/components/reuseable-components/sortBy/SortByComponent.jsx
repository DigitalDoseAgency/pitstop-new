import React, { useState } from 'react'
import './sortByComponent.css'

const SortByComponent = () => {

  const [selectedOption, setSelectedOption] = useState([]);

  const handleSelectedOptions = (value) => {
    if (selectedOption.includes(value)) {
      setSelectedOption(selectedOption.filter((v) => v !== value));
    }
    else {
      setSelectedOption([...selectedOption, value])
    }
    // console.log(selectedOption);

  }
  const Filters = [
    {
      category: " Best Match",
      className: "best-match"
    },
    {
      category: " Recently Added",
      className: "recently-added"
    },
    {
      category: " Price",
      className: "Price-option",
      options: ["Low to High", "High to Low"]
    },
    {
      category: " Kms Driven",
      className: "kms-driven",
      options: ["Low to High", "High to Low"]
    },
    {
      category: " Rating",
      className: "rating",
      options: ["Low to High", "High to Low"]

    }
  ]
  return (
    <>
      <div className="sortByComponents">
        <h2 className='sortby-main-heading'>Sort By</h2>
        {Filters.map((filter, index) =>
          <div key={index} >

            {filter.options ? (<div className={`sortBy-Filter ${filter.className}`}>
              <h1>{filter.category}</h1>

              {filter.options.map((option, i) => {
                const value = `${filter.category}-${option}`;
                return (
                  <span className='filter-options'>
                    <h3 key={i} >{option}</h3>
                    <input type="checkbox"
                      name={filter.category}
                      value={value}
                      checked={selectedOption.includes(value)}
                      onChange={() => handleSelectedOptions(value)}
                    />
                  </span>
                )
              })}
            </div>) : (

              <div className={`sortBy-Filter ${filter.className}`}>
                <h1>{filter.category}</h1>
                <input type="checkbox"
                  name='single-options'
                  value={filter.category}
                  checked={selectedOption.includes(filter.category)}
                  onChange={() => handleSelectedOptions(filter.category)}
                />
              </div>)}
          </div>
        )}

      </div>
    </>
  )
}

export default SortByComponent
