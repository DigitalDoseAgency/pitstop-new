'use client'
import React, { useRef } from 'react'
import { GoArrowRight } from "react-icons/go"
import { Icon } from '@iconify/react'
import { motion, useInView } from 'framer-motion'

import style from './oneStep.module.css'

const OneStep = () => {
    const iconProps = {
        width: "88",
        height: "88",
        style: { color: 'var(--color-primary)' },
    }

    const cardData = [
        {
            id: 1,
            heading: "Buy/ Sell",
            subHeading1: "Best in class,",
            subHeading2: "cars and bikes",
            icon: <Icon icon="material-symbols:car-tag-outline-sharp" {...iconProps} />,
        },
        {
            id: 2,
            heading: "Rent",
            subHeading1: "Best in class,",
            subHeading2: "cars and bikes",
            icon: <Icon icon="tabler:car-garage" {...iconProps} />,
        },
        {
            id: 3,
            heading: "Spare Parts",
            subHeading1: "Parts for all",
            subHeading2: "types of vehicles",
            icon: <Icon icon="icon-park-outline:baby-car-seat" {...iconProps} />,
        },
        {
            id: 4,
            heading: "Garage",
            subHeading1: "Best in class,",
            subHeading2: "cars and bikes",
            icon: <Icon icon="material-symbols:car-tag-outline-sharp" {...iconProps} />,
        },
        {
            id: 5,
            heading: "Tow Service",
            subHeading1: "Best in class,",
            subHeading2: "cars and bikes",
            icon: <Icon icon="hugeicons:tow-truck" {...iconProps} />,
        },
    ]

    return (
        <main className={style.oneStepSection}>
            <div className={style.blackBg}></div>
            <div className={style.whiteBg}></div>

            <div className={style.oneStepCards}>
                <section className={style.oneStepHeading}>
                    <h1>One–stop hub for all automotive needs in the UAE</h1>
                </section>

                <section className={style.cardsSection}>
                    {cardData.map((e, index) => {
                        const ref = useRef(null)
                        const isInView = useInView(ref, { once: true })

                        return (
                            <motion.div
                                ref={ref}
                                key={e.id}
                                className={style.hubCard}
                                initial={{ opacity: 0, y: 60 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    duration: 0.3,
                                    delay: index * 0.1,
                                    ease: 'easeOut'
                                }}
                            >
                                <div className={style.iconRow}>
                                    {e.icon}
                                    <GoArrowRight className={style.arrowIcon} />
                                </div>
                                <div className={style.textContent}>
                                    <h1>{e.heading}</h1>
                                    <h2>{e.subHeading1}</h2>
                                    <h2>{e.subHeading2}</h2>
                                </div>
                            </motion.div>
                        )
                    })}
                </section>
            </div>
        </main>
    )
}

export default OneStep
