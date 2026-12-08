import type { JSX } from 'react/jsx-runtime'
import { toBackdropUrl, type Title } from '../service/data'

import { RowField } from './RowField'
import { formatDate } from '../utils/timeUtils'

import styles from './UpNextCard.module.css'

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
          <RowField label="Publicado" value={formatDate(new Date(title.releaseDate))} />
        </div>
        <img
          className={styles.classification}
          src={`/classifications/class_${title.ageRating}.png`}
        />
      </div>
    </div>
  )
}

function fmtGenres(genres: string[]): string {
  return genres.join(', ')
}
