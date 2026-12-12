import type { JSX } from 'react/jsx-runtime'

import { FloatingDropdown } from './dropdown/FloatingDropdown'
import { TitleRow } from './TitleRow'
import { UpNextCard } from './UpNextCard'
import { getTitles } from '../service/data'
import { useState } from 'react'

import styles from './MainPage.module.css'

type FilterOptions = 'watched' | 'notwatched'

const OPTIONS = [
  { label: 'Assitidos', value: 'watched' },
  { label: 'Não Assistidos', value: 'notwatched' }
]

export function MainPage(): JSX.Element {
  const [filter, setFilter] = useState<FilterOptions>('notwatched')

  const result = getTitles()
  const filtered =
    filter == 'notwatched'
      ? result.titles.filter((t) => !t.watched)
      : result.titles.filter((t) => t.watched)

  return (
    <div className={styles.mount}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Filmes na Fila</h1>
          <span className={styles.subtitle}>
            Tenha em mente que esta lista será periodicamente atualizada conforme eu assistir os
            títulos, ou seja, ela pode nunca ser atualizada...
          </span>
        </header>
        <div className={styles.contents}>
          <aside className={styles.left}>
            <h2 className={styles.sectionTitle}>Próximo</h2>
            <UpNextCard upNext={result.upNext} />
          </aside>
          <div className={styles.divider} />
          <main className={styles.main}>
            <header className={styles.titlesHeader}>
              <div className={styles.titleWrapper}>
                {filter === 'notwatched' ? (
                  <h2 className={styles.titlesLabel}>Títulos não assistidos ({filtered.length})</h2>
                ) : (
                  <h2 className={styles.titlesLabel}>Títulos assistidos ({filtered.length})</h2>
                )}
                <FloatingDropdown
                  value={filter}
                  options={OPTIONS}
                  onChange={(v) => setFilter(v as FilterOptions)}
                />
              </div>
              <span className={styles.disclaimer}>
                <strong>Nota:</strong> Os itens dessa lista não necessariamente estão na ordem que
                eu pretendo assistir, mas sim na ordem que eu adicionei eles.
              </span>
            </header>
            <ul className={styles.list}>
              {filtered.map((m) => (
                <TitleRow key={m.id} movie={m} />
              ))}
            </ul>
          </main>
        </div>
      </div>
    </div>
  )
}
