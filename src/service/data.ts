export type TitleList<TTitles extends readonly Title[]> = {
  upNextId: TTitles[number]['id']
  titles: TTitles
}

export type Title = {
  id: number
  title: string
  releaseDate: Date
  posterPath: string
  backdropPath: string
  accent: number
  creators: string[]
  seasonCount: number
  watched: boolean
  createdAt: Date
}

export function toPosterUrl(posterPath: string): string {
  return `https://image.tmdb.org/t/p/w500${posterPath}`
}

export function toBackdropUrl(backdropPath: string): string {
  return `https://image.tmdb.org/t/p/w1280${backdropPath}`
}

const titles = [
  {
    id: 930094,
    title: 'Red, White & Royal Blue',
    releaseDate: new Date('2023-07-27'),
    posterPath: '/4QpHPh42Kc7wOV6cow8rkHlaPW0.jpg',
    backdropPath: '/qrnwOY3hpu3oVUUYKRgWJxTtMQ3.jpg',
    accent: 3487798,
    creators: ['Matthew López'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794715303520)
  },
  {
    id: 398818,
    title: 'Call Me by Your Name',
    releaseDate: new Date('2017-10-01'),
    posterPath: '/qnf5Onsk236CdE5Lff93IX69gHf.jpg',
    backdropPath: '/4Xh2a1WeTp6b8Ksvug0pAMbX3dT.jpg',
    accent: 4866873,
    creators: ['Luca Guadagnino'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794715338358)
  },
  {
    id: 449176,
    title: 'Love, Simon',
    releaseDate: new Date('2018-02-16'),
    posterPath: '/hFQOElaFxGSoJBm49rIUJ0LtgR7.jpg',
    backdropPath: '/nJSPkq5dtASykhiYIZhpCX9Zgeq.jpg',
    accent: 14362434,
    creators: ['Greg Berlanti'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794715354513)
  },
  {
    id: 301507,
    title: 'Heated Rivalry',
    releaseDate: new Date('2025-11-28'),
    posterPath: '/jBnh3nFkZWee9DszG5PCABTXRii.jpg',
    backdropPath: '/3vuBfAuAltIR6UdANUQ1lLXOeia.jpg',
    accent: 4757684,
    creators: ['Jacob Tierney'],
    seasonCount: 1,
    watched: false,
    createdAt: new Date(1794715401871)
  },
  {
    id: 597,
    title: 'Titanic',
    releaseDate: new Date('1997-12-18'),
    posterPath: '/As0zX43h3w6kD2NS4uVHu9HKdEh.jpg',
    backdropPath: '/sCzcYW9h55WcesOqA12cgEr9Exw.jpg',
    accent: 3545363,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794954724992)
  },
  {
    id: 19995,
    title: 'Avatar',
    releaseDate: new Date('2009-12-16'),
    posterPath: '/lRRMQhlOLM9xgvjKKFndOmptqKR.jpg',
    backdropPath: '/vL5LR6WdxWPjLPFRLe133jXWsh5.jpg',
    accent: 2438740,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794954745251)
  },
  {
    id: 4247,
    title: 'Scary Movie',
    releaseDate: new Date('2000-07-07'),
    posterPath: '/daorfyZdHkI44vuf3DVDbmJkYQI.jpg',
    backdropPath: '/m5dA4JZsj78EBTa2D6imWOAebwB.jpg',
    accent: 2105376,
    creators: ['Keenen Ivory Wayans'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794954923246)
  },
  {
    id: 9339,
    title: 'Click',
    releaseDate: new Date('2006-06-23'),
    posterPath: '/oL0k5JA53PyoHSZqKb3cNkhwBCE.jpg',
    backdropPath: '/n6eIm882V7cj0In0xp8QXNItoTp.jpg',
    accent: 2171940,
    creators: ['Frank Coraci'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794954991691)
  },
  {
    id: 584,
    title: '2 Fast 2 Furious',
    releaseDate: new Date('2003-06-05'),
    posterPath: '/mx0CB8H78PQu0g9YUWG47hdi93S.jpg',
    backdropPath: '/90ooE5SbUEO0OVJHewNO7pgySb6.jpg',
    accent: 12500670,
    creators: ['John Singleton'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955237540)
  },
  {
    id: 1250,
    title: 'Ghost Rider',
    releaseDate: new Date('2007-01-15'),
    posterPath: '/vVGVlwRrvVgLPE98rwo8jo3QC2b.jpg',
    backdropPath: '/zbV32WKHFuEYLXLTpr0rmVjQn11.jpg',
    accent: 3552053,
    creators: ['Mark Steven Johnson'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955261377)
  },
  {
    id: 1593,
    title: 'Night at the Museum',
    releaseDate: new Date('2006-12-20'),
    posterPath: '/Pca1hVNgPAUcp6zVHldlboh80R.jpg',
    backdropPath: '/1ZVlzOBYCggLzvVYHK7Im6LohjC.jpg',
    accent: 2367520,
    creators: ['Shawn Levy'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955394829)
  },
  {
    id: 854,
    title: 'The Mask',
    releaseDate: new Date('1994-07-29'),
    posterPath: '/zLLC7AldfrYUot7lsw3ePFSs87e.jpg',
    backdropPath: '/bQlw59HncOXX9alFlOYKHAvSnm.jpg',
    accent: 4465184,
    creators: ['Chuck Russell'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955426931)
  },
  {
    id: 218,
    title: 'The Terminator',
    releaseDate: new Date('1984-10-26'),
    posterPath: '/fo4SSoNT1ASI4JP7dOLrosWNWKa.jpg',
    backdropPath: '/ffdqHMWkh1h9MABwIfbfRJhgFW6.jpg',
    accent: 2039327,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955457466)
  },
  {
    id: 5548,
    title: 'RoboCop',
    releaseDate: new Date('1987-07-17'),
    posterPath: '/uZ27cWusfoGFh7sOiUsIENxW48S.jpg',
    backdropPath: '/xcaX6BZ1JUPSVMH2gBkWIckLLaA.jpg',
    accent: 1843753,
    creators: ['Paul Verhoeven'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955481328)
  },
  {
    id: 562,
    title: 'Die Hard',
    releaseDate: new Date('1988-07-15'),
    posterPath: '/2PD0HHoyVVAEUhep9JhlKtgyl8m.jpg',
    backdropPath: '/bvk2AAH64lP2YZs02Q3jskfHT8j.jpg',
    accent: 2236962,
    creators: ['John McTiernan'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955544915)
  },
  {
    id: 425,
    title: 'Ice Age',
    releaseDate: new Date('2002-03-14'),
    posterPath: '/dlqC2gJs02gc23XvyOjoz52ToRI.jpg',
    backdropPath: '/tyVAGH1vw9JDgxPyTUQPn91nIYc.jpg',
    accent: 2659793,
    creators: ['Chris Wedge'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955572227)
  },
  {
    id: 27578,
    title: 'The Expendables',
    releaseDate: new Date('2010-08-07'),
    posterPath: '/67xVbBwIO6Pq4p9KS22sZ4k3bmQ.jpg',
    backdropPath: '/yBv9RxlWPXRCvjMFsrmB1pxwWo6.jpg',
    accent: 14277081,
    creators: ['Sylvester Stallone'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955592681)
  },
  {
    id: 808,
    title: 'Shrek',
    releaseDate: new Date('2001-05-18'),
    posterPath: '/wxeqfC221YMptRRdzxlijAh7q8l.jpg',
    backdropPath: '/2Biv1mSzaaxWOqvcnDZn4GcYEAb.jpg',
    accent: 2565400,
    creators: ['Andrew Adamson', 'Vicky Jenson'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955609540)
  },
  {
    id: 1246,
    title: 'Rocky Balboa',
    releaseDate: new Date('2006-12-20'),
    posterPath: '/74fsV2oCO5fpv4kXgxXQCiRzyAU.jpg',
    backdropPath: '/fsJn2mPXMhauXsEpNTtFqDdjSQt.jpg',
    accent: 2171169,
    creators: ['Sylvester Stallone'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955708566)
  },
  {
    id: 1396,
    title: 'Breaking Bad',
    releaseDate: new Date('2008-01-20'),
    posterPath: '/hGwm9Cj3CdbJIqQWNExQqiYmCd4.jpg',
    backdropPath: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    accent: 5805461,
    creators: ['Vince Gilligan'],
    seasonCount: 5,
    watched: false,
    createdAt: new Date(1794955905702)
  },
  {
    id: 1402,
    title: 'The Walking Dead',
    releaseDate: new Date('2010-10-31'),
    posterPath: '/9lb02gTh4LLB17yAEXFd4C3R4JP.jpg',
    backdropPath: '/rAOjnEFTuNysY7bot8zonhImGMh.jpg',
    accent: 2565400,
    creators: ['Frank Darabont'],
    seasonCount: 11,
    watched: false,
    createdAt: new Date(1794955935054)
  },
  {
    id: 254,
    title: 'King Kong',
    releaseDate: new Date('2005-12-12'),
    posterPath: '/rdat3dqmakvhE2oRnUml9g5gZJg.jpg',
    backdropPath: '/mRM2NB0i3wv4HqxXvwIjEVi4Qqq.jpg',
    accent: 3684408,
    creators: ['Peter Jackson'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794955956434)
  },
  {
    id: 217,
    title: 'Indiana Jones and the Kingdom of the Crystal Skull',
    releaseDate: new Date('2008-05-21'),
    posterPath: '/z0M9TjpRcKu7eIWAVGqzhlfo7rT.jpg',
    backdropPath: '/p96949hcwUG2BwE6MgKmw0uYNCx.jpg',
    accent: 5583908,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956005705)
  },
  {
    id: 329,
    title: 'Jurassic Park',
    releaseDate: new Date('1993-06-11'),
    posterPath: '/mgjJ7FH4V3exsmoHwXrmsUhn0h1.jpg',
    backdropPath: '/f082quUW2kAtZXFZVGEfhwacZoG.jpg',
    accent: 3290937,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956044580)
  },
  {
    id: 8358,
    title: 'Cast Away',
    releaseDate: new Date('2000-12-22'),
    posterPath: '/eaJRnsUIxOeMgpY81iIgGr372vp.jpg',
    backdropPath: '/oCFVYPXI4IfhtF3GapU2jkDicDI.jpg',
    accent: 12500670,
    creators: ['Robert Zemeckis'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956109383)
  },
  {
    id: 953,
    title: 'Madagascar',
    releaseDate: new Date('2005-05-25'),
    posterPath: '/9OFYnKQBdSfoSunwkImoTtYo9S9.jpg',
    backdropPath: '/tPaurpIUskVji5vwV0dhy9pq4Vs.jpg',
    accent: 15850938,
    creators: ['Eric Darnell', 'Tom McGrath'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956154662)
  },
  {
    id: 1885,
    title: 'The Karate Kid',
    releaseDate: new Date('1984-06-22'),
    posterPath: '/b2VqAf0GSkPJ6AwzVC64VoXLxzs.jpg',
    backdropPath: '/j1xaeJZOEOiVBD1rk3dg4YaAk23.jpg',
    accent: 9906459,
    creators: ['John G. Avildsen'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956315423)
  },
  {
    id: 1000837,
    title: 'Ainda Estou Aqui',
    releaseDate: new Date('2024-09-19'),
    posterPath: '/zNAw7jK8bwCK56rIW676pdgkwhd.jpg',
    backdropPath: '/j9uruwRe9qM8RnP758dF7ISB8Bj.jpg',
    accent: 10077658,
    creators: ['Walter Salles'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956332508)
  },
  {
    id: 76341,
    title: 'Mad Max: Fury Road',
    releaseDate: new Date('2015-05-13'),
    posterPath: '/tH64gzAHDFg7EFcgfkkZyHdGM5P.jpg',
    backdropPath: '/gqrnQA6Xppdl8vIb2eJc58VC1tW.jpg',
    accent: 403510,
    creators: ['George Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956376762)
  },
  {
    id: 1576,
    title: 'Resident Evil',
    releaseDate: new Date('2002-03-15'),
    posterPath: '/oxZX9s92Xr5f7mnFCGyEsB5mCOb.jpg',
    backdropPath: '/8J7J7CBmapmcMaxsn9KMiaHzOU2.jpg',
    accent: 2764857,
    creators: ['Paul W. S. Anderson'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956416386)
  },
  {
    id: 14161,
    title: '2012',
    releaseDate: new Date('2009-10-10'),
    posterPath: '/3OyC6YVOrTqXpSjgXQ1L8LDrUFp.jpg',
    backdropPath: '/4P71rDf6roxVskbvdcbNayVMpXd.jpg',
    accent: 2569271,
    creators: ['Roland Emmerich'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956541216)
  },
  {
    id: 339846,
    title: 'Baywatch',
    releaseDate: new Date('2017-05-25'),
    posterPath: '/7178I9T3a27Td5kyjrT207F3hwP.jpg',
    backdropPath: '/6QmX2BDVr1hIOIPHqnxvp1C1ZZp.jpg',
    accent: 11913428,
    creators: ['Seth Gordon'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956614605)
  },
  {
    id: 60574,
    title: 'Peaky Blinders',
    releaseDate: new Date('2013-09-12'),
    posterPath: '/i0uajcHH9yogXMfDHpOXexIukG9.jpg',
    backdropPath: '/dzq83RHwQcnP6WGJ6YkenIqeaa5.jpg',
    accent: 2369848,
    creators: ['Steven Knight'],
    seasonCount: 6,
    watched: false,
    createdAt: new Date(1794956778112)
  },
  {
    id: 238,
    title: 'The Godfather',
    releaseDate: new Date('1972-03-14'),
    posterPath: '/oJagOzBu9Rdd9BrciseCm3U3MCU.jpg',
    backdropPath: '/tSPT36ZKlP2WVHJLM4cQPLSzv3b.jpg',
    accent: 2105118,
    creators: ['Francis Ford Coppola'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956815820)
  },
  {
    id: 5920,
    title: 'The Mentalist',
    releaseDate: new Date('2008-09-23'),
    posterPath: '/bJ0SNoD0DchXo5nH3N81ABIe3H.jpg',
    backdropPath: '/rJFqKcmMSttdNP58l0dVzY2NcTA.jpg',
    accent: 12433317,
    creators: ['Bruno Heller'],
    seasonCount: 7,
    watched: false,
    createdAt: new Date(1794956890965)
  },
  {
    id: 77169,
    title: 'Cobra Kai',
    releaseDate: new Date('2018-05-02'),
    posterPath: '/5qMupAz4A9EN5Rutrkmov45mNXZ.jpg',
    backdropPath: '/5NrSIzfcBOFI9HRGV4nRYgMGhDU.jpg',
    accent: 12303251,
    creators: ['Josh Heald', 'Hayden Schlossberg', 'Jon Hurwitz'],
    seasonCount: 6,
    watched: false,
    createdAt: new Date(1794956895036)
  },
  {
    id: 746036,
    title: 'The Fall Guy',
    releaseDate: new Date('2024-04-24'),
    posterPath: '/f7LgXutKkeOxHqx7p5rG7U4i9Qf.jpg',
    backdropPath: '/2rjI2uXmjitMAaXVO21r9ao7v2j.jpg',
    accent: 8951737,
    creators: ['David Leitch'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794956918353)
  },
  {
    id: 79744,
    title: 'The Rookie',
    releaseDate: new Date('2018-10-16'),
    posterPath: '/yCPGrd6fzbftuaH97OUS6tUdE4B.jpg',
    backdropPath: '/6iNWfGVCEfASDdlNb05TP5nG0ll.jpg',
    accent: 15177476,
    creators: ['Alexi Hawley'],
    seasonCount: 9,
    watched: false,
    createdAt: new Date(1794957013893)
  },
  {
    id: 63174,
    title: 'Lucifer',
    releaseDate: new Date('2016-01-25'),
    posterPath: '/hdKxcoV5CFc3sGOmbGXDXbx1cTZ.jpg',
    backdropPath: '/ta5oblpMlEcIPIS2YGcq9XEkWK2.jpg',
    accent: 9830916,
    creators: ['Tom Kapinos'],
    seasonCount: 6,
    watched: false,
    createdAt: new Date(1794957029593)
  },
  {
    id: 254439,
    title: 'O Candidato Honesto',
    releaseDate: new Date('2014-09-05'),
    posterPath: '/dNFjUdDmyJmAST6qOz2ie10UwTP.jpg',
    backdropPath: '/EqOcsbtYIb9cncsp8mZhDvQHYm.jpg',
    accent: 3550004,
    creators: ['Roberto Santucci'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957159166)
  },
  {
    id: 920,
    title: 'Cars',
    releaseDate: new Date('2006-06-08'),
    posterPath: '/A7nssMRIPauZhEVf2dzwsf4EALO.jpg',
    backdropPath: '/sd4xN5xi8tKRPrJOWwNiZEile7f.jpg',
    accent: 4732200,
    creators: ['John Lasseter'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957200546)
  },
  {
    id: 862,
    title: 'Toy Story',
    releaseDate: new Date('1995-11-22'),
    posterPath: '/686F0CEPmI4ZXjFbWtIHQOBwnfI.jpg',
    backdropPath: '/8AqWECiUHnz1Crj69uB9vhiK9Le.jpg',
    accent: 9669257,
    creators: ['John Lasseter'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957226395)
  },
  {
    id: 13,
    title: 'Forrest Gump',
    releaseDate: new Date('1994-06-23'),
    posterPath: '/d74WpIsH8379TIL4wUxDneRCYv2.jpg',
    backdropPath: '/66Kn4XWhkuPkJxOJyPEx4U2CUfN.jpg',
    accent: 12113387,
    creators: ['Robert Zemeckis'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957381489)
  },
  {
    id: 155,
    title: 'The Dark Knight',
    releaseDate: new Date('2008-07-16'),
    posterPath: '/dutnVGV9ljCZh84bkTE1TVZ4s4Y.jpg',
    backdropPath: '/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg',
    accent: 2106661,
    creators: ['Christopher Nolan'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957404372)
  },
  {
    id: 98,
    title: 'Gladiator',
    releaseDate: new Date('2000-05-04'),
    posterPath: '/4DUClyGA6OqjXv6yC0Imf6THGfp.jpg',
    backdropPath: '/Ar7QuJ7sJEiC0oP3I8fKBKIQD9u.jpg',
    accent: 15979927,
    creators: ['Ridley Scott'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957424042)
  },
  {
    id: 9907,
    title: 'Barnyard',
    releaseDate: new Date('2006-08-04'),
    posterPath: '/nG4eJPNA4M4odMPR9bso3RZUKOL.jpg',
    backdropPath: '/gwX3SeLU9vX3NYJPDW79Vn8bEJN.jpg',
    accent: 112361,
    creators: ['Steve Oedekerk'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957473227)
  },
  {
    id: 7347,
    title: 'Tropa de Elite',
    releaseDate: new Date('2007-10-05'),
    posterPath: '/wFMkqerSlifIae2cja6K1fdvz2G.jpg',
    backdropPath: '/huUgrGkCetYSkDl5fMvZCXCbFKl.jpg',
    accent: 1973790,
    creators: ['José Padilha'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957513360)
  },
  {
    id: 82690,
    title: 'Wreck-It Ralph',
    releaseDate: new Date('2012-11-01'),
    posterPath: '/9OGpoSaGGwbWSFQVFaVGakLyaoK.jpg',
    backdropPath: '/3IFRjBDwtk0DlIsDfJ2zEzLjUBi.jpg',
    accent: 16373176,
    creators: ['Rich Moore'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957570114)
  },
  {
    id: 22794,
    title: 'Cloudy with a Chance of Meatballs',
    releaseDate: new Date('2009-09-17'),
    posterPath: '/czEUatnzoLXjCDZjTKHyjcKBTFy.jpg',
    backdropPath: '/doNIj6jX27hhfcbD6GEb22ydLSF.jpg',
    accent: 10934268,
    creators: ['Phil Lord', 'Christopher Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957621225)
  },
  {
    id: 21500,
    title: 'Hot Wheels Battle Force 5',
    releaseDate: new Date('2009-08-29'),
    posterPath: '/eVAPZukaKJfkIfnsBxoAbOm6Zsc.jpg',
    backdropPath: '/70h4CXcRIRA0M8rrIZGtUyAVpgd.jpg',
    accent: 5866916,
    creators: [],
    seasonCount: 2,
    watched: false,
    createdAt: new Date(1794957678120)
  },
  {
    id: 1405,
    title: 'Dexter',
    releaseDate: new Date('2006-10-01'),
    posterPath: '/f1nV5NBIFwfQLw5g8FVrdt90FAy.jpg',
    backdropPath: '/nS5ZSmrX92lu1GYAlXZye1mkDfd.jpg',
    accent: 3614247,
    creators: ['James Manos Jr.'],
    seasonCount: 8,
    watched: false,
    createdAt: new Date(1794957772183)
  },
  {
    id: 42009,
    title: 'Black Mirror',
    releaseDate: new Date('2011-12-04'),
    posterPath: '/aCTL24B8ZuiI2osMwoUI5rqBXoF.jpg',
    backdropPath: '/dg3OindVAGZBjlT3xYKqIAdukPL.jpg',
    accent: 1254951,
    creators: ['Charlie Brooker'],
    seasonCount: 7,
    watched: false,
    createdAt: new Date(1794957814935)
  },
  {
    id: 71912,
    title: 'The Witcher',
    releaseDate: new Date('2019-12-20'),
    posterPath: '/uJ1kQWTY1nElMcrrbHtDitbV85K.jpg',
    backdropPath: '/foGkPxpw9h8zln81j63mix5B7m8.jpg',
    accent: 3356993,
    creators: ['Lauren Schmidt Hissrich'],
    seasonCount: 4,
    watched: false,
    createdAt: new Date(1794957851425)
  },
  {
    id: 1100,
    title: 'How I Met Your Mother',
    releaseDate: new Date('2005-09-19'),
    posterPath: '/578tlvbrpFwc959bQTT93W2RYA.jpg',
    backdropPath: '/3f8aW6vcYRP6mTZdgXm83BiuB9t.jpg',
    accent: 5662054,
    creators: ['Craig Thomas', 'Carter Bays'],
    seasonCount: 9,
    watched: false,
    createdAt: new Date(1794957878851)
  },
  {
    id: 252,
    title: 'Everybody Hates Chris',
    releaseDate: new Date('2005-09-22'),
    posterPath: '/j7KcbOjhNIWOQqHGtL0P90nlfHB.jpg',
    backdropPath: '/qji729gwCW88RpIIWidlaLTul3V.jpg',
    accent: 10717800,
    creators: ['Chris Rock', 'Ali LeRoi'],
    seasonCount: 4,
    watched: false,
    createdAt: new Date(1794957903868)
  },
  {
    id: 1418,
    title: 'The Big Bang Theory',
    releaseDate: new Date('2007-09-24'),
    posterPath: '/1oODZKc1dpQZvtZPaZVWR11dzEI.jpg',
    backdropPath: '/rwYvhVv0vwbulMwxOfEsuAr1JrT.jpg',
    accent: 6727876,
    creators: ['Chuck Lorre', 'Bill Prady'],
    seasonCount: 12,
    watched: false,
    createdAt: new Date(1794957924525)
  },
  {
    id: 18131,
    title: 'Ghostbusters',
    releaseDate: new Date('1986-09-08'),
    posterPath: '/eCFVXOKruQ5Rt5Pv87si2LcnmRU.jpg',
    backdropPath: '/gRMwBmDEhAVJu54Pwli5YKR0VOa.jpg',
    accent: 6895384,
    creators: ['Marc Richards'],
    seasonCount: 1,
    watched: false,
    createdAt: new Date(1794957970212)
  },
  {
    id: 285,
    title: "Pirates of the Caribbean: At World's End",
    releaseDate: new Date('2007-05-19'),
    posterPath: '/j15lZasREutscon6e61LSSNJoN7.jpg',
    backdropPath: '/1jHxkVXMI5s3vRiyiZooUy1shB5.jpg',
    accent: 2236191,
    creators: ['Gore Verbinski'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794957997542)
  },
  {
    id: 12,
    title: 'Finding Nemo',
    releaseDate: new Date('2003-05-30'),
    posterPath: '/djbivExXSZb0sTO8uYaaQC5vMRM.jpg',
    backdropPath: '/eCynaAOgYYiw5yN5lBwz3IxqvaW.jpg',
    accent: 2367557,
    creators: ['Andrew Stanton'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958261401)
  },
  {
    id: 10681,
    title: 'WALL·E',
    releaseDate: new Date('2008-06-26'),
    posterPath: '/qNiwJPVCO4cgiM8LVtxwPV2HxHS.jpg',
    backdropPath: '/nYs4ZwnJBK4AgljhvzwNz7fpr3E.jpg',
    accent: 15459546,
    creators: ['Andrew Stanton'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958294683)
  },
  {
    id: 9836,
    title: 'Happy Feet',
    releaseDate: new Date('2006-11-16'),
    posterPath: '/vd5OoU5rhfKblLoLwaCK5QU0yJS.jpg',
    backdropPath: '/pxsR974ez8bQx0GDixxiKr7pk1o.jpg',
    accent: 174308,
    creators: ['George Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958363179)
  },
  {
    id: 640,
    title: 'Catch Me If You Can',
    releaseDate: new Date('2002-12-16'),
    posterPath: '/pSaqcj3pwTKt34cyn6NrBE7V4eH.jpg',
    backdropPath: '/eS3xZQ1C8lt6mm4K5lTmjbYn2HE.jpg',
    accent: 2630424,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958387796)
  },
  {
    id: 9408,
    title: "Surf's Up",
    releaseDate: new Date('2007-06-08'),
    posterPath: '/edR3BjwAwUGHtOQMXJTWRfMYBvt.jpg',
    backdropPath: '/Y50RfoNVKIj9dSJavE8uBdN377.jpg',
    accent: 11065576,
    creators: ['Chris Buck', 'Ash Brannon'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958415627)
  },
  {
    id: 277834,
    title: 'Moana',
    releaseDate: new Date('2016-10-13'),
    posterPath: '/qc2dFKo9q50ljkS06D2c5kmlAtP.jpg',
    backdropPath: '/qLVNZFHYUR6Li64He67SWl6BHQe.jpg',
    accent: 1481143,
    creators: ['Ron Clements', 'John Musker'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958444021)
  },
  {
    id: 11544,
    title: 'Lilo & Stitch',
    releaseDate: new Date('2002-06-21'),
    posterPath: '/ottRXMCQ9jPB318syTcfIdtJWIE.jpg',
    backdropPath: '/AcxbOWUbwtIEDisfuhNGHQNfnMK.jpg',
    accent: 280711,
    creators: ['Chris Sanders', 'Dean DeBlois'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958484344)
  },
  {
    id: 652,
    title: 'Troy',
    releaseDate: new Date('2004-05-13'),
    posterPath: '/iKp2NxUkqPVSPN2FdXUn9gxj4Nn.jpg',
    backdropPath: '/ZPcC5hJh21QiW0jmhMQhZeSoGu.jpg',
    accent: 16250055,
    creators: ['Wolfgang Petersen'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958548961)
  },
  {
    id: 73723,
    title: 'The Lorax',
    releaseDate: new Date('2012-03-01'),
    posterPath: '/3rfClKuMmhFawkdCJXMEV3OGOJ3.jpg',
    backdropPath: '/71FjlP0qZPc1iymcHf8u5vXfH50.jpg',
    accent: 10847801,
    creators: ['Chris Renaud'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958582844)
  },
  {
    id: 564,
    title: 'The Mummy',
    releaseDate: new Date('1999-04-16'),
    posterPath: '/kyLGWOQT17uOJwYIn0sgj00vVPo.jpg',
    backdropPath: '/8zLS8p1tRyWFLRFfmgQq0j5WE6z.jpg',
    accent: 2039582,
    creators: ['Stephen Sommers'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958624092)
  },
  {
    id: 136799,
    title: 'Trolls',
    releaseDate: new Date('2016-10-13'),
    posterPath: '/qVbNDmPrbnfgINfEoAMx41N7IfH.jpg',
    backdropPath: '/gXyYOWAkk4FdQU3adK8WFj8nN9J.jpg',
    accent: 3683124,
    creators: ['Mike Mitchell'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958661618)
  },
  {
    id: 76492,
    title: 'Hotel Transylvania',
    releaseDate: new Date('2012-09-20'),
    posterPath: '/i9kAWShk7qrqril2dLboP0hi8I2.jpg',
    backdropPath: '/5rARlA8beRAVXPYzSaF2NoS8Ry5.jpg',
    accent: 3679009,
    creators: ['Genndy Tartakovsky'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794958693232)
  },
  {
    id: 1624,
    title: 'Liar Liar',
    releaseDate: new Date('1997-03-21'),
    posterPath: '/9fViD1rsvp95an7PN0oj3dqGIk0.jpg',
    backdropPath: '/nuDMG0uTaiWFVD6XfHPruum5JOL.jpg',
    accent: 6711589,
    creators: ['Tom Shadyac'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1794970869693)
  },
  {
    id: 1393615,
    title: 'Feito Pipa',
    releaseDate: new Date('2026-06-05'),
    posterPath: '/rPsBg6qUjYFd0uVaw75dQngXOko.jpg',
    backdropPath: '/q3U4EThxyLPSN3YV6IBEXNVcKTD.jpg',
    accent: 14018025,
    creators: ['Allan Deberton'],
    seasonCount: 0,
    watched: false,
    createdAt: new Date(1795073396472)
  }
] as const satisfies readonly Title[]

export const data = {
  upNextId: 930094,
  titles: titles
} satisfies TitleList<typeof titles>

type TitlesResponse = {
  titles: Title[]
  upNext: Title
}

export function getTitles(): TitlesResponse {
  return {
    titles: data.titles.filter((t) => t.id !== data.upNextId),
    upNext: data.titles.find((t) => t.id === data.upNextId)! // Haha trust me, it will be there
  }
}
