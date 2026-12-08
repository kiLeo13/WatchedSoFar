import type { JSX } from 'react/jsx-runtime'
import { toPosterUrl, type Title } from '../service/data'

import { RowField } from './RowField'

import styles from './TitleRow.module.css'

type TitleRowProps = {
  movie: Title
}

export function TitleRow({ movie }: TitleRowProps): JSX.Element {
  const hasSeasons = movie.seasonCount > 0
  return (
    <li className={styles.row}>
      <div className={styles.posterWrapper}>
        <img
          className={styles.poster}
          src={toPosterUrl(movie.posterPath)}
          alt={movie.title}
          draggable={false}
        />
      </div>
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 className={styles.title}>{movie.title}</h2>
          {hasSeasons && (
            <>
              <span>•</span>
              <span className={styles.seasons}>{fmtSeasons(movie.seasonCount)}</span>
            </>
          )}
        </header>
        <RowField label="Criadores" value={fmtCreators(movie.creators)} />
        <RowField label="Publicado" value={formatDate(new Date(movie.releaseDate))} />
        <RowField label="Data de Adição" value={formatDate(new Date(movie.createdAt))} />
      </div>
    </li>
  )
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

function fmtSeasons(count: number): string {
  return count === 1 ? '1 temporada' : `${count} temporadas`
}

function fmtCreators(creators: string[]): string {
  if (creators.length === 0) {
    return ''
  }

  return creators.join(', ')
}
