import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SkillUps() {
  const campaigns = [
    {
      name: 'Google Cloud Campaign',
      image: '/skill_ups/gccp.jpg',
      description: 'Learn Google Cloud for free from resources provided by Google and with guidance from our Core Team.',
    },
    {
      name: 'Flutter Campaign',
      image: '/skill_ups/flutter.jpg',
      description: 'Learn and get hands-on experience with Flutter under the guidance of our Core Team.',
    },
    {
      name: 'Web Development',
      image: '/skill_ups/webdev.png',
      description: 'Learn and get hands-on experience with web development under the guidance of our Core Team.',
    },
    {
      name: 'Competitive Programming',
      image: '/skill_ups/cp.jpg',
      description: 'Challenge yourself by attempting coding problems and improving your coding skills.',
    },
    {
      name: 'Cyber Security',
      image: '/skill_ups/cybersec.jpeg',
      description: 'Get exclusive access to a Cyber Security course offered by Google.',
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">Skill Ups</h2>
        <div className="gap-8 flex-wrap flex justify-center">
          {campaigns.map((campaign, index) => (
            <Card
              key={index}
              className="max-w-96 min-w-80 overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-lg"
            >
              <div className="relative h-40 w-full">
                <img
                  src={campaign.image}
                  alt={campaign.name}
                  className="object-cover w-full h-full rounded-t-lg"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white text-xl font-semibold">
                  {campaign.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{campaign.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
