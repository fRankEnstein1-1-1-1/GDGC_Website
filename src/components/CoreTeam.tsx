import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github, Linkedin, Instagram } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CoreTeam() {
  const teamMembers = [
    {
      name: "Jayesh Wani",
      role: "Lead",
      description:
        "Campus Organizer at GDGC and a full stack developer passionate about Programming and tech",
      image: "/team/jayesh.jpg",
      social: {
        github: "https://github.com/JayeshWani7",
        instagram: "https://www.instagram.com/jayesh_wani7/",
        linkedin: "https://www.linkedin.com/in/jayesh-wani/",
      },
    },
    {
      name: "Umme Atiya",
      role: "Co-Lead",
      description:
        "I'm atiya, a passionate individual with interest in for things that combine creativity and problem-solving skills.",
      image: "/team/atiya.jpg",
      social: {
        github: "https://github.com/UmmeAtiyaa",
        instagram: "#",
        linkedin: "https://www.linkedin.com/in/umme-atiya/",
      },
    },
    {
      name: "Erica Prasad",
      role: "Secretary",
      description:
        "I am Erica, a driven student with a knack for problem-solving, exploring technologies, and tackling real-world challenges.",
      image: "/team/erica.jpg",
      social: {
        github: "https://github.com/EricaPrasad",
        instagram:
          "https://www.instagram.com/erica_prasad?igsh=dzZhNTY1Z3BndnQz",
        linkedin: "https://www.linkedin.com/in/erica-prasad/",
      },
    },
    {
      name: "Shreya Chakraborty",
      role: "Event Head",
      description:
        "Passionate about organizing impactful technological events that foster collaboration and innovation.",
      image: "/team/shreya.jpg",
      social: {
        github: "https://github.com/shreyachak1712",
        instagram: "https://www.instagram.com/shreyachakraborty1712/",
        linkedin:
          "https://www.linkedin.com/in/shreya-sanjay-chakraborty-bb41992a4/",
      },
    },
    {
      name: "Tanush Karane",
      role: "Design Head",
      description:
        "Design Head at GDSC DBIT and a front-end developer.Passionate about using skills in UI/UX design to create impactful experiences.",
      image: "/team/tanush.jpg",
      social: {
        github: "https://github.com/08Tanush",
        instagram: "https://www.instagram.com/tanussh.04/?next=%2F",
        linkedin: "https://www.linkedin.com/in/tanush-karane-75994a31a/",
      },
    },
    {
      name: "Krishna Shirsath",
      role: "Tech Expert",
      description:
        "Tech expert at GDGC,also a full stack developer. I’m passionate about using my skills to create innovative solutions.",
      image: "/team/krishna.jpg",
      social: {
        github: "https://github.com/krishna-254",
        instagram: "https://www.instagram.com/___krishna_s_/",
        linkedin: "http://www.linkedin.com/in/krishna-shirsath",
      },
    },
    {
      name: "Yash Khatpe",
      role: "Web Expert",
      description:
        "I'm Yash Khatpe, Web Expert at GDGC, passionate about building impactful web solutions and enhancing user experiences",
      image: "/team/yash.jpg",
      social: {
        github: "https://github.com/YashKhatpe",
        instagram: "https://www.instagram.com/yash_khatpe6/",
        linkedin: "https://www.linkedin.com/in/yash-khatpe-9091002b2",
      },
    },
    {
      name: "Sanjay Yadav",
      role: "DSA Expert",
      description:
        "DSA expert and GDGC contributor with a keen interest in Data science and analytics.",
      image: "/team/sanjay.jpg",
      social: {
        github: "https://github.com/sanjay-yadav-05",
        instagram: "https://www.instagram.com/venom_05_8483/",
        linkedin: "https://www.linkedin.com/in/sanjay-yadav-2813852ab/",
      },
    },
    {
      name: "Narendra Dukhande",
      role: "DSA Expert",
      description:
        "DSA expert and GDGC contributor with a keen interest in Data science and analytics.",
      image: "/team/narendra.jpg",
      social: {
        github: "https://github.com/narendra3003",
        instagram: "https://www.instagram.com/narendra_3_0",
        linkedin: "https://linkedin.com/in/narendra-dukhande",
      },
    },
    {
      name: "Iqra Munna Shaikh ",
      role: "CyberSec Expert",
      description:
        "I am Iqra, CyberSec expert at GDGC, with a strong interest in cybersecurity and cutting-edge technology.",
      image: "/team/iqra.jpg",
      social: {
        github: "https://github.com/IqraShaikh1",
        linkedin: "https://www.linkedin.com/in/iqra-shaikh-6898111b2",
      },
    },
  ];

  const pastTeamMembers = [
    {
      name: "Shrikrishna Umbare",
      role: "Lead",
      description:
        "I'm Shrikrishna Umbare, leading GDSC at DBIT. Let's dive into tech and innovate together!",
      image: "./img/Team/ShrikrishnaUmbare_Lead.jpg",
      social: {
        instagram: "https://www.instagram.com/shri__krishna__142/",
        github: "https://github.com/shri142",
        linkedin: "https://www.linkedin.com/in/shrikrishna-umbare/",
      },
    },
    {
      name: "Sahil Singh",
      role: "Co-Lead",
      description:
        "Motivated and Passionate full stack Web Developer. I also like watching anime and doing calisthenics.",
      image: "./img/Team/Sahil_CoLead.jpg",
      social: {
        instagram: "https://www.instagram.com/printf_sahil_/",
        github: "https://github.com/Sahil5111",
        linkedin: "https://www.linkedin.com/in/sahilsingh03122003/",
      },
    },
    {
      name: "Omesh Barhate",
      role: "Co-Lead",
      description: "Motivated and Passionate Backend Web Developer.",
      image: "./img/Team/Omesh_CoLead.jpg",
      social: {
        github: "https://github.com/omesh-barhate",
        linkedin: "https://www.linkedin.com/in/omesh-barhate/",
      },
    },
    {
      name: "Dushyant Bhagwat",
      role: "Secretary",
      description:
        "I am a motivated and confident team member with a tech-savvy and enthusiastic approach.",
      image: "./img/Team/Dushyant_Secretary.jpg",
      social: {
        instagram: "https://instagram.com/dushyantbhagwat",
        github: "https://github.com/Dushyantbhagwat",
        linkedin: "https://www.linkedin.com/in/dushyant-bhagwat-144917287",
      },
    },
    {
      name: "Gaven D'costa",
      role: "Web Expert",
      description:
        "Motivated and Ardent full stack Web Developer. I also like watching anime and lifting weights",
      image: "./img/Team/GavenDcosta_WebExpert.jpg",
      social: {
        instagram: "https://www.instagram.com/gavendcosta/",
        github: "https://github.com/GavenDcosta",
        linkedin: "https://www.linkedin.com/in/gaven-dcosta-b18165239/",
      },
    },
    {
      name: "Jess John",
      role: "App Expert",
      description:
        "Eager and passionate about exploring MERN stack and Flutter development",
      image: "./img/Team/JessJohn_AppExpert.jpg",
      social: {
        instagram: "https://www.instagram.com/jesspacito_6174/",
        github: "https://github.com/jessjohn1539",
        linkedin: "https://www.linkedin.com/in/jessjohn1539/",
      },
    },
    {
      name: "Melwin Lewis",
      role: "App Expert",
      description:
        "Avid Video Game Player and Tech Enthusiast, likes to discover new things",
      image: "./img/Team/Melwin_AppExpert.jpg",
      social: {
        github: "https://github.com/MasteroidM",
        linkedin: "https://www.linkedin.com/in/melwin-lewis-6a91a4199/",
      },
    },
    {
      name: "Aarol D'souza",
      role: "DSA Expert",
      description:
        "An Enthusiastic, Tech-savant, and Goal-Driven Individual aspiring to bring revolutionary changes in tech. through my Development and Problem Solving Skills!",
      image: "./img/Team/AarolDSouza_DSAExpert.jpg",
      social: {
        instagram: "https://www.instagram.com/aarol.dsouza/",
        github: "https://github.com/AarDG10",
        linkedin: "https://www.linkedin.com/in/aarol-d-souza-a25893259/",
      },
    },
    {
      name: "Vaishnavi Nagave",
      role: "DSA Expert",
      description:
        "Dedicated and passionate about solving problems through data structures and algorithmsDedicated and passionate about solving problems through data structures and algorithms",
      image: "./img/Team/VaishnaviNagave_DsaExpert.jpg",
      social: {
        github: "https://github.com/vaishnavim614",
        linkedin: "https://www.linkedin.com/in/vaishnavi-nagave-550477260/",
      },
    },
    {
      name: "Yashas Khot",
      role: "Cloud Expert",
      description: "Motivated and Ardent Back-End Developer.",
      image: "./img/Team/YashasKhot_CloudExpert.jpg",
      social: {
        instagram: "https://www.instagram.com/yashas1256/",
        github: "https://github.com/yashaskhot",
        linkedin: "https://www.linkedin.com/in/yashaskhot/",
      },
    },
    {
      name: "Prasad Alai",
      role: "Event Head",
      description:
        "Exploring the realms of Web Development. You can find me making films, when I'm not immersed in Lines of Code.",
      image: "./img/Team/PrasadAlai_EventHead.jpg",
      social: {
        instagram: "https://www.instagram.com/prasad_6603/",
        github: "https://github.com/321prasad0058",
        linkedin: "https://in.linkedin.com/in/prasad-alai-52879a255",
      },
    },

    {
      name: "Aditya Samant",
      role: "PR Head",
      description:
        "Motivated and eager-to-learn software engineering student, with special interest in Web-development and AI-ML.",
      image: "./img/Team/AdityaSamant_PrHead.jpg",
      social: {
        instagram: "https://instagram.com/aditya__1473",
        linkedin: "https://www.linkedin.com/in/aditya-samant-a18b65233",
      },
    },
    {
      name: "Anushka Emily Joseph",
      role: "Design Head",
      description:
        "Enthusiastic about art and designing. Driven by the desire to learn and improve technical proficiency.",
      image: "./img/Team/AnushkaEmily_DesignHead.jpg",
      social: {
        instagram: "https://instagram.com/anushka_emily",
      },
    },
    {
      name: "Shantanu Mande",
      role: "Sponsorship Head",
      description: "Eager to learn new technologies. I also like Drawing.",
      image: "./img/Team/ShantanuMande_SponsorshipHead.jpg",
      social: {
        instagram: "https://www.instagram.com/shantanumande/",
        linkedin: "https://www.linkedin.com/in/shantanu-mande-11b04b285/",
      },
    },
    {
      name: "Ehtesham Siddiqui",
      role: "General Advisor",
      description:
        "With an entrepreneurial mindset, I enthusiastically embrace new ideas, aiming to drive positive transformation in society's future.",
      image: "./img/Team/Ethesham_GeneralAdvisor.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/ehtesham-siddiqui03/",
      },
    },
    {
      name: "Alston Fernandes",
      role: "Technical Advisor",
      description: "Passionate about web and app development",
      image: "./img/Team/Alston_TechAdvisor.jpg",
      social: {
        instagram: "https://www.instagram.com/fernands_alston/",
        linkedin: "https://www.linkedin.com/in/alston-fernandes-b28720220//",
      },
    },
    {
      name: "Raj Chaudhari",
      role: "Event Advisor",
      description:
        "Your Event Advisor: Turning visions into unforgettable experiences.",
      image: "./img/Team/RajChaudhari_EventAdvisor.jpg",
      social: {
        instagram: "https://www.instagram.com/iamrajchaudhari_108_/",
        linkedin: "https://www.linkedin.com/in/raj-chaudhari2151/",
      },
    },
    {
      name: "Likla Sinha",
      role: "Design Advisor",
      description:
        "Motivated Interactive Designer Figma | Abode Illustrator | Adobe Photoshop | Adobe InDesign |",
      image: "./img/Team/LiklaSinha_DesignAdvisor.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/likla-sinha-bb6244202/",
      },
    },
    {
      name: "Yash Dharmadhikari",
      role: "Design Advisor",
      description:
        "Design Advisor: Elevating visuals and user experiences with creativity and expertise.",
      image: "./img/Team/YashDharmadhikari_DesignAdvisor.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/yash-dharmadhikari-340baa229/",
      },
    },
    {
      name: "Vipul Belhekar",
      role: "Sponsorship Advisor",
      description:
        "Sponsor Advisor: Connecting opportunities, funding growth, and fueling success.",
      image: "./img/Team/VipulBelhekar_SponsorshipAdvisor.jpg",
      social: {
        instagram: "https://www.instagram.com/vipulbelhekar_/",
        linkedin: "https://www.linkedin.com/in/vipul-belhekar-96b7941aa/",
      },
    },
  ];

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Core Team
        </h2>
        <Tabs defaultValue="2024-25" className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2 mx-auto">
            <TabsTrigger value="2024-25">2024-25</TabsTrigger>
            <TabsTrigger value="2023-24">2023-24</TabsTrigger>
          </TabsList>
          <TabsContent value="2024-25" className="mt-8">
            <div className="gap-8 flex-wrap flex justify-center">
              {teamMembers.map((member, index) => (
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
              {pastTeamMembers.map((member, index) => (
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
