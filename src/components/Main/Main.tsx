import { lazy, Suspense } from "react";
import { Container } from "./styles";
import { Hero } from "../Hero/Hero";
import { About } from "../About/About";
import { Impact } from "../Impact/Impact";
import { Work } from "../work/work";
import { Education } from "../Education/Education";
import { Project } from "../Project/Project";
import { Certifications } from "../Certifications/Certifications";
import { ActivitiesAndAchievements } from "../ActivitiesAndAchievements/ActivitiesAndAchievements";
import { Contact } from "../Contact/Contact";

// Decorative, so it loads separately and never delays the page
const Background = lazy(() => import("./Background"));
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function Main() {
  return (
    <Container>
      {!reduceMotion && (
        <Suspense fallback={null}>
          <Background />
        </Suspense>
      )}
      <Hero />
      <About />
      <Impact />
      <Work />
      <Education />
      <Project />
      <Certifications />
      <ActivitiesAndAchievements />
      <Contact />
    </Container>
  );
}
