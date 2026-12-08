import type { JSX } from 'react/jsx-runtime'

import { TitleRow } from './TitleRow'
import { UpNextCard } from './UpNextCard'
import { getTitles } from '../service/data'

import styles from './MainPage.module.css'

export function MainPage(): JSX.Element {
  const titles = getTitles()

  const toWatch = titles.titles.filter((t) => !t.watched)

  return (
    <div className={styles.mount}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Filmes na Fila</h1>
          <span className={styles.subtitle}>
            Tenha em mente que esta lista será periodicamente atualizada conforme eu assistir os
            títulos, ou seja, ela pode nunca ser atualizada...
            <br />
            Ah, e não, esse site não será acomodado para mobile (talvez em breve).
          </span>
        </header>
        <div className={styles.contents}>
          <aside className={styles.left}>
            <h2>Próximo</h2>
            <UpNextCard title={titles.upNext} />
          </aside>
          <div className={styles.divider} />
          <main className={styles.main}>
            <header className={styles.titlesHeader}>
              <h2 className={styles.titlesLabel}>Títulos não assistidos ({toWatch.length})</h2>
              <span className={styles.disclaimer}>
                <strong>Nota:</strong> Os itens dessa lista não necessariamente estão na ordem que
                eu pretendo assistir, mas sim na ordem que eu adicionei eles.
              </span>
            </header>
            <ul className={styles.list}>
              {toWatch.map((m) => (
                <TitleRow key={m.id} movie={m} />
              ))}
            </ul>
          </main>
        </div>
      </div>
    </div>
  )
}
