import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { Container } from "./styles";
import { Hero } from "../Hero/Hero";
import { About } from "../About/About";
import { Contact } from "../Contact/Contact";
import { Project } from "../Project/Project";

import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import sassIcon from "../../assets/sass-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
import { Work } from "../work/work";
import { Education } from "../Education/Education";
// import reactIcon from "../../assets/react-icon.svg";
// import typescriptIcon from "../../assets/typescript-icon.svg";
// import vueIcon from "../../assets/vue-icon.svg";
// import nodeIcon from "../../assets/node-icon.svg";
// import htmlIcon from "../../assets/html-icon.svg";
// import cssIcon from "../../assets/css-icon.svg";
// import sassIcon from "../../assets/sass-icon.svg";
// import jsIcon from "../../assets/js-icon.svg";
import java from "../../assets/java.svg";

import mongoIcon from "../../assets/mongodb.svg";
import mysqlIcon from "../../assets/mysql-icon.svg";
import firebaseIcon from "../../assets/firebase.svg";
import dynamoDbIcon from "../../assets/DynamoDB.svg";
import awsIcon from "../../assets/aws.svg";
import dockerIcon from "../../assets/docker.svg";
import gitHubIcon from "../../assets/github-icon.svg";
import gitLabIcon from "../../assets/gitlab.svg";
import bitBucket from "../../assets/bitbucket.svg";
import kubernetesIcon from "../../assets/kubernetes.svg";
import jenkinsIcon from "../../assets/jenkins.svg";
import nextjsIcon from "../../assets/nextjs.svg";
import nestjsIcon from "../../assets/nestjs.svg";
import springBootIcon from "../../assets/spring-boot.svg";
import pythonIcon from "../../assets/python.svg";
import { Certifications } from "../Certifications/Certifications";
import { ActivitiesAndAchievements } from "../ActivitiesAndAchievements/ActivitiesAndAchievements";

const iconsArray = [
  {
    src: reactIcon,
    width: 20,
    height: 20
  },
  {
    src: typescriptIcon,
    width: 20,
    height: 20
  },
  {
    src: vueIcon,
    width: 20,
    height: 20
  },
  {
    src: nodeIcon,
    width: 20,
    height: 20
  },
  {
    src: htmlIcon,
    width: 20,
    height: 20
  },
  {
    src: cssIcon,
    width: 20,
    height: 20
  },
  {
    src: sassIcon,
    width: 20,
    height: 20
  },
  {
    src: jsIcon,
    width: 20,
    height: 20
  },
  {
    src: java,
    width: 20,
    height: 20
  },
  {
    src: mongoIcon,
    width: 20,
    height: 20
  },
  {
    src: mysqlIcon,
    width: 20,
    height: 20
  },
  {
    src: boostrapIcon,
    width: 20,
    height: 20
  },
  {
    src: firebaseIcon,
    width: 20,
    height: 20
  },
  {
    src: dynamoDbIcon,
    width: 20,
    height: 20
  },
  {
    src: awsIcon,
    width: 20,
    height: 20
  },
  {
    src: dockerIcon,
    width: 20,
    height: 20
  },
  {
    src: gitHubIcon,
    width: 20,
    height: 20
  },
  {
    src: gitLabIcon,
    width: 20,
    height: 20
  },
  {
    src: bitBucket,
    width: 20,
    height: 20
  },
  {
    src: kubernetesIcon,
    width: 20,
    height: 20
  },
  {
    src: jenkinsIcon,
    width: 20,
    height: 20
  },
  {
    src: nextjsIcon,
    width: 20,
    height: 20
  },
  {
    src: nestjsIcon,
    width: 20,
    height: 20
  },
  {
    src: springBootIcon,
    width: 20,
    height: 20
  },
  {
    src: pythonIcon,
    width: 20,
    height: 20
  }
];

const particlesOptions: ISourceOptions = {
  fullScreen: { enable: true, zIndex: 1 },
  detectRetina: true,
  fpsLimit: 60,
  interactivity: {
    events: {
      onClick: { enable: true, mode: "grab" },
      onHover: { enable: true, mode: "slow" }
    },
    modes: {
      grab: { distance: 400, links: { opacity: 1 } }
    }
  },
  particles: {
    move: {
      enable: true,
      direction: "none",
      outModes: "out",
      speed: 2
    },
    number: {
      density: { enable: true, width: 1000, height: 800 },
      limit: { value: 30 },
      value: 15
    },
    opacity: {
      value: { min: 0.2, max: 1 },
      animation: { enable: true, speed: 1, sync: false }
    },
    rotate: {
      value: { min: 0, max: 360 },
      direction: "random",
      animation: { enable: true, speed: 5, sync: true }
    },
    shape: {
      type: "image",
      options: { image: iconsArray }
    },
    size: { value: 16 }
  }
};

export function Main() {
  return (
    <Container>
      <ParticlesProvider init={loadSlim}>
        <Particles id="tsparticles" options={particlesOptions} />
      </ParticlesProvider>
      <Hero></Hero>
      <About></About>
      <Work></Work>
      <Education></Education>
      <Project></Project>
      <Certifications/>
      <ActivitiesAndAchievements/>
      <Contact></Contact>
    </Container>
  );
}
