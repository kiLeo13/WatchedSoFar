export type TitleList<TTitles extends readonly Title[]> = {
  upNextId: TTitles[number]['id']
  titles: TTitles
}

export type Genre = {
  id: number
  name: string
}

export type Title = {
  id: number
  title: string
  releaseDate: string
  posterPath: string
  backdropPath: string
  accent: number
  creators: string[]
  seasonCount: number
  watched: boolean
  createdAt: string
  synopsis: string
  genres: Genre[]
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
    releaseDate: '2023-07-27T00:00:00.000Z',
    posterPath: '/dD3vhyDRCCT90hf4rldHU6Wu3Va.jpg',
    backdropPath: '/qrnwOY3hpu3oVUUYKRgWJxTtMQ3.jpg',
    accent: 3487798,
    creators: ['Matthew López'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-15T04:01:43.520Z',
    synopsis:
      'Depois que uma altercação entre Alex, o filho do presidente, e o príncipe Henry da Grã-Bretanha em um evento real se torna assunto de tabloide, sua rivalidade de longa data agora ameaça abrir uma brecha nas relações EUA/Britânica. Quando os rivais são forçados a uma trégua encenada, seu relacionamento gelado começa a derreter e o atrito entre eles desencadeia algo mais profundo do que jamais esperaram.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 398818,
    title: 'Call Me by Your Name',
    releaseDate: '2017-10-01T00:00:00.000Z',
    posterPath: '/gXiE0WveDnT0n5J4sW9TMxXF4oT.jpg',
    backdropPath: '/4Xh2a1WeTp6b8Ksvug0pAMbX3dT.jpg',
    accent: 4866873,
    creators: ['Luca Guadagnino'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-15T04:02:18.358Z',
    synopsis:
      'O sensível e único filho da família americana com ascendência italiana e francesa Perlman, Elio está enfrentando outro verão preguiçoso na casa de seus pais na bela e lânguida paisagem italiana quando Oliver, um acadêmico que veio ajudar a pesquisa de seu pai, chega.',
    genres: [
      {
        id: 10749,
        name: 'Romance'
      },
      {
        id: 18,
        name: 'Drama'
      }
    ]
  },
  {
    id: 449176,
    title: 'Love, Simon',
    releaseDate: '2018-02-16T00:00:00.000Z',
    posterPath: '/snIsqVPmlu4LPjvToHpDotxa7Eh.jpg',
    backdropPath: '/nJSPkq5dtASykhiYIZhpCX9Zgeq.jpg',
    accent: 14362434,
    creators: ['Greg Berlanti'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-15T04:02:34.513Z',
    synopsis:
      'Aos 17 anos, Simon Spier aparentemente leva uma vida comum, mas sofre por esconder um grande segredo: nunca revelou ser gay para sua família e amigos. E tudo fica mais complicado quando ele se apaixona por um dos colegas de escola, anônimo, com quem troca confidências diariamente via internet.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 301507,
    title: 'Heated Rivalry',
    releaseDate: '2025-11-28T00:00:00.000Z',
    posterPath: '/3YCKbtAkYWCMDLHvkUjGhG7eWoS.jpg',
    backdropPath: '/3vuBfAuAltIR6UdANUQ1lLXOeia.jpg',
    accent: 4757684,
    creators: ['Jacob Tierney'],
    seasonCount: 1,
    watched: false,
    createdAt: '2026-11-15T04:03:21.871Z',
    synopsis:
      'Duas estrelas do hóquei no gelo vivem um romance secreto que dura anos enquanto perseguem a glória e lutam com seus sentimentos.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      }
    ]
  },
  {
    id: 597,
    title: 'Titanic',
    releaseDate: '1997-12-18T00:00:00.000Z',
    posterPath: '/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    backdropPath: '/sCzcYW9h55WcesOqA12cgEr9Exw.jpg',
    accent: 3545363,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:32:04.992Z',
    synopsis:
      'Um artista pobre e uma jovem rica se conhecem e se apaixonam na fatídica jornada do Titanic, em 1912. Embora esteja noiva do arrogante herdeiro de uma siderúrgica, a jovem desafia sua família e amigos em busca do verdadeiro amor.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 19995,
    title: 'Avatar',
    releaseDate: '2009-12-16T00:00:00.000Z',
    posterPath: '/gKY6q7SjCkAU6FqvqWybDYgUKIF.jpg',
    backdropPath: '/vL5LR6WdxWPjLPFRLe133jXWsh5.jpg',
    accent: 2438740,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:32:25.251Z',
    synopsis:
      'Apesar de não ter mais os movimentos da perna, o ex-fuzileiro naval Jake Sully ainda sente que pode ser um guerreiro. Sua intuição começa a se tornar realidade quando ele viaja anos-luz até a estação espacial montada no Planeta Pandora. Habitado por grandes seres azuis, os Na´vi, o local tem uma atmosfera fatal para qualquer terrestre. Por isso, oficiais criaram o programa Avatar, em que um corpo biológico, híbrido de humano e Na´vi, pode ser comandado a distância.',
    genres: [
      {
        id: 878,
        name: 'Ficção científica'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 4247,
    title: 'Scary Movie',
    releaseDate: '2000-07-07T00:00:00.000Z',
    posterPath: '/fVQFPRuw3yWXojYDJvA5EoFjUOY.jpg',
    backdropPath: '/m5dA4JZsj78EBTa2D6imWOAebwB.jpg',
    accent: 2105376,
    creators: ['Keenen Ivory Wayans'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:35:23.246Z',
    synopsis:
      'Depois do assassinato de uma bela colega de classe, um grupo de adolescentes desorientados descobre que há um assassino entre eles. A heroína Cindy Campbell e a sua turma de amigos mauricinhos e patricinhas, tentam se proteger do perigo... Mas uma reporter irritante, Gail Hailstorm, simplesmente não os deixa em paz! Parece familiar? Talvez sim, mas essa história repleta de reviravoltas e surpresas horripilantes e humor ultrajante extrapola no gênero de horror e ação.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 9339,
    title: 'Click',
    releaseDate: '2006-06-23T00:00:00.000Z',
    posterPath: '/oL0k5JA53PyoHSZqKb3cNkhwBCE.jpg',
    backdropPath: '/n6eIm882V7cj0In0xp8QXNItoTp.jpg',
    accent: 2171940,
    creators: ['Frank Coraci'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:36:31.691Z',
    synopsis:
      'Um arquiteto casado e com filhos está cada vez mais frustrado por passar a maior parte de seu tempo trabalhando. Um dia, ele encontra um inventor excêntrico que lhe dá um controle remoto universal, com capacidade de acelerar o tempo.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 584,
    title: '2 Fast 2 Furious',
    releaseDate: '2003-06-05T00:00:00.000Z',
    posterPath: '/6nDZExrDKIXvSAghsFKVFRVJuSf.jpg',
    backdropPath: '/90ooE5SbUEO0OVJHewNO7pgySb6.jpg',
    accent: 12500670,
    creators: ['John Singleton'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:40:37.540Z',
    synopsis:
      'O ex-policial Brian comete uma grande traição, juntando-se a um amigo ex-presidiário no transporte de dinheiro sujo para uma importadora-exportadora muito suspeita.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 53,
        name: 'Thriller'
      }
    ]
  },
  {
    id: 1250,
    title: 'Ghost Rider',
    releaseDate: '2007-01-15T00:00:00.000Z',
    posterPath: '/4quwR1VwZouD0YF9AaD72kQAjxH.jpg',
    backdropPath: '/zbV32WKHFuEYLXLTpr0rmVjQn11.jpg',
    accent: 3552053,
    creators: ['Mark Steven Johnson'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:41:01.377Z',
    synopsis:
      'Johnny Blaze trabalha como dublê e piloto de motocicleta. Há muito tempo, ele fez um pacto com Mefisto para proteger as duas pessoas que mais amava: seu pai, Barton, e sua namorada de adolescência, Roxanne Simpson. Em troca, Johnny se transforma no Motoqueiro Fantasma, o justiceiro de alguns demônios bastante cruéis. Forçado a obedecer Mefisto, Johnny decide enfrentá-lo de forma a usar sua maldição para proteger pessoas inocentes.',
    genres: [
      {
        id: 53,
        name: 'Thriller'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 1593,
    title: 'Night at the Museum',
    releaseDate: '2006-12-20T00:00:00.000Z',
    posterPath: '/pDsAAYf6Zn0yiAGJ6lYGs6hoZ4E.jpg',
    backdropPath: '/1ZVlzOBYCggLzvVYHK7Im6LohjC.jpg',
    accent: 2367520,
    creators: ['Shawn Levy'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:43:14.829Z',
    synopsis:
      'Quando Larry Daley é contratado como guarda noturno no museu, ele logo descobre que todos os seres do museu ganham vida após o pôr-do-sol. Logo de cara, Larry se vê frente a frente com um brincalhão esqueleto de T. Rex, mas também é cercado por exércitos de minúsculos soldados romanos e por caubóis armados. Para completar, há um macaquinho endiabrado que o deixa maluco! Mas talvez ele consiga descobrir um modo de controlar o caos e tornar-se um herói aos olhos de seu filho.',
    genres: [
      {
        id: 14,
        name: 'Fantasia'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 854,
    title: 'The Mask',
    releaseDate: '1994-07-29T00:00:00.000Z',
    posterPath: '/jPC2eYub74zwf2tPGVtzSlBW6Oy.jpg',
    backdropPath: '/bQlw59HncOXX9alFlOYKHAvSnm.jpg',
    accent: 4465184,
    creators: ['Chuck Russell'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:43:46.931Z',
    synopsis:
      'Em Edge City vive Stanley Ipkiss, um cara decente que trabalha em um banco, mas é socialmente desajeitado e sem muito sucesso com as mulheres. Após um dos piores dias da sua vida, ele acha no mar a estranha máscara de Loki, um deus escandinavo. Quando Stanley coloca a máscara, se transforma em "O Máskara", um ser com o rosto verde que possui a coragem para fazer as coisas mais arriscadas e divertidas que Stanley receia fazer, inclusive flertar com Tina Carlyle, a bela e sensual cantora que se apresenta no Coco Bongo, a discoteca do momento. O Máskara tem velocidade sobre-humana e um humor não-convencional e, enquanto isto, o gângster Dorian Tyrrell, que namora Tina, se esforça para destruir o Máskara e se apoderar da máscara para usar seus poderes para o mal.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 14,
        name: 'Fantasia'
      },
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 218,
    title: 'The Terminator',
    releaseDate: '1984-10-26T00:00:00.000Z',
    posterPath: '/qvktm0BHcnmDpul4Hz01GIazWPr.jpg',
    backdropPath: '/ffdqHMWkh1h9MABwIfbfRJhgFW6.jpg',
    accent: 2039327,
    creators: ['James Cameron'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:44:17.466Z',
    synopsis:
      'Em um futuro próximo, a guerra entre humanos e máquinas foi iniciada. Com a tecnologia a seu dispor, um plano inusitado é arquitetado pelas máquinas ao enviar para o passado um andróide com a missão de matar a mãe daquele que viria a se transformar num líder e seu pior inimigo. Contudo, os humanos também conseguem enviar seu representante para proteger a mulher e tentar garantir o futuro da humanidade.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 53,
        name: 'Thriller'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 5548,
    title: 'RoboCop',
    releaseDate: '1987-07-17T00:00:00.000Z',
    posterPath: '/hHtOgGb3NihlyRATHlKPaFApbrd.jpg',
    backdropPath: '/xcaX6BZ1JUPSVMH2gBkWIckLLaA.jpg',
    accent: 1843753,
    creators: ['Paul Verhoeven'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:44:41.328Z',
    synopsis:
      'Em uma Detroit violenta e quase apocalíptica, a malvada corporação Omni Consumer Products (OCP) ganha um contrato do governo municipal para privatizar a força policial. Para testar seus ciborgues de erradicação do crime, a empresa leva o policial de rua Alex Murphy a um confronto armado com o senhor do crime Boddicker para que eles possam usar seu corpo para apoiar seu protótipo não testado do RoboCop. Mas quando RoboCop descobre os planos nefastos da empresa, ele se volta contra seus mestres.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 53,
        name: 'Thriller'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 562,
    title: 'Die Hard',
    releaseDate: '1988-07-15T00:00:00.000Z',
    posterPath: '/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg',
    backdropPath: '/bvk2AAH64lP2YZs02Q3jskfHT8j.jpg',
    accent: 2236962,
    creators: ['John McTiernan'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:45:44.915Z',
    synopsis:
      'O policial de Nova York John McClane está visitando sua família no Natal. Ele participa de uma confraternização de fim de ano na sede da empresa japonesa em que a esposa trabalha. A festa é interrompida por terroristas que invadem o edifício de luxo. McClane não demora a perceber que não há ninguém para salvá-los, a não ser ele próprio.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 53,
        name: 'Thriller'
      }
    ]
  },
  {
    id: 425,
    title: 'Ice Age',
    releaseDate: '2002-03-14T00:00:00.000Z',
    posterPath: '/gLhHHZUzeseRXShoDyC4VqLgsNv.jpg',
    backdropPath: '/tyVAGH1vw9JDgxPyTUQPn91nIYc.jpg',
    accent: 2659793,
    creators: ['Chris Wedge'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:46:12.227Z',
    synopsis:
      'Vinte mil anos atrás, num mundo coberto de gelo, o mamute Manfred e a preguiça Sid resgatam um bebê humano órfão. Agora, os dois vão enfrentar muitas aventuras até devolver o filhote de gente à sua tribo, que migrou para um novo acampamento.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 27578,
    title: 'The Expendables',
    releaseDate: '2010-08-07T00:00:00.000Z',
    posterPath: '/j09ZkH6R4JWVylBcDai1laCmGw7.jpg',
    backdropPath: '/yBv9RxlWPXRCvjMFsrmB1pxwWo6.jpg',
    accent: 14277081,
    creators: ['Sylvester Stallone'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:46:32.681Z',
    synopsis:
      'Um grupo de mercenários, liderado por Barney Ross, e seus homens de confiança aceitam uma missão que parece ser rotineira: uma operação secreta, a mando da Igreja, para invadir o país sul-americano de Vilena e derrubar seu ditador. Não demora muito para o grupo perceber que a missão é uma operação suicida. Presos em uma perigosa teia de traições, mas sabendo que um inocente está em perigo, Barney e seus homens decidem finalizar o trabalho.',
    genres: [
      {
        id: 53,
        name: 'Thriller'
      },
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 28,
        name: 'Ação'
      }
    ]
  },
  {
    id: 808,
    title: 'Shrek',
    releaseDate: '2001-05-18T00:00:00.000Z',
    posterPath: '/zscUsmzDJFZjUY8f8BQqMSWlmNQ.jpg',
    backdropPath: '/2Biv1mSzaaxWOqvcnDZn4GcYEAb.jpg',
    accent: 2565400,
    creators: ['Andrew Adamson', 'Vicky Jenson'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:46:49.540Z',
    synopsis:
      'Em um pântano distante vive Shrek, um ogro solitário que vê, sem mais nem menos, sua vida ser invadida por uma série de personagens de contos de fada. Todos eles foram expulsos de suas casas pelo maligno Lorde Farquaad. Determinado a recuperar a tranquilidade, Shrek faz um acordo com Farquaad: todos os personagens poderão retornar aos seus lares se ele e seu amigo Burro resgatarem uma princesa que foi aprisionada por um dragão.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 14,
        name: 'Fantasia'
      },
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 1246,
    title: 'Rocky Balboa',
    releaseDate: '2006-12-20T00:00:00.000Z',
    posterPath: '/byBlJvZwCqgtIwrZNv0pyE974jC.jpg',
    backdropPath: '/fsJn2mPXMhauXsEpNTtFqDdjSQt.jpg',
    accent: 2171169,
    creators: ['Sylvester Stallone'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:48:28.566Z',
    synopsis:
      'Rocky, aposentado há muito tempo, trabalha em um restaurante na Filadélfia e lamenta a perda de sua amada mulher, Adrian. Com saudade de seus dias de glória, ele pretende voltar ao ringue e aceita o desafio de lutar contra o atual campeão mundial dos pesos pesados, Mason "the Line" Dixon.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      }
    ]
  },
  {
    id: 1396,
    title: 'Breaking Bad',
    releaseDate: '2008-01-20T00:00:00.000Z',
    posterPath: '/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg',
    backdropPath: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    accent: 5805461,
    creators: ['Vince Gilligan'],
    seasonCount: 5,
    watched: false,
    createdAt: '2026-11-17T22:51:45.702Z',
    synopsis:
      'Ao saber que tem câncer, um professor passa a fabricar metanfetamina pelo futuro da família, mudando o destino de todos.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 1402,
    title: 'The Walking Dead',
    releaseDate: '2010-10-31T00:00:00.000Z',
    posterPath: '/ng3cMtxYKt1OSQYqFlnKWnVsqNO.jpg',
    backdropPath: '/rAOjnEFTuNysY7bot8zonhImGMh.jpg',
    accent: 2565400,
    creators: ['Frank Darabont'],
    seasonCount: 11,
    watched: false,
    createdAt: '2026-11-17T22:52:15.054Z',
    synopsis:
      'Nos Estados Unidos pós-apocalíptico, um pequeno grupo de sobreviventes segue viajando à procura de uma nova casa longe dos mortos-vivos. O desespero por segurança e suprimentos os coloca constantemente à beira da sanidade.',
    genres: [
      {
        id: 10759,
        name: 'Action & Adventure'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 10765,
        name: 'Sci-Fi & Fantasy'
      }
    ]
  },
  {
    id: 254,
    title: 'King Kong',
    releaseDate: '2005-12-12T00:00:00.000Z',
    posterPath: '/6a2HY6UmD7XiDD3NokgaBAXEsD2.jpg',
    backdropPath: '/mRM2NB0i3wv4HqxXvwIjEVi4Qqq.jpg',
    accent: 3684408,
    creators: ['Peter Jackson'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:52:36.434Z',
    synopsis:
      'Nova York, 1933. Ann Darrow, uma atriz de vaudeville, enfrenta dificuldades para se sustentar, como vários outros americanos durante a Grande Depressão. Ela caminha pelas ruas de Manhattan pensando na possibilidade de trabalhar em um cabaré, até que a fome a faz roubar uma maçã. Ann é salva pelo cineasta Carl Denham, que oferece a ela o papel principal em sua próxima produção. Inicialmente indecisa, Ann aceita a oferta após saber que o roteirista é o conceituado dramaturgo Jack Driscoll. Na verdade Carl está em apuros, já que o patrocínio para concluir seu filme inacabado foi cancelado e sua antiga atriz principal abandonou o projeto. Apesar dos problemas, Carl embarca a equipe e o elenco de seu filme no cargueiro fretado S.S. Venture. O objetivo da viagem é chegar na Ilha da Caveira, que tem a fama de abrigar uma raça perdida e várias criaturas consideradas extintas.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 28,
        name: 'Ação'
      }
    ]
  },
  {
    id: 217,
    title: 'Indiana Jones and the Kingdom of the Crystal Skull',
    releaseDate: '2008-05-21T00:00:00.000Z',
    posterPath: '/56As6XEM1flWvprX4LgkPl8ii4K.jpg',
    backdropPath: '/p96949hcwUG2BwE6MgKmw0uYNCx.jpg',
    accent: 5583908,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:53:25.705Z',
    synopsis:
      'Durante a Guerra Fria, Indiana Jones e o jovem Mutt buscam a Caveira de Cristal, um objeto místico de grande valor, mas logo percebem que não estão sozinhos. Soviéticos liderados pela cruel Irina Spalko também querem o objeto para tentar dominar o mundo através dele.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 28,
        name: 'Ação'
      }
    ]
  },
  {
    id: 329,
    title: 'Jurassic Park',
    releaseDate: '1993-06-11T00:00:00.000Z',
    posterPath: '/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg',
    backdropPath: '/yDouuYvRwt1Z8oAyi2ZplngPDrZ.jpg',
    accent: 3290937,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:54:04.580Z',
    synopsis:
      'Um parque construído por um milionário tem dinossauros diversos como habitantes, extintos a sessenta e cinco milhões de anos. Isto é possível por ter sido encontrado um inseto fossilizado, que tinha sugado sangue destes dinossauros, de onde pôde-se isolar o DNA, o código químico da vida e, a partir deste ponto, recriá-los em laboratório. Mas, o que parecia ser um sonho se torna um pesadelo, quando a experiência sai do controle de seus criadores.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 8358,
    title: 'Cast Away',
    releaseDate: '2000-12-22T00:00:00.000Z',
    posterPath: '/7lLJgKnAicAcR5UEuo8xhSMj18w.jpg',
    backdropPath: '/oCFVYPXI4IfhtF3GapU2jkDicDI.jpg',
    accent: 12500670,
    creators: ['Robert Zemeckis'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:55:09.383Z',
    synopsis:
      'Durante uma viagem de trabalho para a Malásia, Chuck Noland sofre um acidente de avião e acaba preso em uma ilha deserta como o único sobrevivente. Chuck faz de tudo para sobreviver, sem abrir mão da esperança de um dia voltar para casa.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 18,
        name: 'Drama'
      }
    ]
  },
  {
    id: 953,
    title: 'Madagascar',
    releaseDate: '2005-05-25T00:00:00.000Z',
    posterPath: '/zMpJY5CJKUufG9OTw0In4eAFqPX.jpg',
    backdropPath: '/tPaurpIUskVji5vwV0dhy9pq4Vs.jpg',
    accent: 15850938,
    creators: ['Eric Darnell', 'Tom McGrath'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:55:54.662Z',
    synopsis:
      'O leão Alex é a grande atração do zoológico do Central Park, em Nova York. Ele e seus melhores amigos, a zebra Marty, a girafa Melman e a hipopótamo Gloria, sempre passaram a vida em cativeiro e desconhecem o que é morar na selva. Curioso em saber o que há por trás dos muros do zoo, Marty decide fugir e explorar o mundo. Ao perceberem, Alex, Gloria e Melman decidem partir à sua procura. O trio encontra Marty na estação Grand Central do metrô, mas antes que consigam voltar para casa são atingidos por dardos tranquilizantes e capturados. Embarcados em um navio rumo à África, eles acabam na ilha de Madagascar, onde precisam encontrar meios de sobrevivência em uma selva verdadeira.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 1885,
    title: 'The Karate Kid',
    releaseDate: '1984-06-22T00:00:00.000Z',
    posterPath: '/1mp4ViklKvA0WXXsNvNx0RBuiit.jpg',
    backdropPath: '/j1xaeJZOEOiVBD1rk3dg4YaAk23.jpg',
    accent: 9906459,
    creators: ['John G. Avildsen'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:58:35.423Z',
    synopsis:
      'O adolescente Daniel LaRusso se envolve com a ex-namorada de um mau caráter na escola e passa a ser atormentado por sua gangue. Para sua sorte, ele contará com os ensinamentos de um mestre de karatê, o senhor Miyagi, que o prepara para autodefesa e também para um importante campeonato.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 1000837,
    title: 'Ainda Estou Aqui',
    releaseDate: '2024-09-19T00:00:00.000Z',
    posterPath: '/gZnsMbhCvhzAQlKaVpeFRHYjGyb.jpg',
    backdropPath: '/x0pkoGlwWdkzRxgQioD3cUG0awu.jpg',
    accent: 10077658,
    creators: ['Walter Salles'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:58:52.508Z',
    synopsis:
      'No início da década de 1970, o Brasil enfrenta o endurecimento da ditadura militar. No Rio de Janeiro, a família Paiva – Rubens, Eunice e seus cinco filhos – vive à beira da praia em uma casa de portas abertas para os amigos. Um dia, Rubens Paiva é levado por militares à paisana e desaparece.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 36,
        name: 'História'
      }
    ]
  },
  {
    id: 76341,
    title: 'Mad Max: Fury Road',
    releaseDate: '2015-05-13T00:00:00.000Z',
    posterPath: '/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg',
    backdropPath: '/uT895WNwm0aIJRtGizcQhrejWUo.jpg',
    accent: 403510,
    creators: ['George Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T22:59:36.762Z',
    synopsis:
      'Em um mundo apocalíptico, Max Rockatansky acredita que a melhor forma de sobreviver é não depender de ninguém. Porém, após ser capturado pelo tirano Immortan Joe e seus rebeldes, Max se vê no meio de uma guerra mortal, iniciada pela imperatriz Furiosa que tenta salvar um grupo de garotas. Também tentando fugir, Max aceita ajudar Furiosa. Dessa vez, o tirano Joe está ainda mais implacável pois teve algo insubstituível roubado.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 1576,
    title: 'Resident Evil',
    releaseDate: '2002-03-15T00:00:00.000Z',
    posterPath: '/lYz5UzMJX6pNtu8yAOBxQ32L9Nm.jpg',
    backdropPath: '/WcmrlndXAPw3a2l9VJw9hHeKOo.jpg',
    accent: 2764857,
    creators: ['Paul W. S. Anderson'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:00:16.386Z',
    synopsis:
      'Uma equipe de comando militar composta por civis deve lutar contra mortos-vivos carnívoros, cães mutantes e defesas mortíferas de um super computador, antes que um vírus solto consuma a humanidade, nesta adaptação do sucesso da série de vídeo-games!',
    genres: [
      {
        id: 27,
        name: 'Terror'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 14161,
    title: '2012',
    releaseDate: '2009-10-10T00:00:00.000Z',
    posterPath: '/c2PkTPT5D9zB8SIm5wNlDAANEqM.jpg',
    backdropPath: '/4P71rDf6roxVskbvdcbNayVMpXd.jpg',
    accent: 2569271,
    creators: ['Roland Emmerich'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:02:21.216Z',
    synopsis:
      'Bilhões de habitantes da Terra não estão cientes de que o planeta tem uma data de expiração. Com os avisos de um cientista norte-americano, os líderes mundiais começam os preparativos secretos para a sobrevivência de alguns membros da sociedade. Quando o cataclisma global finalmente ocorre, o fracassado escritor Jackson Curtis tenta levar sua família para um lugar seguro quando o mundo começa a desmoronar.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 339846,
    title: 'Baywatch',
    releaseDate: '2017-05-25T00:00:00.000Z',
    posterPath: '/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg',
    backdropPath: '/6QmX2BDVr1hIOIPHqnxvp1C1ZZp.jpg',
    accent: 11913428,
    creators: ['Seth Gordon'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:03:34.605Z',
    synopsis:
      'Quando uma perigosa onda de crime atinge o local, o lendário tenente Mitch Buchannon aciona seu esquadrão de elite de salva-vidas durões, para provar que não é preciso usar um distintivo para cumprir sua missão. Junto com um trio de fortes recrutas, incluindo o ex-olímpico Matt Brody, eles vão deixar o surfe de lado e fazer de tudo para derrotar uma cruel empresária, cujos planos infames ameaçam o futuro da praia.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 60574,
    title: 'Peaky Blinders',
    releaseDate: '2013-09-12T00:00:00.000Z',
    posterPath: '/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
    backdropPath: '/dzq83RHwQcnP6WGJ6YkenIqeaa5.jpg',
    accent: 2369848,
    creators: ['Steven Knight'],
    seasonCount: 6,
    watched: false,
    createdAt: '2026-11-17T23:06:18.112Z',
    synopsis:
      'Thomas Shelby e seus irmãos retornam a Birmingham depois de servir no exército britânico durante a Primeira Guerra Mundial. Os Peaky Blinders, a gangue na qual Thomas é líder, controlam a cidade de Birmingham. Mas, como as ambições de Shelby se estendem para além de Birmingham, ele planeja construir o império de negócios que criou e impedir qualquer um que atrapalhar.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 238,
    title: 'The Godfather',
    releaseDate: '1972-03-14T00:00:00.000Z',
    posterPath: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    backdropPath: '/tSPT36ZKlP2WVHJLM4cQPLSzv3b.jpg',
    accent: 2105118,
    creators: ['Francis Ford Coppola'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:06:55.820Z',
    synopsis:
      'Em 1945, Don Corleone é o chefe de uma mafiosa família italiana de Nova York. Ele costuma apadrinhar várias pessoas, realizando importantes favores para elas, em troca de favores futuros. Com a chegada das drogas, as famílias começam uma disputa pelo promissor mercado. Quando Corleone se recusa a facilitar a entrada dos narcóticos na cidade, não oferecendo ajuda política e policial, sua família começa a sofrer atentados para que mudem de posição. É nessa complicada época que Michael, um herói de guerra nunca envolvido nos negócios da família, vê a necessidade de proteger o seu pai e tudo o que ele construiu ao longo dos anos.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 5920,
    title: 'The Mentalist',
    releaseDate: '2008-09-23T00:00:00.000Z',
    posterPath: '/k0kMdO52LpC5JWgd0uWEH7gqcCe.jpg',
    backdropPath: '/rJFqKcmMSttdNP58l0dVzY2NcTA.jpg',
    accent: 12433317,
    creators: ['Bruno Heller'],
    seasonCount: 7,
    watched: false,
    createdAt: '2026-11-17T23:08:10.965Z',
    synopsis:
      'Patrick Jane é famoso por sua habilidade de alta percepção de tudo que está ao seu redor. Ele já quase foi uma celebridade, alegando ser médium vidente, mas agora admite que fingia ter poderes paranormais. Com sua grande habilidade de observação, Patrick trabalha como consultor independente para as autoridades da Califórnia, resolvendo um número considerável de crimes complicados.',
    genres: [
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 9648,
        name: 'Mistério'
      }
    ]
  },
  {
    id: 77169,
    title: 'Cobra Kai',
    releaseDate: '2018-05-02T00:00:00.000Z',
    posterPath: '/5qMupAz4A9EN5Rutrkmov45mNXZ.jpg',
    backdropPath: '/5NrSIzfcBOFI9HRGV4nRYgMGhDU.jpg',
    accent: 12303251,
    creators: ['Josh Heald', 'Hayden Schlossberg', 'Jon Hurwitz'],
    seasonCount: 6,
    watched: false,
    createdAt: '2026-11-17T23:08:15.036Z',
    synopsis:
      'Nesta aclamada série que é continuação dos filmes Karatê Kid, Daniel e Johnny retomam a rivalidade dos tempos de escola.',
    genres: [
      {
        id: 10759,
        name: 'Action & Adventure'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 746036,
    title: 'The Fall Guy',
    releaseDate: '2024-04-24T00:00:00.000Z',
    posterPath: '/e7olqFmzcIX5c23kX4zSmLPJi8c.jpg',
    backdropPath: '/2rjI2uXmjitMAaXVO21r9ao7v2j.jpg',
    accent: 8951737,
    creators: ['David Leitch'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:08:38.353Z',
    synopsis:
      'Colt é um dublê que tem uma tremenda queda pela diretora do filme que está filmando. As coisas começam a dar errado quando o ator principal do filme desaparece.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 79744,
    title: 'The Rookie',
    releaseDate: '2018-10-16T00:00:00.000Z',
    posterPath: '/70kTz0OmjjZe7zHvIDrq2iKW7PJ.jpg',
    backdropPath: '/6iNWfGVCEfASDdlNb05TP5nG0ll.jpg',
    accent: 15177476,
    creators: ['Alexi Hawley'],
    seasonCount: 9,
    watched: false,
    createdAt: '2026-11-17T23:10:13.893Z',
    synopsis:
      'John Nolan, um homem de 40 anos, deixa para trás sua vida confortável em uma cidade pequena para viver seu sonho de ser um agente policial no Departamento de Polícia de Los Angeles. Como o novato mais velho, ele enfrenta a descrença de seus colegas.',
    genres: [
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 63174,
    title: 'Lucifer',
    releaseDate: '2016-01-25T00:00:00.000Z',
    posterPath: '/ekZobS8isE6mA53RAiGDG93hBxL.jpg',
    backdropPath: '/ta5oblpMlEcIPIS2YGcq9XEkWK2.jpg',
    accent: 9830916,
    creators: ['Tom Kapinos'],
    seasonCount: 6,
    watched: false,
    createdAt: '2026-11-17T23:10:29.593Z',
    synopsis:
      'Entediado com a vida nas trevas, o diabo se muda para Los Angeles, abre um piano-bar e empresta sua sabedoria a uma investigadora de assassinatos.',
    genres: [
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 10765,
        name: 'Sci-Fi & Fantasy'
      }
    ]
  },
  {
    id: 254439,
    title: 'O Candidato Honesto',
    releaseDate: '2014-09-05T00:00:00.000Z',
    posterPath: '/dNFjUdDmyJmAST6qOz2ie10UwTP.jpg',
    backdropPath: '/EqOcsbtYIb9cncsp8mZhDvQHYm.jpg',
    accent: 3550004,
    creators: ['Roberto Santucci'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:12:39.166Z',
    synopsis:
      'João Ernesto Praxedes é um político corrupto, candidato à presidência da República. Ele está no segundo turno das eleições, à frente nas pesquisas, quando recebe uma mandinga da avó, fazendo com que ele não possa mais mentir. Agora começa o problema: como vencer uma eleição falando apenas a verdade?',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 920,
    title: 'Cars',
    releaseDate: '2006-06-08T00:00:00.000Z',
    posterPath: '/2Touk3m5gzsqr1VsvxypdyHY5ci.jpg',
    backdropPath: '/sd4xN5xi8tKRPrJOWwNiZEile7f.jpg',
    accent: 4732200,
    creators: ['John Lasseter'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:13:20.546Z',
    synopsis:
      'Ao viajar para a Califórnia, o famoso carro de corridas Relâmpago McQueen se perde e vai parar em Radiator Springs, uma cidadezinha na Rota 66. Ele conhece novos amigos e aprende lições que mudam sua forma de encarar a vida.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 862,
    title: 'Toy Story',
    releaseDate: '1995-11-22T00:00:00.000Z',
    posterPath: '/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg',
    backdropPath: '/8AqWECiUHnz1Crj69uB9vhiK9Le.jpg',
    accent: 9669257,
    creators: ['John Lasseter'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:13:46.395Z',
    synopsis:
      'Buzz Lightyear é o novo e sofisticado astronauta de brinquedo do garoto Andy. Buzz não imaginava que encontraria um rival: Woody, um cowboy de brinquedo que, dominado pelo ciúme, acredita ter perdido um lugar precioso no coração do seu dono. Os dois brinquedos vivem brigando até que vão parar nas garras do vizinho, um verdadeiro destruidor de brinquedos. Agora, mais do que nunca, Buzz e Woody precisam precisam se unir para escapar do perigo. Com a ajuda de seus amigos da caixa de brinquedos, eles vão viver uma incrível aventura.',
    genres: [
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 13,
    title: 'Forrest Gump',
    releaseDate: '1994-06-23T00:00:00.000Z',
    posterPath: '/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg',
    backdropPath: '/66Kn4XWhkuPkJxOJyPEx4U2CUfN.jpg',
    accent: 12113387,
    creators: ['Robert Zemeckis'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:16:21.489Z',
    synopsis:
      'Quarenta anos da história dos Estados Unidos, vistos pelos olhos de Forrest Gump, um rapaz com QI abaixo da média e com boas intenções. Por obra do acaso, ele consegue participar de momentos cruciais, como a Guerra do Vietnã e o Caso Watergate, mas continua pensando no seu amor de infância, Jenny Curran.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 10749,
        name: 'Romance'
      }
    ]
  },
  {
    id: 155,
    title: 'The Dark Knight',
    releaseDate: '2008-07-16T00:00:00.000Z',
    posterPath: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdropPath: '/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg',
    accent: 2106661,
    creators: ['Christopher Nolan'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:16:44.372Z',
    synopsis:
      'Após dois anos desde o surgimento do Batman, os criminosos de Gotham City têm muito o que temer. Com a ajuda do tenente James Gordon e do promotor público Harvey Dent, Batman luta contra o crime organizado. Acuados com o combate, os chefes do crime aceitam a proposta feita pelo Coringa e o contratam para combater o Homem-Morcego.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 53,
        name: 'Thriller'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 98,
    title: 'Gladiator',
    releaseDate: '2000-05-04T00:00:00.000Z',
    posterPath: '/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg',
    backdropPath: '/hND7xAaxxBgaIspp9iMsaEXOSTz.jpg',
    accent: 15979927,
    creators: ['Ridley Scott'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:17:04.042Z',
    synopsis:
      'Nos dias finais do reinado de Marcus Aurelius, o imperador desperta a ira de seu filho Commodus ao tornar pública sua predileção em deixar o trono para Maximus, o comandante do exército romano. Sedento pelo poder, Commodus mata seu pai, assume a coroa e ordena a morte de Maximus, que consegue fugir antes de ser pego e passa a se esconder sob a identidade de um escravo e gladiador do Império Romano.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 9907,
    title: 'Barnyard',
    releaseDate: '2006-08-04T00:00:00.000Z',
    posterPath: '/qB9jFInwUEb2VLhMeKQX17Vdrnp.jpg',
    backdropPath: '/gwX3SeLU9vX3NYJPDW79Vn8bEJN.jpg',
    accent: 112361,
    creators: ['Steve Oedekerk'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:17:53.227Z',
    synopsis:
      'Otis (Kevin James) é um bezerro de bem com a vida, que vive em uma fazenda e adora dançar, cantar e se divertir pregando peças nos humanos. Ao contrário de seus pais, Ben (Sam Elliott) e Miles (Danny Glover), Otis não está preocupado em esconder dos humanos os talentos que os animais da fazenda possuem. Até ser colocado à prova, quando precisa demonstrar coragem e responsabilidade.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 7347,
    title: 'Tropa de Elite',
    releaseDate: '2007-10-05T00:00:00.000Z',
    posterPath: '/lwIXz785N2fXi8hsBr1IXciFlkM.jpg',
    backdropPath: '/huUgrGkCetYSkDl5fMvZCXCbFKl.jpg',
    accent: 1973790,
    creators: ['José Padilha'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:18:33.360Z',
    synopsis:
      'Rio de Janeiro, 1997. Nascimento, capitão da Tropa de Elite do Rio de Janeiro, é designado para chefiar uma das equipes que tem como missão "apaziguar" o Morro do Turano por um motivo que ele considera insensato. Mas ele tem que cumprir as ordens enquanto procura por um substituto. Sua mulher, Rosane, está no final da gravidez e todos os dias lhe pede para sair da linha de frente do batalhão. Pressionado, o capitão sente os efeitos do estresse.Neste clima, é chamado para mais uma emergência num morro. Em meio a um tiroteio em um baile funk, Nascimento e sua equipe têm que resgatar dois aspirantes a oficiais da PM: Neto e Matias. Ansiosos por entrar em ação e impressionados com a eficiência de seus salvadores, os dois se candidatam ao curso de formação da Tropa de Elite.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 82690,
    title: 'Wreck-It Ralph',
    releaseDate: '2012-11-01T00:00:00.000Z',
    posterPath: '/zWoIgZ7mgmPkaZjG0102BSKFIqQ.jpg',
    backdropPath: '/3IFRjBDwtk0DlIsDfJ2zEzLjUBi.jpg',
    accent: 16373176,
    creators: ['Rich Moore'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:19:30.114Z',
    synopsis:
      'Ralph está cansado de ser desprezado no seu próprio jogo de fliperama. Para ganhar a atenção do herói Felix e todos os outros personagens, o vilão tem um plano e sai em busca de uma medalha, com a intenção de provar o seu valor.',
    genres: [
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 22794,
    title: 'Cloudy with a Chance of Meatballs',
    releaseDate: '2009-09-17T00:00:00.000Z',
    posterPath: '/qhOhIKf7QEyQ5dMrRUqs5eTX1Oq.jpg',
    backdropPath: '/doNIj6jX27hhfcbD6GEb22ydLSF.jpg',
    accent: 10934268,
    creators: ['Phil Lord', 'Christopher Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:20:21.225Z',
    synopsis:
      'As invenções de Flint nunca deram certo. Contudo, sua vida melhora quando ele cria uma máquina que faz com que chova comida do céu, mas tudo se descontrola quando a máquina começa a desencadear tornados de esparguete e almôndegas gigantes!',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 21500,
    title: 'Hot Wheels Battle Force 5',
    releaseDate: '2009-08-29T00:00:00.000Z',
    posterPath: '/eVAPZukaKJfkIfnsBxoAbOm6Zsc.jpg',
    backdropPath: '/70h4CXcRIRA0M8rrIZGtUyAVpgd.jpg',
    accent: 5866916,
    creators: [],
    seasonCount: 2,
    watched: false,
    createdAt: '2026-11-17T23:21:18.120Z',
    synopsis:
      'Nesta série, baseada na lendária marca de brinquedo, uma equipe de pilotos de elite de cinco veículos tem a missão de salvar a Terra de duas espécies de invasores alienígenas.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 10765,
        name: 'Sci-Fi & Fantasy'
      },
      {
        id: 10759,
        name: 'Action & Adventure'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 1405,
    title: 'Dexter',
    releaseDate: '2006-10-01T00:00:00.000Z',
    posterPath: '/i8ORB1biusVy703lGxUi5Rle6zA.jpg',
    backdropPath: '/nS5ZSmrX92lu1GYAlXZye1mkDfd.jpg',
    accent: 3614247,
    creators: ['James Manos Jr.'],
    seasonCount: 8,
    watched: false,
    createdAt: '2026-11-17T23:22:52.183Z',
    synopsis:
      'Renomado funcionário da Polícia de Miami, Dexter esconde de todos uma segunda identidade: ele é um assassino em série que mata os criminosos que a polícia não consegue prender.',
    genres: [
      {
        id: 80,
        name: 'Crime'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 9648,
        name: 'Mistério'
      }
    ]
  },
  {
    id: 42009,
    title: 'Black Mirror',
    releaseDate: '2011-12-04T00:00:00.000Z',
    posterPath: '/seN6rRfN0I6n8iDXjlSMk1QjNcq.jpg',
    backdropPath: '/dg3OindVAGZBjlT3xYKqIAdukPL.jpg',
    accent: 1254951,
    creators: ['Charlie Brooker'],
    seasonCount: 7,
    watched: false,
    createdAt: '2026-11-17T23:23:34.935Z',
    synopsis:
      'As histórias bizarras não têm limite nesta série antológica que revela o pior da humanidade, suas maiores invenções e muito mais.',
    genres: [
      {
        id: 10765,
        name: 'Sci-Fi & Fantasy'
      },
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 9648,
        name: 'Mistério'
      }
    ]
  },
  {
    id: 71912,
    title: 'The Witcher',
    releaseDate: '2019-12-20T00:00:00.000Z',
    posterPath: '/AoGsDM02UVt0npBA8OvpDcZbaMi.jpg',
    backdropPath: '/foGkPxpw9h8zln81j63mix5B7m8.jpg',
    accent: 3356993,
    creators: ['Lauren Schmidt Hissrich'],
    seasonCount: 4,
    watched: false,
    createdAt: '2026-11-17T23:24:11.425Z',
    synopsis:
      'O mutante Geralt de Rívia é um caçador de monstros que luta para encontrar seu lugar num mundo onde as pessoas muitas vezes são mais perversas que as criaturas selvagens.',
    genres: [
      {
        id: 10765,
        name: 'Sci-Fi & Fantasy'
      },
      {
        id: 10759,
        name: 'Action & Adventure'
      }
    ]
  },
  {
    id: 1100,
    title: 'How I Met Your Mother',
    releaseDate: '2005-09-19T00:00:00.000Z',
    posterPath: '/b34jPzmB0wZy7EjUZoleXOl2RRI.jpg',
    backdropPath: '/3f8aW6vcYRP6mTZdgXm83BiuB9t.jpg',
    accent: 5662054,
    creators: ['Craig Thomas', 'Carter Bays'],
    seasonCount: 9,
    watched: false,
    createdAt: '2026-11-17T23:24:38.851Z',
    synopsis:
      'No ano de 2030, Ted Mosby, um arquiteto, decide explicar a seus filhos a história de como ele conheceu a mãe deles.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 252,
    title: 'Everybody Hates Chris',
    releaseDate: '2005-09-22T00:00:00.000Z',
    posterPath: '/zX0xZnyReJxtGAqDOS3WcsgpOgx.jpg',
    backdropPath: '/qji729gwCW88RpIIWidlaLTul3V.jpg',
    accent: 10717800,
    creators: ['Chris Rock', 'Ali LeRoi'],
    seasonCount: 4,
    watched: false,
    createdAt: '2026-11-17T23:25:03.868Z',
    synopsis:
      'Para Chris, fazer 13 anos não tem nada de maravilhoso. Ele é o único negro da turma do ensino médio, onde tem uma educação medíocre. É amigo de Greg, e é frequentemente abusado por Joey Caruso. Ambos os pais trabalham e ele cuida de seus dois irmãos. Parece trágico, mas é hilário.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 1418,
    title: 'The Big Bang Theory',
    releaseDate: '2007-09-24T00:00:00.000Z',
    posterPath: '/euKFiO5M125rpngFRBbSW83beeI.jpg',
    backdropPath: '/rwYvhVv0vwbulMwxOfEsuAr1JrT.jpg',
    accent: 6727876,
    creators: ['Chuck Lorre', 'Bill Prady'],
    seasonCount: 12,
    watched: false,
    createdAt: '2026-11-17T23:25:24.525Z',
    synopsis:
      'Leonard e Sheldon são dois jovens cientistas que moram juntos, sabem tudo de física, mas não parecem saber como se relacionar com mulheres. Seus únicos amigos são Howard e Rajesh, mas tudo pode mudar quando conhecem a nova vizinha, a bela Penny, que logo encanta Leonard.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      }
    ]
  },
  {
    id: 18131,
    title: 'Ghostbusters',
    releaseDate: '1986-09-08T00:00:00.000Z',
    posterPath: '/eCFVXOKruQ5Rt5Pv87si2LcnmRU.jpg',
    backdropPath: '/gRMwBmDEhAVJu54Pwli5YKR0VOa.jpg',
    accent: 6895384,
    creators: ['Marc Richards'],
    seasonCount: 1,
    watched: false,
    createdAt: '2026-11-17T23:26:10.212Z',
    synopsis:
      'Os caça-fantasmas é uma série animada de televisão criado pela Filmation e distribuído pela Tribune Entertainment e lançado após o sucesso do filme de 1984 Ivan Reitman e Columbia Pictures\' os caça-fantasmas. Que decorreu de 8 de setembro a 5 de dezembro de 1986 em syndication diurna e produzidos 65 episódios. O desenho foi baseado em um programa de televisão live-action de 1975 intitulado The Ghost Busters. Não é deve ser confundido com o desenho animado The Real Ghostbusters, que foi baseado no filme de 1984, os caça-fantasmas. Columbia Pictures teve de obter os direitos sobre o nome de Filmation para seu filme, e depois os caça-fantasmas foi um sucesso, a Filmation entrou em produção com sua série de animação baseado nos personagens de sua série. A série é tecnicamente chamada simplesmente de "Ghostbusters", mas versões home vídeo usavam o nome de "Ghostbusters da Filmation" para evitar confusão. Reprises do programa atualmente ar no Qubo Night Owl e na rede de televisão Retro. A série também pode ser vista no Hulu.',
    genres: [
      {
        id: 9648,
        name: 'Mistério'
      },
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10762,
        name: 'Kids'
      }
    ]
  },
  {
    id: 285,
    title: "Pirates of the Caribbean: At World's End",
    releaseDate: '2007-05-19T00:00:00.000Z',
    posterPath: '/jGWpG4YhpQwVmjyHEGkxEkeRf0S.jpg',
    backdropPath: '/1jHxkVXMI5s3vRiyiZooUy1shB5.jpg',
    accent: 2236191,
    creators: ['Gore Verbinski'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:26:37.542Z',
    synopsis:
      'Will Turner e Elizabeth Swann unem forças com o Capitão Barbossa para libertarem Jack Sparrow da prisão de Davy Jones. Enquanto isso, a tripulação do barco fantasma O Holandês Voador causa estragos nos Sete Mares. Os amigos devem navegar através de águas perigosas para enfrentarem o pirata chinês São Feng e, finalmente, eles devem escolher em que lado ficar na batalha, pois a vida do pirata está em jogo.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 14,
        name: 'Fantasia'
      },
      {
        id: 28,
        name: 'Ação'
      }
    ]
  },
  {
    id: 12,
    title: 'Finding Nemo',
    releaseDate: '2003-05-30T00:00:00.000Z',
    posterPath: '/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg',
    backdropPath: '/eCynaAOgYYiw5yN5lBwz3IxqvaW.jpg',
    accent: 2367557,
    creators: ['Andrew Stanton'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:31:01.401Z',
    synopsis:
      'Nemo, um jovem peixe-palhaço aventureiro, é inesperadamente levado de sua casa na Grande Barreira de Corais para o aquário do consultório de um dentista. Cabe ao seu preocupado pai Marlin e à simpática mas esquecida peixe Dory trazer Nemo para casa - encontrando tubarões vegetarianos, tartarugas surfistas, medusas hipnóticas, gaivotas esfomeadas e muito mais pelo caminho.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 10681,
    title: 'WALL·E',
    releaseDate: '2008-06-26T00:00:00.000Z',
    posterPath: '/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg',
    backdropPath: '/nYs4ZwnJBK4AgljhvzwNz7fpr3E.jpg',
    accent: 15459546,
    creators: ['Andrew Stanton'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:31:34.683Z',
    synopsis:
      'No ano 2800, num planeta Terra devastado e sem vida, depois de centenas de anos solitários a fazer aquilo para que foi construído - limpar o planeta de lixo - o pequeno robô WALL-E descobre uma nova missão na sua vida quando conhece uma moderna e brilhante robô exploradora chamada EVE. Os dois vão viajar pela galáxia e viver uma aventura emocionante e inesquecível.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 9836,
    title: 'Happy Feet',
    releaseDate: '2006-11-16T00:00:00.000Z',
    posterPath: '/zP4CK9O70P8GDilfTkPm4lrmaks.jpg',
    backdropPath: '/pxsR974ez8bQx0GDixxiKr7pk1o.jpg',
    accent: 174308,
    creators: ['George Miller'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:32:43.179Z',
    synopsis:
      'Os pinguins imperadores nasceram para cantar. Todos eles, a não ser o jovem Mano, que parece ter nascido para sapatear...  Esse comportamento pouco comum para um pinguim acaba cavando a saída de Mano da Terra do Imperador e o lança em um mundo enorme e frio. Acompanhado por amigos e por um bando de pinguins diferentes liderados pelo divertido Amoroso. Mano embarca em uma jornada épica e definitiva para sua vida, que prova que sendo fiel aquilo que acredita, qualquer pessoa pode fazer diferença no mundo.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 640,
    title: 'Catch Me If You Can',
    releaseDate: '2002-12-16T00:00:00.000Z',
    posterPath: '/ctjEj2xM32OvBXCq8zAdK3ZrsAj.jpg',
    backdropPath: '/eS3xZQ1C8lt6mm4K5lTmjbYn2HE.jpg',
    accent: 2630424,
    creators: ['Steven Spielberg'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:33:07.796Z',
    synopsis:
      'Frank Abagnale Jr. já foi médico, advogado e co-piloto, tudo isso com apenas 18 anos. Mestre na arte do disfarce, ele aproveita suas habilidades para viver a vida como quer e praticar golpes milionários, que fazem com que se torne o ladrão de banco mais bem-sucedido da história dos Estados Unidos com apenas 17 anos. Mas em seu encalço está o agente do FBI Carl Hanratty, que usa todos os meios que tem ao seu dispor para encontrá-lo e capturá-lo.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      },
      {
        id: 80,
        name: 'Crime'
      }
    ]
  },
  {
    id: 9408,
    title: "Surf's Up",
    releaseDate: '2007-06-08T00:00:00.000Z',
    posterPath: '/tTDsCVlDA8QR4Dc6t6nERfwl5z.jpg',
    backdropPath: '/Y50RfoNVKIj9dSJavE8uBdN377.jpg',
    accent: 11065576,
    creators: ['Chris Buck', 'Ash Brannon'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:33:35.627Z',
    synopsis:
      'Cadu Maverick (Shia LaBeouf) é um jovem pinguim, que tem o lendário surfista Big Z como ídolo. Um dia ele decide deixar sua família e sua cidade, Shiverpool, na Antártida, para participar do Big Z Memorial Surf Off, um torneio de surf realizado na ilha Pen-Gu. Cadu acredita que caso vença o torneio ganhará respeito e admiração, seu grande sonho. Mas lá ele conhece um veterano surfista chamado Grego (Jeff Bridges), com quem aprende que o campeão nem sempre é aquele que chega em 1º lugar nas competições.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 277834,
    title: 'Moana',
    releaseDate: '2016-10-13T00:00:00.000Z',
    posterPath: '/m5MDZOIFEFlxGiLuAzWzFSsWcye.jpg',
    backdropPath: '/qLVNZFHYUR6Li64He67SWl6BHQe.jpg',
    accent: 1481143,
    creators: ['Ron Clements', 'John Musker'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:34:04.021Z',
    synopsis:
      'Moana Waialiki é uma corajosa jovem, filha do chefe de uma tribo na Oceania, vinda de uma longa linhagem de navegadores. Querendo descobrir mais sobre seu passado e ajudar a família, ela resolve partir em busca de seus ancestrais, habitantes de uma ilha mítica que ninguém sabe onde é. Acompanhada pelo lendário semideus Maui, Moana começa sua jornada em mar aberto, onde enfrenta terríveis criaturas marinhas e descobre histórias do submundo.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 16,
        name: 'Animação'
      }
    ]
  },
  {
    id: 11544,
    title: 'Lilo & Stitch',
    releaseDate: '2002-06-21T00:00:00.000Z',
    posterPath: '/cFuLvQJPoZpuruAtN3rVnMmLIH8.jpg',
    backdropPath: '/AcxbOWUbwtIEDisfuhNGHQNfnMK.jpg',
    accent: 280711,
    creators: ['Chris Sanders', 'Dean DeBlois'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:34:44.344Z',
    synopsis:
      'Lilo é uma garotinha de cinco anos que ama cuidar de animais. Um dia ela adota um cachorro e decide chamá-lo de Stitch. O que ela não sabe é que Stitch é um alienígena e um dos criminosos mais perigosos da galáxia. Agora, para escapar de seus captores que ainda o persegue, Stitch decide se passar por um cachorro comum, criando com o tempo um laço de amizade com Lilo.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 878,
        name: 'Ficção científica'
      }
    ]
  },
  {
    id: 652,
    title: 'Troy',
    releaseDate: '2004-05-13T00:00:00.000Z',
    posterPath: '/a07wLy4ONfpsjnBqMwhlWTJTcm.jpg',
    backdropPath: '/ZPcC5hJh21QiW0jmhMQhZeSoGu.jpg',
    accent: 16250055,
    creators: ['Wolfgang Petersen'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:35:48.961Z',
    synopsis:
      'Quando Páris, o príncipe de Troia, se apaixona por Helena, rainha de Esparta, o rei inicia uma guerra de anos entre os dois reinos. Para vencer, Esparta conta com Aquiles, um guerreiro lendário que comanda um exército próprio.',
    genres: [
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 12,
        name: 'Aventura'
      }
    ]
  },
  {
    id: 73723,
    title: 'The Lorax',
    releaseDate: '2012-03-01T00:00:00.000Z',
    posterPath: '/tePFnZFw5JvjwjQjaKkqDPNMLPU.jpg',
    backdropPath: '/71FjlP0qZPc1iymcHf8u5vXfH50.jpg',
    accent: 10847801,
    creators: ['Chris Renaud'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:36:22.844Z',
    synopsis:
      'O menino Ted (Zac Efron) descobriu que o sonho de sua paixão, a bela Audrey (Taylor Swift), é ver uma árvore de verdade, algo em extinção. Disposto a realizar este desejo, ele embarca numa aventura por uma terra desconhecida, cheia de cor, natureza e árvores. É lá que conhece também o simpático e ao mesmo tempo rabugento Lorax (Danny DeVito), uma criatura curiosa preocupada com o futuro de seu próprio mundo.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 10751,
        name: 'Família'
      }
    ]
  },
  {
    id: 564,
    title: 'The Mummy',
    releaseDate: '1999-04-16T00:00:00.000Z',
    posterPath: '/yhIsVvcUm7QxzLfT6HW2wLf5ajY.jpg',
    backdropPath: '/8zLS8p1tRyWFLRFfmgQq0j5WE6z.jpg',
    accent: 2039582,
    creators: ['Stephen Sommers'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:37:04.092Z',
    synopsis:
      'Em 1926, um grupo de arqueólogos descobre uma tumba na cidade perdida de Hamunaptra. Dentro da tumba é encontrado o corpo de Imhotep, o sacerdote do Faraó Seti, que foi mumificado vivo além de ter recebido a mais terrível das maldições por ter dormido com a amante do faraó e, movido por ciúme doentio e amor, ter matado o Faraó. No entanto, quando um dos membros da expedição lê um manuscrito que foi encontrado pelo grupo e traz Imhotep de volta vida, ele ressurge cheio de ódio e só pensa em reencontrar sua amada e destruir todos que cruzem o seu caminho, trazendo consigo as dez pragas do Egito.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 28,
        name: 'Ação'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 136799,
    title: 'Trolls',
    releaseDate: '2016-10-13T00:00:00.000Z',
    posterPath: '/9VlK2j0THZWzhQPq0W3Oc0IIdBB.jpg',
    backdropPath: '/gXyYOWAkk4FdQU3adK8WFj8nN9J.jpg',
    accent: 3683124,
    creators: ['Mike Mitchell'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:37:41.618Z',
    synopsis:
      'Tronco (Justin Timberlake) parte para uma jornada de descobertas e aventuras ao lado de Poppy (Anna Kendrick), líder dos Trolls. Inicialmente inimigos, conforme os desafios são superados eles descobrem que no fundo combinam.',
    genres: [
      {
        id: 12,
        name: 'Aventura'
      },
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 76492,
    title: 'Hotel Transylvania',
    releaseDate: '2012-09-20T00:00:00.000Z',
    posterPath: '/eJGvzGrsfe2sqTUPv5IwLWXjVuR.jpg',
    backdropPath: '/5rARlA8beRAVXPYzSaF2NoS8Ry5.jpg',
    accent: 3679009,
    creators: ['Genndy Tartakovsky'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-17T23:38:13.232Z',
    synopsis:
      'O Hotel Transilvânia é um resort cinco estrelas que serve de refúgio para que os monstros possam descansar do árduo trabalho de perseguir e assustar os humanos. O local é comandado pelo Conde Drácula, que resolve convidar os amigos para comemorar o 118º aniversário de sua filha, Mavis. O que ele não esperava era que Jonathan, um humano sem noção, fosse aparecer no local justo quando o hotel está repleto de convidados e, ainda por cima, se apaixonasse por Mavis.',
    genres: [
      {
        id: 16,
        name: 'Animação'
      },
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 10751,
        name: 'Família'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 1624,
    title: 'Liar Liar',
    releaseDate: '1997-03-21T00:00:00.000Z',
    posterPath: '/p1habYSdC7oD3WygQ5lynU5G5rV.jpg',
    backdropPath: '/nuDMG0uTaiWFVD6XfHPruum5JOL.jpg',
    accent: 6711589,
    creators: ['Tom Shadyac'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-18T03:01:09.693Z',
    synopsis:
      'Um falante advogado habituado a mentir que, por causa do pedido de aniversário de seu filho, se vê forçado a falar somente a verdade nas próximas 24 horas.',
    genres: [
      {
        id: 35,
        name: 'Comédia'
      },
      {
        id: 14,
        name: 'Fantasia'
      }
    ]
  },
  {
    id: 1393615,
    title: 'Feito Pipa',
    releaseDate: '2026-06-05T00:00:00.000Z',
    posterPath: '/3BFxMOi3HFsOGHEojiRI4hk1500.jpg',
    backdropPath: '/q3U4EThxyLPSN3YV6IBEXNVcKTD.jpg',
    accent: 14018025,
    creators: ['Allan Deberton'],
    seasonCount: 0,
    watched: false,
    createdAt: '2026-11-19T07:29:56.472Z',
    synopsis:
      'Gugu, um menino de quase 12 anos apaixonado por futebol, vive com a avó Dilma, uma professora aposentada que o criou de forma livre e amorosa, em uma vida com segurança e criatividade. Com a saúde da avó fragilizada, Gugu vive seu primeiro desafio quando precisa encarar a possibilidade de morar com seu pai, um homem duro.',
    genres: [
      {
        id: 18,
        name: 'Drama'
      }
    ]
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
