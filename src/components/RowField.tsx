import type { JSX } from 'react/jsx-runtime'
import type { ReactNode } from 'react'

import styles from './RowField.module.css'

type RowFieldProps = {
  label: string
  value: ReactNode
}

export function RowField({ label, value }: RowFieldProps): JSX.Element {
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.fieldValue}>{value}</span>
    </div>
  )
}
