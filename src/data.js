import p1 from './assets/photo-1.jpeg'
import p2 from './assets/photo-2.jpeg'
import p3 from './assets/photo-3.jpeg'
import portrait from './assets/portrait.jpeg'
import thumb from './assets/video-thumb.svg'


export const site = {
  name: 'Yana Singh',
  initials: 'YS',
  tagline: 'Unfiltered style, dance & real talk.',
  intro: 'Creator blending fashion, beauty, dance, and candid thoughts—figuring things out in real time without a script.',
  instagramUser: 'yana.unrehearsed',
  instagramUrl: 'https://instagram.com/yana.unrehearsed',
  email: 'singhyana337@gmail.com',
  portrait,
  heroImage: portrait,
  about: {
    story: [
      'I started posting because I got tired of pretending everything is planned and polished. My page is a mix of high-energy dance, outfit experiments, beauty picks, and honest moments that feel like talking to a close friend.',
      'Whether I am filming a quick reel in dramatic lighting, putting together an effortless look, or sharing unscripted thoughts, I care most about keeping it real, expressive, and fun to watch.'
    ],
    niches: ['Fashion', 'Beauty', 'Dance', 'Lifestyle'],
    statement: 'Still figuring life out—just doing it with great lighting, good outfits, and better music.',
    stats: [
      { value: '14K+', label: 'Monthly views' },
      { value: '7.3K+', label: 'Unique viewers' },
      { value: '80%+', label: 'Non-follower reach' },
      { value: 'India', label: 'Top audience' }
    ]
  }
}


// ✏️ Add more photos by appending to this array
export const photos = [
  { id: 1, src: p1, title: 'Golden Hour & Glow', category: 'Portrait' },
  { id: 2, src: p2, title: 'Soft Glam & Mood', category: 'Portrait' },
  { id: 3, src: p3, title: 'Dot & Key Feature', category: 'Collab' }
]


// ✏️ Add more videos (or Instagram Reels links) by appending here
export const videos = [
  {
    id: 1,
    title: 'Desi Look & Transition Reel',
    image: p1,
    src: 'https://www.instagram.com/reel/Df2NKajPfDw/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    externalUrl: 'https://instagram.com/yana.unrehearsed',
    type: 'Reel'
  },
  {
    id: 2,
    title: 'Dance & Unfiltered Energy Reel',
    image: p2,
    src: '/src/assets/video-2.mp4',
    externalUrl: 'https://instagram.com/yana.unrehearsed',
    type: 'Reel'
  }
]


export const collabs = [
  {
    brand: 'Dot & Key',
    type: 'Campaign',
    note: 'Created a beauty and lip balm showcase reel focused on relatable visuals, clean pacing, and authentic everyday appeal.'
  }
]
