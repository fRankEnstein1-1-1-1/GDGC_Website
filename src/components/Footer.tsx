import { Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-xl py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              GDGC
            </h3>
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              Empowering developers, fostering innovation.
            </p>
          </div>
          <div className="flex flex-col justify-between text white">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Important Links
            </h3>
            <Link
              to="/#about"
              className="hover:underline text-gray-900 dark:text-white ms-2"
            >
              {" "}
              About Us
            </Link>
            <Link
              to="#events"
              className="hover:underline text-gray-900 dark:text-white ms-2"
            >
              {" "}
              Events
            </Link>
            <Link
              to="#contact"
              className="hover:underline text-gray-900 dark:text-white ms-2"
            >
              {" "}
              Contact
            </Link>
            <Link
              to="#faq"
              className="hover:underline text-gray-900 dark:text-white ms-2"
            >
              {" "}
              FAQ
            </Link>
          </div>
          <div className="flex flex-col space-x-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Socials
            </h3>
            <div className="flex space-x-6">
              <Link
                to="https://www.linkedin.com/company/gdgc-dbit"
                target="__blank"
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link
                to="https://www.instagram.com/gdgc.dbit/"
                target="__blank"
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
              >
                <Instagram className="h-6 w-6" />
              </Link>
              <Link
                to="https://www.youtube.com/channel/UCnoDQX6yr8kHmIN45ISUyWg"
                target="__blank"
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
              >
                <Youtube className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-700 dark:text-gray-300">
          <p>
            Designed and Developed by{" "}
            <a
              href="https://www.linkedin.com/in/yash-khatpe-9091002b2"
              target="__blank"
            >
              Yash Khatpe{" "}
            </a>{" "}
            and{" "}
            <a
              href="http://www.linkedin.com/in/krishna-shirsath"
              target="__blank"
            >
              Krishna Shirsath{" "}
            </a>{" "}
          </p>
          <p>&copy; 2023 GDGC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
