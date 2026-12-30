import { Container } from "./styles";
import { FaTrophy } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

import BMICH from "../../assets/Achivements/BMICH.webp";
import Cadet from "../../assets/Achivements/cadet.webp";
import Cadet2 from "../../assets/Achivements/cadet2.webp";
import sliit from "../../assets/Achivements/sliit.webp";
import sliitColors from "../../assets/Achivements/sliitColors.webp";
import cricket1 from "../../assets/Achivements/Cricket1.webp";
import cricket2 from "../../assets/Achivements/Cricket2.webp";
import cricket3 from "../../assets/Achivements/Cricket3.webp";
import dramma from "../../assets/Achivements/dramma.webp";
import dramma2 from "../../assets/Achivements/dramma2.webp";
import dramma3 from "../../assets/Achivements/dramma3.webp";

const points = [
  "Represented SLIIT University for global exposure at BMICH for final year research.",
  "Deputy Head Prefect of the school in 2018.",
  "Junior and Senior Prefect from 2015-2017",
  "Participated in cadets",
  "Played cricket, football, and athletics at school.",
  "Participated in the school drama team.",
];

const certificates = [
  { src: sliit, alt: "SLIIT certificate" },
  { src: sliitColors, alt: "SLIIT Colours certificate" },
  { src: BMICH, alt: "BMICH research certificate" },
  { src: Cadet, alt: "Cadet certificate 1" },
  { src: Cadet2, alt: "Cadet certificate 2" },
  { src: dramma2, alt: "Drama certificate 1" },
  { src: cricket1, alt: "Cricket certificate 1" },
  { src: cricket2, alt: "Cricket certificate 2" },
  { src: cricket3, alt: "Cricket certificate 3" },
  { src: dramma, alt: "Drama certificate 2" },
  { src: dramma3, alt: "Drama certificate 3" },
];

const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function ActivitiesAndAchievements() {
  return (
    <Container id="achievements">
      <h2>Activities and Achievements</h2>

      <ul className="achievement-points">
        {points.map((point) => (
          <li key={point}>
            <FaTrophy className="icon" /> {point}
          </li>
        ))}
      </ul>

      <Swiper
        loop={true}
        slidesPerView={1}
        spaceBetween={20}
        pagination={{ clickable: true }}
        autoplay={
          reduceMotion
            ? false
            : { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }
        }
        breakpoints={{
          600: { slidesPerView: 2 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
          1280: { slidesPerView: 4, spaceBetween: 30 },
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {certificates.map(({ src, alt }) => (
          <SwiperSlide key={alt} className="certificate-item">
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
}
