const express = require('express');

const router = express.Router();

const events = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    date: 'October 15, 2026',
    description: 'Dive deep into neural networks, LLMs, and the future of AI.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    date: 'November 2, 2026',
    description: 'Master modern frontend frameworks and full-stack architectures.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'cyber',
    title: 'Cybersecurity',
    date: 'November 18, 2026',
    description: 'Learn advanced threat detection and ethical hacking techniques.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    date: 'December 5, 2026',
    description: 'Scale applications with AWS, Azure, and Kubernetes.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  },
];

router.get('/', (req, res) => res.json(events));

router.get('/:id', (req, res) => {
  const event = events.find((e) => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

module.exports = router;
