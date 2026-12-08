import type { JSX } from 'react/jsx-runtime'

import styles from './MainPage.module.css'

export function MainPage(): JSX.Element {
  return (
    <div className={styles.container}>
      <h1>Welcome to the Main Page</h1>
      <p>This is a simple test component.</p>
    </div>
  )
}
