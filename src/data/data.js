// ===== IMPORT IMAGES =====
import bannerImg from "../assets/img/bg-portfolio.webp";
import portraitImg from "../assets/img/riza.webp";

import suzukiImg from "../assets/img/suzukigedebage.webp";
import hondagoImg from "../assets/img/hondago-bikerental.webp";
import kkhashiImg from "../assets/img/kkhashi.webp";
import urikaisumahoImg from "../assets/img/urikaisumaho.webp";
import ukpbjImg from "../assets/img/ukpbj.webp";
import gs2Img from "../assets/img/macbook-mockup-2gs.webp";

// ===== DATA OBJECT =====
const data = {
  msg: "Hello, I'm Riza. A Frontend Developer & Website Designer",

  // Banner
  urlBanner: bannerImg,

  // About
  urlPortrait: portraitImg,
  cls: "w-100 fillter-grey",
  titleAbout: "About Me",
  subtitleAbout: "I've Been Building Website for 5 Years",
  paragraphs: [
    "My full name is Ansori Riza Yogi Saputro. A creative worker who focuses on frontend web development and web design.",
    "My hobbies are playing games and reading books.",
    "I graduated from STMIK Jendral Ahmad Yani Yogyakarta, with Computer Science bachelor's degree.",
    "Since 2015 I have been building a website. I use HTML5, CSS, JavaScript, PHP. Besides that, I experienced using Laravel, React, and WordPress.",
    "I use Adobe XD, Figma, Affinity, and Photoshop to design websites."
  ],

  // Experience
  titleExperience: "Experience",
  todos: [
    { text: "Full Stack Web Developer at Milimeter Group (Jul 2022 - Currently)" },
    { text: "Web Developer at Niagahoster (Feb 2022 - Jun 2023)" },
    { text: "Web Developer at PT Qwords Company International (Jul 2019 - Feb 2022)" },
    { text: "Web Developer at PT Grune Teknologi Indonesia (Apr 2018 - Apr 2019)" },
    { text: "Frontend Developer & Website Designer at Insfilo (Apr 2016 - Mar 2018)" }
  ],

  uiux: "ui/ux Design",
  design: "web design",
  frontend: "frontend",
  websitedev: "Website Developer",
  wordpressdev: "WordPress Development",
  seo: "seo",
  ecommerce: "ecommerce",

  // Portfolio
  titlePortfolio: "SOME OF MY WORK",

  projects: [
    {
      img: suzukiImg,
      title: "Suzuki Gedebage",
      content:
        "A modern and responsive website built with WordPress for a Suzuki car dealership.",
      link: "https://suzukigedebage.com/"
    },
    {
      img: hondagoImg,
      title: "HondaGO BIKE LAB",
      content:
        "Developed a custom WordPress website for HondaGO BIKE LAB, a media and lifestyle platform.",
      link: "https://hondago-bikerental.jp/bike-lab/"
    },
    {
      img: kkhashiImg,
      title: "Kakehashi – Business Matching Platform",
      content:
        "A professional business-matching website built with Laravel.",
      link: "https://kkhashi.com/"
    },
    {
      img: urikaisumahoImg,
      title: "Urikaisumaho – Smartphone Buy-Back Platform",
      content:
        "A full-featured WordPress website for a Japanese smartphone buy-back platform.",
      link: "https://urikaisumaho.com/"
    },
    {
      img: ukpbjImg,
      title: "UKPBJ Kemenlu",
      content:
        "A comprehensive Laravel portal for the Ministry of Foreign Affairs.",
      link: "https://ukpbj.kemlu.go.id/"
    },
    {
      img: gs2Img,
      title: "2GS",
      content: "A React.js company profile website with a modern interface.",
      link: "https://2gs.co/"
    }
  ],

  person: {
    email: "ansori.saputro@gmail.com",
    instagram: "https://www.instagram.com/porto_ansoririza/",
    linkedin: "https://id.linkedin.com/in/ansori-riza-yogi-saputro-655004137",
    github: "https://github.com/riza-ansori",
    pinterest: "https://id.pinterest.com/ansorisaputro",
    dribble: "https://dribbble.com/ansoririza",
    behance: "https://www.behance.net/ansorisaputro"
  }
};

export default data;
