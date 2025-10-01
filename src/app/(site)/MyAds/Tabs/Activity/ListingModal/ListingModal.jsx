// Filename: ListingModal.jsx
'use client'
import React, { useEffect, useRef } from 'react'
import style from './listingModel.module.css'
import ListingDetail from '../ListingDetail/ListingDetail'

/**
 * Props:
 *  - listing: object (the selected listing or null)
 *  - onClose: function to close the modal
 *
 * Usage:
 * <ListingModal listing={listing} onClose={closeFn} />
 */
const ListingModal = ({ listing, onClose }) => {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!listing) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden' // prevent background scroll

    // focus close button for accessibility
    setTimeout(() => closeRef.current?.focus(), 20)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [listing, onClose])

  if (!listing) return null

  return (
    <div
      className={style.modalOverlay}
      onClick={onClose}
      role="presentation"
    >
      <div
        className={style.modalCard}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${listing.title || 'Listing'} details`}
      >
        <button
          ref={closeRef}
          className={style.modalClose}
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        <div className={style.modalContent}>
          <ListingDetail listing={listing} />
        </div>
      </div>
    </div>
  )
}

export default ListingModal
