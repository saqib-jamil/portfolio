import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Work } from "@/components/sections/work";
import { Proof } from "@/components/sections/proof";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Credentials } from "@/components/sections/credentials";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";

/** Ordered for a recruiter's scan: roles → projects → proof → skills → the person → credentials → services → contact. */
export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <Proof />
      <Skills />
      <About />
      <Credentials />
      <Services />
      <Contact />
    </>
  );
}
