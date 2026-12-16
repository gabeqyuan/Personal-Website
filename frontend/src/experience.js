export const experiences = [
  {
    id: 'ibm',
    company: 'IBM',
    title: 'Software Developer Intern',
    dates: 'June 2026 – September 2026',
    technologies: ['Python', 'asyncio', 'HTTPX', 'Redis', 'Taskiq', 'Google Cloud', 'OpenTelemetry', 'watsonx.governance'],
    bullets: [
      'Added 32+ metrics to watsonx.governance to track AI agent quality, guardrails, token costs, and latency. Built the connector using five Google Cloud REST APIs.',
      'Reduced Taskiq worker round trips per sync from 19 to 2 with asyncio and Redis-backed rate limiting, and cut the number of runs needed for quality scoring from 28 to 1.',
      'Wrote 185 tests, validated six guardrail dashboard cards against live API data, and verified alert threshold units.',
      'Instrumented Gemini Enterprise and Vertex AI Agent with ADK and OpenTelemetry, and deployed automated evaluations, Model Armor templates, and eight alert policies.',
    ],
  },
  {
    id: 'harvard-mgh',
    company: 'Harvard Medical School & Massachusetts General Hospital',
    title: 'Software Engineering Intern',
    dates: 'May 2025 – August 2025',
    technologies: ['Python', 'PyTorch', 'MATLAB', 'GPU acceleration'],
    bullets: [
      'Reduced brain cancer imaging computation time from 22 minutes to 13 seconds by porting MATLAB maximum likelihood algorithms to PyTorch and using GPU acceleration and vectorized matrix operations.',
      'Scaled processing to more than 15 million imaging events by optimizing matrix operations.',
      'Built a configurable reconstruction pipeline that sped up examination across more than 625 imaging files.',
    ],
  },
  {
    id: 'amex-gbt',
    company: 'American Express Global Business Travel',
    title: 'Summer Analyst Intern',
    dates: 'June 2022 – August 2023',
    technologies: [],
    bullets: [
      'Redesigned the careers website to improve the candidate experience.',
      'Led a cross-functional initiative on employee experience and brand image that resulted in a proposal adopted by the HR leadership team.',
      'Restructured job architecture to support fair compensation distribution after an acquisition.',
    ],
  },
]
