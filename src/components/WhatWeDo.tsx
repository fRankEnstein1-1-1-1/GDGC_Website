import { Code, Globe, Smartphone, Brain, Cloud, Layout } from 'lucide-react'; // Importing specific icons

export default function WhatWeDo() {
  const activities = [
    {
      name: 'Data Structures and Algorithms',
      description: 'Learn and master the core of problem-solving techniques.',
      icon: <Code />,
    },
    {
      name: 'Web Development',
      description: 'Build scalable, dynamic, and interactive websites.',
      icon: <Globe />,
    },
    {
      name: 'App Development',
      description: 'Create user-friendly mobile applications.',
      icon: <Smartphone />,
    },
    {
      name: 'Machine Learning',
      description: 'Dive into artificial intelligence and data-driven solutions.',
      icon: <Brain />,
    },
    {
      name: 'Cloud Computing',
      description: 'Understand cloud infrastructure and deploy applications.',
      icon: <Cloud />,
    },
    {
      name: 'UI/UX Design',
      description: 'Design visually stunning and user-centric interfaces.',
      icon: <Layout />,
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          What We Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group flex flex-col items-center space-y-4 p-6 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-lg rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full text-gray-800 dark:text-gray-200 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                {activity.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors duration-300">
                {activity.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
