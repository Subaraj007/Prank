'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [showPrank, setShowPrank] = useState(false)

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>அரசாங்கத்தின் அவசர அறிவிப்பு:</h1>
        <p className={styles.body}>
          உடனடியாக அமலுக்கு வரும் வகையில், அனைத்து வீடுகளும் சோதனைக்கு உட்படுத்தப்பட உள்ளதாக அறிவிக்கப்பட்டுள்ளது.
        </p>
        <button className={styles.more} onClick={() => setShowPrank(true)}>
          மேலும் விவரங்ளுக்கு...
        </button>
      </div>

      {showPrank && (
        <div className={styles.prankOverlay}>
          <img
            className={styles.irritatingImage}
            src="/April%20fool%20image.jpg"
            alt="April Fool Irritation"
          />
          <div className={styles.prankText}>April Fool!</div>
        </div>
      )}
    </div>
  )
}