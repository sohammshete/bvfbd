import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/portfolio/navbar";
import {
  About,
  Achievements,
  Contact,
  Education,
  Experience,
  Footer,
  Hero,
  Projects,
  Services,
  Skills,
} from "@/components/portfolio/sections";

const title = "Swayam Dinesh Naik — Computer Science Student & Data Analytics Intern";
const description =
  "Portfolio of Swayam Dinesh Naik: Computer Science student at PVG College of Science and Technology, Data Analytics Intern and aspiring developer. Skills, projects and contact.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Services />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
