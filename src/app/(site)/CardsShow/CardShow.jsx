'use client'
import BuyAndSellCard from '@/components/ResuableCards/BuyAndSellCard/BuyAndSellCard'
import RentCard from '@/components/ResuableCards/RentCard/RentCard'
import SparePartsCard from '@/components/ResuableCards/SparePartsCard/SparePartsCard'

import style from './testCards.module.css'

import React from 'react'
import ProgressBar from '../Registration/components/ProgessBar/ProgressBar'
import EstimatePrice from '../BuyAndSell/FormFlow/EstimatePrice'

const CardShow = () => {
    return (
        <div className={style.testCards}>
            {/* <BuyAndSellCard />
            <RentCard />
            <ProgressBar /> */}
            {/* <SparePartsCard /> */}
           
        </div>
    )
}

export default CardShow
