'use client'
import { useState } from 'react'
import styles from './WithdrawFundsPage.module.css'
import WithdrawFunds from './tabs/WithdrawFunds/WithdrawFunds'
import ConfirmBankDetails from './tabs/ConfirmBankDetails/ConfirmBankDetails'
import VerifywithOTP from './tabs/VerifywithOTP/VerifywithOTP'
import Successful from './tabs/Successful/Successful'

export default function Page() {
    const [currentTab, setCurrentTab] = useState(1)

    const tabs = [
        { id: 1, label: 'Withdraw Funds' },
        { id: 2, label: 'Confirm Bank Details' },
        { id: 3, label: 'Verify with OTP' },
        { id: 4, label: 'Verify with OTP' },
    ]

    return (
        <div className={styles.container}>
            {/* <h1>{currentTab === 1 && "Withdraw Funds"}</h1> */}
            {/* <h1>{currentTab === 2 && "Confirm Bank Details"}</h1> */}

            <div>
                {currentTab === 1 && <WithdrawFunds onCancel={() => setCurrentTab(1)} onContinue={() => setCurrentTab(2)} />}
                {currentTab === 2 && <ConfirmBankDetails onCancel={() => setCurrentTab(2)} onContinue={() => setCurrentTab(3)} />}
                {currentTab === 3 && <VerifywithOTP onCancel={() => setCurrentTab(3)} onContinue={() => setCurrentTab(4)} />}
                {currentTab === 4 && <Successful />}
            </div>
        </div>
    )
}
