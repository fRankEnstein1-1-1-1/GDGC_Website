import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, ArrowUpRight } from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Link } from 'react-router-dom';

export default function Events() {
  const events = [
    {
      name: 'Online Info Session',
      date: '2023-08-28',
      description: 'Gave info about all the events, workshops, campaigns, etc., which will happen in this academic year.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-don-bosco-institute-of-technology-mumbai-presents-info-session/',
      background: '/skill_ups/GDSC_DBIT.webp',
    },
    {
      name: 'Placement Awareness Session',
      date: '2023-09-06',
      description: 'Session by experts with strong industry experiences & who were part of the GDSC Community.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-don-bosco-institute-of-technology-mumbai-presents-placement-awareness-session/',
      background: '/events/placementawareness.png',
    },
    {
      name: 'Google Cloud Study Jams',
      date: '2023-10-01',
      description: 'Google Cloud course provided by Google.',
      link: 'https://cloud-leaderboard.vercel.app/',
      background: '/events/cloud_poster.png',
    },
    {
      name: 'GEN-AI Hands-On Session',
      date: '2023-10-16',
      description: 'Gen AI hands-on session by Cloud Expert.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-don-bosco-institute-of-technology-mumbai-presents-gen-ai-workshop/',
      background: '/events/gen_ai.png',
    },
    {
      name: 'Solution Challenge Intro Session',
      date: '2023-12-15',
      description: 'Solution challenge introduction held by finalist of 22, Mehul Aswar.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-k-j-somaiya-institute-of-engineering-and-information-technology-mumbai-presents-2024-solution-challenge-roadmap-info-session/cohost-k-j-somaiya-institute-of-engineering-and-information-technology-mumbai',
      background: '/events/solnchallenge.jpg',
    },
    {
      name: 'Cyber Security Study Jams',
      date: '2023-12-13',
      description: 'Cyber Security course provided by Google.',
      link: 'https://www.kaspersky.co.in/resource-center/definitions/what-is-cyber-security',
      background: '/events/cybersecstudy.jpg',
    },
    {
      name: 'Getting Started with AI/ML',
      date: '2023-12-24 & 2023-12-26',
      description: 'AI/ML intro sessions with Ayushi Gorantyal.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-bharati-vidyapeeth-department-of-engineering-and-technology-navi-mumbai-presents-getting-started-with-aiml/cohost-don-bosco-institute-of-technology-mumbai',
      background: '/events/ai_workshop.jpg',
    },
    {
      name: 'Android Development with Flutter',
      date: '2023-12-05 to 2023-12-07',
      description: 'Flutter workshop conducted by Jess John and Melwin Lewis.',
      link: 'https://gdsc.community.dev/events/details/developer-student-clubs-don-bosco-institute-of-technology-mumbai-presents-android-development-with-flutter/cohost-don-bosco-institute-of-technology-mumbai',
      background: '/events/flutter_workshop.jpg',
    },
    {
      name: 'Google Cloud Graduation Day',
      date: '2024-02-06',
      description: 'Google Cloud completion goodies.',
      link: 'https://drive.google.com/drive/u/2/folders/1zxk1OZsUVTNnfZBkCacfQENlRHDwerGj',
      background: '/events/cloud_poster.png',
    },
    {
      name: 'DSA 45 Days Challenge',
      date: '2024-01-24 to 2024-03-09',
      description: 'DSA course of 45 days taken by members of the core team.',
      link: 'https://docs.google.com/spreadsheets/d/1LTyO4sYHTyXbJVNauzKRlUqL6kD8EsCc5JObOm-cw0E/edit?usp=sharing',
      background: '/events/dsa.jpg',
    },
  ];

  return (
    <section id="events" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Upcoming Events
        </h2>
        <div className="gap-8 flex-wrap flex justify-center">
          {events.map((event, index) => (
            <Card key={index} className="isolate max-w-80 min-w-80 overflow-hidden shover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-10 dark:backdrop-filter dark:backdrop-blur-3xl">
            {/* <Card className="max-w-96 min-w-96 overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300 bg-white dark:bg-gray-800/80 bg-opacity-50 dark:bg-opacity-10 backdrop-filter backdrop-blur-xl rounded-lg"> */}
              <div className="relative h-52 w-full">
                <img
                  src={event.background}
                  alt={event.name}
                  className="object-cover h-full w-full rounded-t-lg"
                />
              </div>
            
            <CardContent className="relative  z-10 p-6 text-white">
              <h2 className="text-gray-900 dark:text-white text-2xl font-bold mb-2">{event.name}</h2>
              <Badge variant="translucent" className="text-gray-900 dark:text-white mb-4 p-1">
                <CalendarDays className=" w-4 h-4 mr-2" />
                {event.date}
              </Badge>
              <p className="mb-4 text-gray-900 dark:text-white text-sm opacity-90">{event.description}</p>
 
                  <ArrowUpRight className="p-4 transperent w-4 h-4 ml-2" />

            </CardContent>
            <CardFooter className="absolute mt-4 bottom-0 left-0 z-10">
              <Link className='z-5' to={event.link}>
              <Button asChild variant="translucent">
                <a
                  // href={event.link}
                  // target="_blank"
                  // rel="noopener noreferrer"
                  className="inline-flex items-center text-gray-900 dark:text-white"
                >
                  Learn More
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              </Link>
            </CardFooter>
          </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
