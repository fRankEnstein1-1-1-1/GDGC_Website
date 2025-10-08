import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactUs() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Contact Us
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-xl p-8 rounded-lg">
            <form className="space-y-6">
              <Input
                type="text"
                placeholder="Your Name"
                className="bg-white dark:bg-gray-700 bg-opacity-70 dark:bg-opacity-70"
              />
              <Input
                type="email"
                placeholder="Your Email"
                className="bg-white dark:bg-gray-700 bg-opacity-70 dark:bg-opacity-70"
              />
              <Textarea
                placeholder="Your Message"
                className="bg-white dark:bg-gray-700 bg-opacity-70 dark:bg-opacity-70"
              />
              <Button
                type="submit"
                className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Send Message
              </Button>
            </form>
          </div>
          <div className="h-96 lg:h-auto bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.6013287366404!2d72.88602117493006!3d19.08125825180797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8866a456c9f%3A0x8d1745d15baac575!2sDon%20Bosco%20Institute%20of%20Technology%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1746043707218!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
