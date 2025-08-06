'use client'
import BuyAndSellCard from '@/components/ResuableCards/BuyAndSellCard/BuyAndSellCard'
import RentCard from '@/components/ResuableCards/RentCard/RentCard'
import SparePartsCard from '@/components/ResuableCards/SparePartsCard/SparePartsCard'

import style from './testCards.module.css'

import React from 'react'

const CardShow = () => {
    return (
        <div className={style.testCards}>
            <BuyAndSellCard />
            <RentCard />
            <SparePartsCard />
        </div>
    )
}

export default CardShow
