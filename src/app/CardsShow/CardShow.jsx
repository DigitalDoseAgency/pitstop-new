'use client'
import BuyAndSellCard from '@/components/ResuableCards/BuyAndSellCard/BuyAndSellCard'
import RentCard from '@/components/ResuableCards/RentCard/RentCard'
import style from './testCards.module.css'

import React from 'react'

const CardShow = () => {
    return (
        <div className={style.testCards}>
            <BuyAndSellCard />
            <RentCard />
        </div>
    )
}

export default CardShow
