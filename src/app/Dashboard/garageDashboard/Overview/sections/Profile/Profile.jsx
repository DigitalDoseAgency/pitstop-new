'use client'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import style from './Profile.module.css'

const defaultValues = {
  firstName: 'Saurabh',
  lastName: 'Shelar',
  username: 'Saurabh223356',
  email: 'yoursaurabh143@gmail.com',
  mobile: '8454851265',
  memberSince: '02/10/1695',
  liveIn: 'Zuichi, Switzerland',
  street: '2445 Crosswind Drive',
  dob: '07.12.195',
  gender: 'Male',
  facebook: '',
  twitter: '',
  kycStatus: 'Verified',
  docs: 'RC, PUC, Insurance',
}

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({ defaultValues, mode: 'onBlur' })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600))
    console.log('Profile submitted:', data)
    alert('Profile saved ✅')
    setIsEditing(false)
  }

  const onCancel = () => {
    reset()
    setIsEditing(false)
  }

  return (
    <div className={style.page}>
      <div className={style.headerRow}>
        <h2 className={style.title}>Profile</h2>
        <div className={style.subRight}>
          <div className={style.lastActive}>Last Active : Last login 2 hours ago</div>
          {!isEditing ? (
            <button className={style.editBtn} onClick={() => setIsEditing(true)}>Edit ✎</button>
          ) : (
            <div className={style.editActions}>
              <button
                className={`${style.editBtn} ${style.secondary}`}
                type="button"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                className={style.editBtn}
                form="profileForm"
                type="submit"
                disabled={isSubmitting || !isDirty}
              >
                {isSubmitting ? 'Saving…' : 'Save'}
              </button>
            </div>
          )}
        </div>
      </div>

      <form id="profileForm" className={style.formCard} onSubmit={handleSubmit(onSubmit)}>
        <div className={style.photoRow}>
          <div className={style.photoLabel}>Your photo</div>
          <div className={style.avatarCircle}>SS</div>
          <div className={style.photoActions}>
            <button className={style.photoLink} type="button" disabled={!isEditing}>Delete</button>
            <button className={style.photoLink} type="button" disabled={!isEditing}>Update</button>
          </div>
        </div>

        <div className={style.formGrid}>
          <div className={style.field}>
            <label className={style.label}>Name</label>
            <input className={style.input} disabled={!isEditing} {...register('firstName', { required: 'Required' })}/>
            {errors.firstName && <span className={style.error}>{errors.firstName.message}</span>}
          </div>

          <div className={style.field}>
            <label className={style.label}>Surname</label>
            <input className={style.input} disabled={!isEditing} {...register('lastName', { required: 'Required' })}/>
            {errors.lastName && <span className={style.error}>{errors.lastName.message}</span>}
          </div>

          <div className={style.field}>
            <label className={style.label}>Username</label>
            <input className={style.input} disabled={!isEditing} {...register('username', { required: 'Required', minLength: { value: 3, message: 'Min 3 chars' } })}/>
            {errors.username && <span className={style.error}>{errors.username.message}</span>}
          </div>

          <div className={style.field}>
            <label className={style.label}>Email ID</label>
            <input className={style.input} disabled={!isEditing} {...register('email', {
              required: 'Required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
            })}/>
            {errors.email && <span className={style.error}>{errors.email.message}</span>}
          </div>

          <div className={style.field}>
            <label className={style.label}>Mobile Number</label>
            <input className={style.input} disabled={!isEditing} {...register('mobile', {
              required: 'Required',
              pattern: { value: /^[0-9]{8,15}$/, message: 'Digits only (8-15)' }
            })}/>
            {errors.mobile && <span className={style.error}>{errors.mobile.message}</span>}
          </div>

          <div className={style.field}>
            <label className={style.label}>Member since</label>
            <input className={style.input} disabled={!isEditing} {...register('memberSince')} />
          </div>

          <div className={style.field}>
            <label className={style.label}>Live in</label>
            <input className={style.input} disabled={!isEditing} {...register('liveIn')} />
          </div>

          <div className={style.field}>
            <label className={style.label}>Street Address</label>
            <input className={style.input} disabled={!isEditing} {...register('street')} />
          </div>

          <div className={style.field}>
            <label className={style.label}>Date Of Birth</label>
            <input className={style.input} disabled={!isEditing} {...register('dob')} />
          </div>

          <div className={style.field}>
            <label className={style.label}>Gender</label>
            <input className={style.input} disabled={!isEditing} {...register('gender')} />
          </div>
        </div>

        <div className={style.divider} />

        <div className={style.socialSection}>
          <div className={style.socialLabel}>Social Profiles</div>
          <div className={style.socialInputs}>
            <input className={style.input} placeholder="facebook.com/" disabled={!isEditing} {...register('facebook')}/>
            <input className={style.input} placeholder="twitter.com/" disabled={!isEditing} {...register('twitter')}/>
          </div>
        </div>

        <div className={style.divider} />

        <div className={style.verification}>
          <div className={style.verLeft}>
            <div className={style.verTitle}>Identity verification Status</div>
            <div className={style.verRow}>
              <div className={style.verField}>
                <label className={style.smallLabel}>KYC Status</label>
                <input className={style.input} disabled={!isEditing} {...register('kycStatus')} />
              </div>
              <div className={style.verField}>
                <label className={style.smallLabel}>Uploaded Documents</label>
                <input className={style.input} disabled={!isEditing} {...register('docs')} />
              </div>
            </div>
          </div>

          <div className={style.verRight}>
            <button className={style.verifyBtn} type="button" disabled={!isEditing}>Complete verification</button>
            <div className={style.verifyHint}>(If Pending)</div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Profile
