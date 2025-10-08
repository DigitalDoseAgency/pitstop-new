'use client'
import { useState } from 'react'
import BankAccountDetails from './Tabs/BankAccountDetails/BankAccountDetails'
import Earnings from './Tabs/Earnings/Earnings'
import Spending from './Tabs/Spending/Spending'
import styles from './wallet.module.css'

export default function Page() {
    const [currentTab, setCurrentTab] = useState(1)

    const tabs = [
        { id: 1, label: 'Bank Account Details' },
        { id: 2, label: 'Earnings' },
        { id: 3, label: 'Spendings' },
    ]

    return (    
        <div className={styles.container}>
            <h1>Wallet</h1>

            <div className={styles.tabs}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setCurrentTab(tab.id)}
                        className={`${styles.tabButton} ${currentTab === tab.id ? styles.activeTab : ''}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div>
                {currentTab === 1 && <BankAccountDetails />}
                {currentTab === 2 && <Earnings />}
                {currentTab === 3 && <Spending />}
            </div>
        </div>
    )
}
