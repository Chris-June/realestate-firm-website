import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Lifestyle } from "@/components/sections/Lifestyle";
import { Trust } from "@/components/sections/Trust";
import { Inquiry } from "@/components/sections/Inquiry";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Portfolio />
      <Lifestyle />
      <Trust />
      <Inquiry />
    </>
  );
}
