import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github, Linkedin, Instagram } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CoordinatorTeam() {
  const teamCordinators = [
    {
      name: "Prateek Kumar Das",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/prateek.jpg",
      social: {
        instagram: "https://www.instagram.com/legendprateekd/",
      },
    },
    {
      name: "Atharva Jahagirdar",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/atharva_jahagirdar.jpg",
      social: {
        instagram: "https://www.instagram.com/atharva.jahagirdar",
        linkedin: "https://www.linkedin.com/in/atharva-jahagirdar-2203a3285",
        github: "https://github.com/AtharvaJahagirdar13",
      },
    },
    {
      name: "Ram Bobade",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/ram.jpg",
      social: {
        instagram: "https://www.instagram.com/ram_bobade_",
        linkedin: "https://linkedin.com/in/ram-bobade-919b5527a/",
        github: "https://github.com/rambobade",
      },
    },
    {
      name: "Sayali Kulkarni",
      role: "Co-Ordinator",
      description:
        "I am determined to increase my technical knowledge while i work with experienced people also about the event planning and coordinating guidance",
      image: "./team/coordinators/sayali.jpg",
      social: {
        instagram: "https://www.instagram.com/sayali_ku.lk/",
      },
    },
    {
      name: "Sanika Lad",
      role: "Co-Ordinator",
      description:
        "I am determined to grow through hands-on experience, whether it's handling logistics, managing schedules, or working on creative aspects.",
      image: "./team/coordinators/sanika.jpg",
      social: {
        instagram: "https://www.instagram.com/saniikaaaax",
      },
    },
    {
      name: "Anay Deshpande",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/anay.jpg",
      social: {
        instagram: "",
      },
    },
    {
      name: "Atharva Avhad",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/atharva_avhad.jpg",
      social: {
        instagram: "",
      },
    },
    {
      name: "Nirmiti Bait",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./team/coordinators/nirmiti.jpg",
      social: {
        instagram: "https://www.instagram.com/_nirmitiiiii",
      },
    },
  ];

  const pastTeamCordinators = [
    {
      name: "Erica Prasad",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./img/Team/EricaPrasad_Co-Ordinator.jpg",
      social: {
        instagram:
          "https://instagram.com/erica_prasad?utm_source=qr&igshid=MThlNWY1MzQwNA==",
        github: "https://github.com/EricaPrasad",
        linkedin: "https://www.linkedin.com/in/erica-prasad-92ab64255/",
      },
    },
    {
      name: "Harsh Chaudhari",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./img/Team/HarshChaudhari_SE_Co-Ordinator.jpg",
      social: {
        instagram: "https://www.instagram.com/harsh_chaudhari_212/",
        github: "https://github.com/Harshh212",
        linkedin: "https://www.linkedin.com/in/harsh-chaudhari-a8570725b/",
      },
    },
    {
      name: "Moin Khan",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./img/Team/Moin_Co-Ordinator.jpg",
      social: {
        instagram: "https://www.instagram.com/moink_17/",
        github: "https://github.com/moink7",
        linkedin: "https://www.linkedin.com/in/moin-khan-746a45276/",
      },
    },
    {
      name: "Swayam Dalvi",
      role: "Co-Ordinator",
      description:
        "I'm here to support our leads. As a Coordinator, my role is to help make their vision a reality, ensuring smooth execution every step of the way.",
      image: "./img/Team/Swayam_Co-Ordinator.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/swayam-dalvi-223483260/",
      },
    },
  ];

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Team Co-ordinators
        </h2>
        <Tabs defaultValue="2024-25" className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2 mx-auto">
            <TabsTrigger value="2024-25">2024-25</TabsTrigger>
            <TabsTrigger value="2023-24">2023-24</TabsTrigger>
          </TabsList>
          <TabsContent value="2024-25" className="mt-8">
            <div className="gap-8 flex-wrap flex justify-center">
              {teamCordinators.map((member, index) => (
                <Card
                  key={index}
                  className="isolate max-w-80 min-w-80 shover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-10 dark:backdrop-filter dark:backdrop-blur-3xl"
                >
                  <CardHeader>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-56 h-56 object-cover rounded-full mx-auto"
                    />
                    <CardTitle className="text-center text-gray-900 dark:text-white">
                      {member.name}
                    </CardTitle>
                    <CardDescription className="text-center text-gray-700 dark:text-gray-300">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="mb-4 text-gray-700 dark:text-gray-300">
                      {member.description}
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Github className="h-6 w-6" />
                      </a>
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Linkedin className="h-6 w-6" />
                      </a>
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Instagram className="h-6 w-6" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="2023-24" className="mt-8">
            <div className="gap-8 flex-wrap flex justify-center">
              {pastTeamCordinators.map((member, index) => (
                <Card
                  key={index}
                  className="isolate max-w-80 min-w-80 shover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-10 dark:backdrop-filter dark:backdrop-blur-3xl"
                >
                  <CardHeader>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-56 h-56 object-cover rounded-full mx-auto"
                    />
                    <CardTitle className="text-center text-gray-900 dark:text-white">
                      {member.name}
                    </CardTitle>
                    <CardDescription className="text-center text-gray-700 dark:text-gray-300">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="mb-4 text-gray-700 dark:text-gray-300">
                      {member.description}
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Github className="h-6 w-6" />
                      </a>
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Linkedin className="h-6 w-6" />
                      </a>
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        <Instagram className="h-6 w-6" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
