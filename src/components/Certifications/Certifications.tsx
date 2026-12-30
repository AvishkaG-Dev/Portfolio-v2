import { useState } from "react";
import { Container } from "./styles";
import { Reveal } from '../Reveal/Reveal';
import { Lightbox } from '../Lightbox/Lightbox';
import NodeJsCertificate from '../../assets/Certificates/nodeJs.webp';
import ReactCertificate from '../../assets/Certificates/react.webp';
import JavaCertificate from '../../assets/Certificates/java.webp';
import SQLCertificate from '../../assets/Certificates/sql.webp';
import FullStackCertificateByPRO5 from '../../assets/Certificates/fullstack.webp'

// Define the structure of a certificate
interface Certificate {
  name: string;
  issuer: string;
  date: string;
  description: string;
  link: string;
  image: string; // A single image instead of an array
}

const certifications: Certificate[] = [
  {
    name: "Full Stack Engineer Certificate",
    issuer: "Pro5.ai",
    date: "Oct 2024",
    description: "Awarded for successfully completing the Full Stack Engineer Test, recognized as a top 5% professional.",
    link: "https://d2zgsf04.na1.hubspotlinks.com/Ctc/I8+113/d2zgsf04/VWTTfy5SSsxyW891zcH5T-3RBW5_BCzp5mhQGHN7gG80q3m2ndW95jsWP6lZ3l4W64YtDZ2S91NqW6rmY-P45yv2fW5ylry-4R3-XpW72f3Dl6RRwFNVhKtGl40NSg-W5slHZq3RQFwNW52gGPd1B1nqbW5MBH585BrchTW5Yp5278nFvT7W29Msj28lXZT1VX5k3T8CplJ7W7P9L4Q1HqxR8W23L5Wr3hlh9ZN25CltnfhxfcW8wlRj-30CmHWW4xlM8D1cKZvMW11HnT15yxfvNW8-b2sv6yVMgHV8Vzhv8VCFWhW3jhM0_5XdW0HW94x-cX5yZVB5W7H0dxz2K4FnXW90tdQ-4y54ZnW8P-tfs6dw4PtVwVLk35sxB_nW1pfjtJ8G81tQVZMhZV8mk8GFW7LtFfB7FCysDW58WpZN6B8kpcN4VNfp-3p7DPf6CVH1l04", // Add the certificate link here if available
    image: FullStackCertificateByPRO5, // Replace with the appropriate image variable
  },
  {
    name: "NodeJS - The Complete Guide",
    issuer: "Udemy",
    date: "Aug 2024",
    description: "Covers Node.js, REST APIs, GraphQL, Deno, and more.",
    link: "https://www.udemy.com/certificate/UC-2146b142-ff11-4589-8566-86b8d918623d/",
    image: NodeJsCertificate,
  },
  {
    name: "Frontend Developer (React)",
    issuer: "HackerRank",
    date: "Nov 2023",
    description: "It covers topics like React, CSS, and JavaScript.",
    link: "https://www.hackerrank.com/certificates/9c19847bd7dd",
    image: ReactCertificate,
  },
  {
    name: "Java (Basic)",
    issuer: "HackerRank",
    date: "Nov 2023",
    description: "It covers basic topics in Java language such as data structures, inheritance, exception handling.",
    link: "https://www.hackerrank.com/certificates/2c4c1c7186a2",
    image: JavaCertificate,
  },
  {
    name: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Nov 2023",
    description: "It includes simple queries, relationships, and aggregators.",
    link: "https://www.hackerrank.com/certificates/ef57da8b0bc8",
    image: SQLCertificate,
  },
];

export function Certifications() {
  const [openCert, setOpenCert] = useState<Certificate | null>(null);

  return (
    <Container id="certifications">
      <h2>Certifications</h2>
      <div className="certifications">
        {certifications.map((cert) => (
          <Reveal key={cert.name} className="certification">
            <img
              src={cert.image}
              alt=""
              className="cert-image"
              loading="lazy"
              decoding="async"
            />
            <h3 className="cert-name">{cert.name}</h3>
            <p className="cert-issuer">
              {cert.issuer} · {cert.date}
            </p>
            <p>{cert.description}</p>
            <button
              type="button"
              className="view-button"
              aria-label={`View ${cert.name} certificate`}
              onClick={() => setOpenCert(cert)}
            >
              View Certificate
            </button>
          </Reveal>
        ))}
      </div>

      {openCert && (
        <Lightbox label={openCert.name} onClose={() => setOpenCert(null)}>
          <h3>{openCert.name}</h3>
          <p>
            {openCert.issuer} · {openCert.date}
          </p>
          <img src={openCert.image} alt={`${openCert.name} certificate`} />
          <div className="actions">
            <a href={openCert.link} target="_blank" rel="noreferrer" className="button">
              Verify Certificate
            </a>
          </div>
        </Lightbox>
      )}
    </Container>
  );
}
