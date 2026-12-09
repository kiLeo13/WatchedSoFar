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
      <header className={styles.mediaHeader}>
        <img
          className={styles.poster}
          src={toBackdropUrl(title.backdropPath)}
          alt={title.title}
          draggable={false}
        />
        <div className={styles.rating}>Nota {title.voteAvg.toFixed(2)}</div>
      </header>
      <div className={styles.content}>
        <div>
          <h2 className={styles.title}>{title.title}</h2>
          <p className={styles.synopsis}>{title.synopsis}</p>
        </div>
        <div className={styles.footer}>
          <div className={styles.body}>
            <RowField label="Gêneros" value={fmtGenres(title.genres)} />
            <RowField label="Publicado" value={formatDate(new Date(title.releaseDate))} />

            {title.runtime && <RowField label="Duração" value={fmtRuntime(title.runtime)} />}
          </div>
          <img
            className={styles.classification}
            draggable={false}
            src={`/classifications/class_${title.ageRating}.png`}
            alt={`Classificação ${title.ageRating}`}
          />
        </div>
      </div>
    </div>
  )
}

function fmtRuntime(runtime: number): string {
  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60

  if (hours === 0) return `${minutes}m`
  if (minutes === 0) return `${hours}h`

  return `${hours}h ${minutes}m`
}

function fmtGenres(genres: string[]): string {
  return genres.join(', ')
}
