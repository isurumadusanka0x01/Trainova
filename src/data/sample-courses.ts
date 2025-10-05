import { Database } from '@/types/database'

type Course = Database['public']['Tables']['courses']['Row']

export const sampleCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to AI and Machine Learning',
    description: 'Learn the fundamentals of artificial intelligence and machine learning. This comprehensive course covers everything from basic concepts to practical implementations using Python and popular ML libraries. You\'ll build real-world projects and understand how AI is transforming industries.',
    short_description: 'Master the basics of AI and ML with hands-on projects and real-world applications.',
    price: 99,
    duration_hours: 12,
    level: 'beginner',
    category: 'Artificial Intelligence',
    instructor: 'Dr. Sarah Chen',
    thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop',
    video_url: 'https://example.com/video1',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    published: true
  },
  {
    id: '2',
    title: 'Blockchain Development Fundamentals',
    description: 'Dive deep into blockchain technology and smart contract development. Learn Solidity, Web3.js, and build decentralized applications (DApps). This course covers Ethereum, smart contracts, DeFi protocols, and the latest trends in blockchain technology.',
    short_description: 'Build decentralized applications and smart contracts from scratch.',
    price: 149,
    duration_hours: 16,
    level: 'intermediate',
    category: 'Blockchain',
    instructor: 'Alex Rodriguez',
    thumbnail_url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop',
    video_url: 'https://example.com/video2',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
    published: true
  },
  {
    id: '3',
    title: 'Quantum Computing Essentials',
    description: 'Explore the fascinating world of quantum computing. Learn quantum algorithms, quantum gates, and quantum programming with Qiskit. Understand how quantum computers work and their potential to revolutionize computing.',
    short_description: 'Discover quantum computing principles and quantum programming techniques.',
    price: 199,
    duration_hours: 20,
    level: 'advanced',
    category: 'Quantum Computing',
    instructor: 'Prof. Michael Zhang',
    thumbnail_url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&h=300&fit=crop',
    video_url: 'https://example.com/video3',
    created_at: '2024-01-25T10:00:00Z',
    updated_at: '2024-01-25T10:00:00Z',
    published: true
  }
]

export const categories = [
  'Artificial Intelligence',
  'Blockchain',
  'Quantum Computing',
  'Cybersecurity',
  'Cloud Computing',
  'Data Science',
  'Web3',
  'IoT',
  'AR/VR'
]

