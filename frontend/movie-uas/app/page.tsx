import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatToWatch from "@/components/WhatToWatch";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      <Navbar />
      <Hero />
      <WhatToWatch />
      <Footer />
      <ChatBot />
    </main>
  );
}
