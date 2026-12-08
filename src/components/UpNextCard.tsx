import type { JSX } from 'react/jsx-runtime'
import { toBackdropUrl, type Genre, type Title } from '../service/data'

import styles from './UpNextCard.module.css'
import { RowField } from './RowField'

type UpNextCardProps = {
  title: Title
}

export function UpNextCard({ title }: UpNextCardProps): JSX.Element {
  return (
    <div className={styles.container}>
      <img
        className={styles.poster}
        src={toBackdropUrl(title.backdropPath)}
        alt={title.title}
        draggable={false}
      />
      <div className={styles.content}>
        <header>
          <h2 className={styles.title}>{title.title}</h2>
          <p className={styles.synopsis}>{title.synopsis}</p>
        </header>
        <div className={styles.body}>
          <RowField label="Gêneros" value={fmtGenres(title.genres)} />
        </div>
      </div>
    </div>
  )
}

function fmtGenres(genres: Genre[]): string {
  return genres.map((g) => g.name).join(', ')
}
