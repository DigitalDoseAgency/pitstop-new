'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import styles from './BankAccountDetails.module.css'

const BankAccountDetails = () => {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: {
            bankName: 'ICICI BANK',
            accountHolder: 'Saurabh',
            accountNumber: 'XXXXXX1234',
            ifsc: 'ICIC0001234',
            upi: 'saurabh.shelar@icici'
        }
    })

    const onSubmit = (data) => {
        console.log(data)
        alert('Bank details saved successfully!')
        router.push('/Dashboard/sparepartsDashboard/Wallet/Tabs/BankAccountDetails/WithdrawFunds')


    }

    return (
        <>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Bank Name</label>
                        <input type="text" className={styles.formInput} {...register('bankName')} />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Account Holder Name</label>
                        <input type="text" className={styles.formInput} {...register('accountHolder')} />
                    </div>
                </div>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Account Number</label>
                        <input type="text" className={styles.formInput} {...register('accountNumber')} />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>IFSC Code</label>
                        <input type="text" className={styles.formInput} {...register('ifsc')} />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>UPI ID (optional)</label>
                    <input type="text" className={styles.formInput} {...register('upi')} />
                </div>

                <div className={styles.buttonGroup}>
                    <button type="button" className={styles.editButton} onClick={() => reset()}>Edit</button>
                    <button type="submit" className={styles.saveButton}>Save</button>
                </div>
            </form>

            <p className={styles.noteText}>
                Note: After saving your bank details, you can request withdrawals from the Earnings screen.
            </p>
        </>
    )
}

export default BankAccountDetails
