import Navbar from "@/components/Navbar";
import CoreTeam from "@/components/CoreTeam";
import Footer from "@/components/Footer";
import CoordinatorTeam from "@/components/CoordinatorTeam";

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-gray-900 bg-opacity-30 dark:bg-opacity-10 backdrop-blur-sm relative overflow-hidden">
        <CoreTeam />
        {/* <CoordinatorTeam /> */}
      </main>
      <Footer />
    </>
  );
}
