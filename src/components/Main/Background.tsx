import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import sassIcon from "../../assets/sass-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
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

const iconsArray = [
  reactIcon,
  typescriptIcon,
  vueIcon,
  nodeIcon,
  htmlIcon,
  cssIcon,
  sassIcon,
  jsIcon,
  java,
  mongoIcon,
  mysqlIcon,
  boostrapIcon,
  firebaseIcon,
  dynamoDbIcon,
  awsIcon,
  dockerIcon,
  gitHubIcon,
  gitLabIcon,
  bitBucket,
  kubernetesIcon,
  jenkinsIcon,
  nextjsIcon,
  nestjsIcon,
  springBootIcon,
  pythonIcon,
].map((src) => ({ src, width: 20, height: 20 }));

const particlesOptions: ISourceOptions = {
  fullScreen: { enable: true, zIndex: 0 },
  detectRetina: true,
  fpsLimit: 30,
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
      speed: 1
    },
    number: {
      density: { enable: true, width: 1000, height: 800 },
      limit: { value: 14 },
      value: 8
    },
    opacity: {
      value: { min: 0.08, max: 0.35 },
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

export default function Background() {
  return (
    <ParticlesProvider init={loadSlim}>
      <Particles id="tsparticles" options={particlesOptions} />
    </ParticlesProvider>
  );
}
