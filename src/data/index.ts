export interface Film {
  id: number
  slug: string
  title: string
  genres: string
  duration: string
  age_rating: string
  status: 'now' | 'soon'
  poster: string
  language: string
  is_3d: boolean
  is_vip: boolean
  release_date?: string
  description: string
  trailer?: string  // YouTube / Vimeo URL — необязательное поле
}

export interface Hall {
  id: number
  name: string
  type: 'regular' | '3d' | 'vip'
  rows: number
  seats_per_row: number
}

export interface Screening {
  id: number
  film_id: number
  hall_id: number
  time: string
  date: string
  price: number
}

export interface Promotion {
  id: number
  title: string
  badge: string
  description: string
  validity_text: string
}

export const config = {
  name: 'Кинотеатр «Мир»',
  address: 'ул. Токтогула 45, Манас',
  phone: '+996 312 123-456',
  email: 'info@kinomirkb.kg',
  working_hours: 'Ежедневно 09:00–01:00',
  about_text: 'Современный кинотеатр в сердце Манаса. Три зала, VIP-зоны и лучшие премьеры мирового кино.',
  stat_halls: '3',
  stat_seats: '400+',
  stat_films: '15+',
  stat_quality: 'IMAX',
  instagram_url: '',
  facebook_url: '',
  telegram_url: '',
}

export const hero = {
  badge_text: '🎬 Кино в сердце города',
  title: 'Твой мир большого кино',
  title_highlight: 'большого',
  subtitle: 'Три современных зала, VIP-сеансы, лучшие премьеры — всё это в кинотеатре «Мир» в самом центре Манаса.',
  btn_primary_text: '🎟 Купить билет',
  btn_secondary_text: '📅 Расписание',
}

export const halls: Hall[] = [
  { id: 1, name: 'Зал 1', type: 'regular', rows: 8, seats_per_row: 12 },
  { id: 2, name: 'Зал 2 · 3D', type: '3d', rows: 7, seats_per_row: 10 },
  { id: 3, name: 'Зал 3 VIP', type: 'vip', rows: 5, seats_per_row: 8 },
]

export const films: Film[] = [
  {
    id: 1, slug: 'megapolis',
    title: 'Мегаполис', genres: 'Фантастика · Драма',
    duration: '2 ч 16 мин', age_rating: '16+',
    status: 'now', poster: '/poster1.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    description: 'Визионерский эпос Фрэнсиса Форда Копполы о городе будущего и борьбе за его душу.',
    trailer: 'https://www.youtube.com/watch?v=G10etzNiJJo',
  },
  {
    id: 2, slug: 'dune-3',
    title: 'Дюна: Часть 3', genres: 'Фантастика · Приключения',
    duration: '2 ч 38 мин', age_rating: '12+',
    status: 'now', poster: '/poster2.svg',
    language: 'Русский', is_3d: true, is_vip: false,
    description: 'Завершение эпической трилогии о песчаной планете Арракис.',
    trailer: 'https://www.youtube.com/watch?v=8g18jFHCLXk',
  },
  {
    id: 3, slug: 'gladiator-2',
    title: 'Гладиатор 2', genres: 'Боевик · История · Эпос',
    duration: '2 ч 28 мин', age_rating: '16+',
    status: 'now', poster: '/poster3.svg',
    language: 'Русский', is_3d: false, is_vip: true,
    description: 'Возвращение в Древний Рим — арена, кровь и честь.',
    trailer: 'https://www.youtube.com/watch?v=L7At9Ckgfhk',
  },
  {
    id: 4, slug: 'furyosa',
    title: 'Фурёса', genres: 'Боевик · Постапокалипсис',
    duration: '2 ч 29 мин', age_rating: '18+',
    status: 'now', poster: '/poster4.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    description: 'Предыстория Фуриосы в безжалостном мире Безумного Макса.',
    trailer: 'https://www.youtube.com/watch?v=XJMuhwVlca4',
  },
  {
    id: 5, slug: 'venom',
    title: 'Веном: Последний танец', genres: 'Супергерои · Боевик',
    duration: '2 ч 19 мин', age_rating: '16+',
    status: 'soon', poster: '/poster5.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    release_date: '2025-06-15',
    description: 'Последний танец с симбиотом. Финальная глава трилогии.',
    trailer: 'https://www.youtube.com/watch?v=nPT_H8mhTa0',
  },
  {
    id: 6, slug: 'joker-2',
    title: 'Джокер: Безумие на двоих', genres: 'Психологический триллер · Мюзикл',
    duration: '2 ч 18 мин', age_rating: '18+',
    status: 'soon', poster: '/poster6.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    release_date: '2025-07-01',
    description: 'Артур Флек в мюзикальном продолжении своей истории.',
    trailer: 'https://www.youtube.com/watch?v=xa9ENy5BBHo',
  },
  {
    id: 7, slug: 'deadpool-3',
    title: 'Дедпул & Росомаха 2', genres: 'Комедия · Супергерои',
    duration: '2 ч 7 мин', age_rating: '18+',
    status: 'now', poster: '/poster7.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    description: 'Болтливый наёмник снова возвращается с новыми приключениями.',
    trailer: 'https://www.youtube.com/watch?v=73_1biulkYk',
  },
  {
    id: 8, slug: 'salt-2',
    title: 'Агент Солт 2', genres: 'Боевик · Триллер',
    duration: '2 ч 0 мин', age_rating: '16+',
    status: 'soon', poster: '/poster8.svg',
    language: 'Русский', is_3d: false, is_vip: false,
    release_date: '2025-08-10',
    description: 'Агент Солт возвращается с новой секретной миссией.',
  },
]

export const screenings: Screening[] = [
  { id: 1, film_id: 1, hall_id: 1, time: '10:00', date: 'today', price: 350 },
  { id: 2, film_id: 2, hall_id: 2, time: '11:30', date: 'today', price: 450 },
  { id: 3, film_id: 3, hall_id: 3, time: '13:00', date: 'today', price: 550 },
  { id: 4, film_id: 7, hall_id: 1, time: '14:30', date: 'today', price: 350 },
  { id: 5, film_id: 4, hall_id: 2, time: '16:00', date: 'today', price: 450 },
  { id: 6, film_id: 1, hall_id: 3, time: '17:30', date: 'today', price: 550 },
  { id: 7, film_id: 2, hall_id: 1, time: '19:00', date: 'today', price: 350 },
  { id: 8, film_id: 7, hall_id: 2, time: '20:30', date: 'today', price: 450 },
  { id: 9, film_id: 3, hall_id: 3, time: '22:00', date: 'today', price: 550 },
  { id: 10, film_id: 1, hall_id: 2, time: '10:30', date: 'tomorrow', price: 450 },
  { id: 11, film_id: 4, hall_id: 1, time: '13:30', date: 'tomorrow', price: 350 },
  { id: 12, film_id: 7, hall_id: 3, time: '16:00', date: 'tomorrow', price: 550 },
  { id: 13, film_id: 2, hall_id: 1, time: '19:00', date: 'tomorrow', price: 350 },
  { id: 14, film_id: 3, hall_id: 2, time: '21:30', date: 'tomorrow', price: 450 },
]

export const promotions: Promotion[] = [
  {
    id: 1,
    title: 'Вторник — день студента',
    badge: '🎓 Студентам',
    description: 'Каждый вторник скидка 30% на все сеансы по студенческому билету.',
    validity_text: 'До 31 декабря 2026',
  },
  {
    id: 2,
    title: 'Семья в кино',
    badge: '👨‍👩‍👧 Семейный',
    description: '4 билета по цене 3 на утренние сеансы в выходные дни.',
    validity_text: 'Каждые выходные',
  },
  {
    id: 3,
    title: 'Ночной сеанс',
    badge: '🌙 Ночной',
    description: 'Сеансы после 22:00 — скидка 20%. Атмосфера особенная!',
    validity_text: 'Пятница и суббота',
  },
]

export function getFilmById(id: number) {
  return films.find(f => f.id === id)
}

export function getHallById(id: number) {
  return halls.find(h => h.id === id)
}

export function getScreeningsForFilm(filmId: number, date: string) {
  return screenings.filter(s => s.film_id === filmId && s.date === date)
}

export function getFilmsWithScreenings(date: string) {
  const filmIds = [...new Set(screenings.filter(s => s.date === date).map(s => s.film_id))]
  return filmIds.map(fid => ({
    film: films.find(f => f.id === fid)!,
    screenings: screenings.filter(s => s.film_id === fid && s.date === date)
      .sort((a, b) => a.time.localeCompare(b.time)),
  })).filter(g => g.film)
}

const DAY_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const MONTH_NAMES = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']

export function getDateRange() {
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return {
      key: i === 0 ? 'today' : i === 1 ? 'tomorrow' : `day${i}`,
      dayName: DAY_NAMES[d.getDay()],
      dayNum: d.getDate(),
      monthName: MONTH_NAMES[d.getMonth()],
      label: i === 0 ? 'Сег.' : i === 1 ? 'Зав.' : DAY_NAMES[d.getDay()],
    }
  })
}

export function formatReleaseDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`
}
