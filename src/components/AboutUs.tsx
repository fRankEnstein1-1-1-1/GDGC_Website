import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Rocket,Lightbulb,Users } from 'lucide-react';

export default function AboutUs() {
  const cards = [
    {
      title: 'Concept of GDGC',
      description: 'Google-backed university clubs fostering web and app development, DSA, etc, learning, collaboration, and networking among students interested in Google technologies.',
      icon: <Rocket className='mr-2'/>,
    },
    {
      title: 'Why GDGC?',
      description: 'GDGCs are university groups endorsed by Google, offering tech workshops and networking for students to learn about Google tech and collaborate on projects. Great for skill-building and industry connections. ',
      icon: <Lightbulb className='mr-2'/>,
    },
    {
      title: 'Target audience',
      description: 'University students interested in DSA, web and app development etc, seeking to enhance their skills, collaborate on projects, and connect with a community passionate about Google technologies.',
      icon: <Users className='mr-2'/>,
    },
  ]

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">About Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card key={index} className="bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader className='flex justify-between'>
                <div className="flex items-center">
                {card.icon}
                <CardTitle className="text-xl text-gray-900 dark:text-white">
                  {card.title}
                </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700 dark:text-gray-300">{card.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

