import discoverWorldly from './assets/discoverworldly-live.jpg'
import patriotsPredictor from './assets/patriots-feature.jpg'

export const projects = [
  {
    id: 'discoverworldly',
    period: 'October 2025 · HackHarvard',
    name: 'DiscoverWorldly',
    description: 'Explore what people are listening to around the world on an interactive 3D globe.',
    bullets: [
      'Mapped listening trends by region and added top-track previews.',
      'Built swipe-based recommendations with Gemini that turn listening preferences into 15-track Spotify playlists.',
      'Connected Spotify OAuth to let users save curated playlists to their own libraries.',
    ],
    cover: discoverWorldly,
    coverAlt: 'DiscoverWorldly’s interactive music discovery interface',
    live: 'https://discover-worldly.vercel.app/',
    github: 'https://github.com/gabeqyuan/discover-worldly',
    technologies: ['Next.js', 'Mapbox', 'Spotify API', 'Gemini API'],
  },
  {
    id: 'patriots-win-predictor',
    period: '2025 NFL season',
    name: 'Patriots Win Predictor',
    description: 'Predict New England Patriots game outcomes with a model trained on historical NFL data.',
    bullets: [
      'Trained a PyTorch model on historical NFL data to estimate game win probabilities.',
      'Served predictions through a Flask API and visualized probabilities across the 2025 Patriots schedule.',
    ],
    cover: patriotsPredictor,
    coverAlt: 'Illustrative Patriots Win Predictor interface with a sample New England–Buffalo matchup',
    coverLabel: 'Interface concept',
    github: 'https://github.com/gabeqyuan/patriots-win-predictor',
    technologies: ['Python', 'PyTorch', 'Flask', 'React', 'Tailwind CSS'],
  },
]
