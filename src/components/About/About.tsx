import type { IconType } from "react-icons";
import { SiMui, SiPostgresql, SiRedis, SiRedux, SiTailwindcss } from "react-icons/si";
import { Container } from "./styles";
import AvishkaChanaka from "../../assets/AvishkaChanaka.webp";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import nodeIcon from "../../assets/node-icon.svg";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import sassIcon from "../../assets/sass-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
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
import NetCore from "../../assets/NETcore.svg";
import Azure from "../../assets/Azure.svg";

import { Reveal } from "../Reveal/Reveal";

interface Skill {
  name: string;
  src?: string;
  Icon?: IconType;
}

const frontendSkills: Skill[] = [
  { src: reactIcon, name: "React" },
  { src: nextjsIcon, name: "Next.js" },
  { src: jsIcon, name: "JavaScript" },
  { src: typescriptIcon, name: "TypeScript" },
  { src: vueIcon, name: "Vue" },
  { src: htmlIcon, name: "HTML" },
  { src: cssIcon, name: "CSS" },
  { src: sassIcon, name: "Sass" },
  { Icon: SiRedux, name: "Redux" },
  { Icon: SiTailwindcss, name: "Tailwind CSS" },
  { Icon: SiMui, name: "Material UI" },
];

const backendSkills: Skill[] = [
  { src: nodeIcon, name: "Node.js" },
  { src: nestjsIcon, name: "NestJS" },
  { src: java, name: "Java" },
  { src: springBootIcon, name: "Spring Boot" },
  { src: pythonIcon, name: "Python" },
  { src: NetCore, name: ".NET Core" },
];

const databaseSkills: Skill[] = [
  { src: mongoIcon, name: "MongoDB" },
  { src: mysqlIcon, name: "MySQL" },
  { src: dynamoDbIcon, name: "DynamoDB" },
  { src: firebaseIcon, name: "Firebase" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiRedis, name: "Redis" },
  { name: "SQL Server" },
  { name: "Cosmos DB" },
];

const toolsSkills: Skill[] = [
  { src: gitHubIcon, name: "GitHub" },
  { src: gitLabIcon, name: "GitLab" },
  { src: bitBucket, name: "Bitbucket" },
  { src: awsIcon, name: "AWS" },
  { src: dockerIcon, name: "Docker" },
  { src: kubernetesIcon, name: "Kubernetes" },
  { src: jenkinsIcon, name: "Jenkins" },
  { src: Azure, name: "Azure" },
];

const skillGroups = [
  { title: "Frontend", skills: frontendSkills },
  { title: "Backend", skills: backendSkills },
  { title: "Databases", skills: databaseSkills },
  { title: "Tools & Platforms", skills: toolsSkills },
];

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <Reveal from="left">
          <h2>About me</h2>
        </Reveal>
        <Reveal from="left">
          <p>
            Senior Full-Stack Software Engineer with{" "}
            <strong>4+ years of experience</strong> designing and building
            scalable web and mobile applications using{" "}
            <strong>React, TypeScript, .NET Core and Node.js</strong>, with
            additional experience in <strong>Java and Spring Boot</strong>.
            Experienced in enterprise integrations, third-party APIs and cloud
            solutions across <strong>Azure, AWS and Google Cloud</strong>.
          </p>
        </Reveal>
        <Reveal from="left">
          <p>
            Strong background in{" "}
            <strong>
              microservices architecture, Microsoft Graph API, OAuth 2.0, clean
              architecture and database management
            </strong>
            , including MySQL, MongoDB, DynamoDB and Cosmos DB.
          </p>
        </Reveal>
        <Reveal from="left">
          <p>
            Experienced in{" "}
            <strong>integrating AI services into application workflows</strong>{" "}
            and applying{" "}
            <strong>
              AI-Driven Development Lifecycle (AI-DLC) principles
            </strong>{" "}
            to AI-assisted development. Uses coding agents to support feature
            implementation, debugging, refactoring and testing, while reviewing
            generated code for correctness, security and maintainability.
          </p>
        </Reveal>
        <Reveal from="left">
          <h3>Skills</h3>
        </Reveal>

        {skillGroups.map(({ title, skills }) => (
          <Reveal key={title} className="skill-category">
            <h4>{title}</h4>
            <ul className="hard-skills">
              {skills.map(({ name, src, Icon }) => (
                <li key={name}>
                  {src && <img src={src} alt="" width="20" height="20" />}
                  {Icon && <Icon size={20} aria-hidden="true" />}
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="about-image">
        <Reveal from="right">
          <img src={AvishkaChanaka} alt="Avishka Chanaka" width="800" height="600" />
        </Reveal>
      </div>
    </Container>
  );
}
