import React from "react";
import { Helmet } from "react-helmet-async";
import "./About.css";
import useIsMobile from "../utils/UseIsMobile";

const About = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <Helmet>
        {/* Título, descripción, autor*/}
        <title>About | Marc Basas - Web Developer & Game Developer Barcelona</title>
        <meta 
          name="description" 
          content="About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development."
        />
        <meta 
          name="keywords" 
          content="web developer barcelona, about Marc Basas, frontend developer, fullstack developer, next.js, react, typescript, node.js, java, video game development"
        />
        <meta name="author" content="Marc Basas" />

        {/* Open Graph*/}
        <meta property="og:title" content="About | Marc Basas - Web Developer & Game Developer Barcelona" />
        <meta property="og:description" content="About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development." />
        <meta property="og:image" content="https://www.marcbasas.com/android-chrome-512x512.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.marcbasas.com/about" />
        <meta property="og:site_name" content="Marc Basas Portfolio" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter*/}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About | Marc Basas - Web Developer & Game Developer Barcelona" />
        <meta name="twitter:description" content="About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development." />
        <meta name="twitter:url" content="https://www.marcbasas.com/about" />

        {/* Canonical*/}
        <link rel="canonical" href="https://www.marcbasas.com/about/" />
      </Helmet>

      <div 
        className={`about-page${isMobile ? ' about-page--mobile' : ''}`}
        role="region"
        aria-label="About Marc Basas - Professional Background and Experience - Web Developer Portfolio"
        itemScope
        itemType="https://schema.org/AboutPage"
      >
        <div 
          className="about-content"
          itemScope
          itemType="https://schema.org/Person"
        >
          <section 
            className="about-section1"
            aria-labelledby="about-title"
            itemProp="description"
          >
            <h2 
              id="about-title"
              itemProp="name"
            >
              About
            </h2>
            <p>
              I'm a web developer based in Barcelona, specializing in frontend and fullstack development. I create functional websites using fundamental technologies like HTML, CSS, and JavaScript, along with modern tools like React, Angular, or Vue when they add value and efficiency to the project.
            </p>
            <p>
              I enjoy building practical, well-crafted websites.
            </p>
            <p>
              In my free time, I develop small games with Unity, Pygame, or pure JavaScript for fun.
            </p>
            <p>
              I also worked for two years at a consulting company. The first year I developed backend systems in Java, and the second year I worked on web applications with React and Node.js from Figma designs. This experience solidified me as a web developer before becoming a freelancer.
            </p>
          </section>

          <section 
            className="about-section2"
            aria-labelledby="experience-title"
            itemProp="knowsAbout"
          >
            <h2 
              id="experience-title"
              itemProp="jobTitle"
            >
              Education and Experience
            </h2>
            <p>
              Jul 2026–Present, Aurea<br/>
              Frontend Developer. <br/>
              Gaming social platform that turns League of Legends, CS2, Valorant, TFT and World of Warcraft matches into a social feed.
              I work mainly on the web app: the World of Warcraft integration (with a teammate), the typed post system behind the feed, A/B-tested landing pages, a browser game and an OBS overlay for streamers.
              Next.js, React, TypeScript, Prisma.
            </p>
            <p>
              Mar 2026–Present, Bodina<br/>
              Full Stack Engineer. <br/>
              Wedding gift platform where guests contribute to a couple&apos;s gift funds, with payments going straight to their account through Stripe Connect.
              I designed and built the whole product on my own, from the database to deployment.
              Next.js, React, TypeScript, Supabase, Stripe.
            </p>
            <p>
              Oct 2025–Jun 2026, WP Verifactu<br/>
              Full Stack Engineer. <br/>
              SaaS that connects WooCommerce stores to Spain&apos;s Verifactu e-invoicing system.
              Built the invoice pipeline, the tax logic for Spain, the EU and international sales, the retry system and the Stripe subscriptions.
              Next.js, React, TypeScript, Supabase, Redis/BullMQ, Stripe.
            </p>
            <p>
              Feb 2025–Present, Freelance<br/>
              Full Stack Developer. <br/>
              Websites with React, Angular or Vue and Express backends, including secure content management systems.
            </p>
            <p>
              2023-2024, NTTDATA<br/>
              Frontend Developer. <br/>
              Developed web applications using React, JavaScript/TypeScript. 
              Collaborated with design and backend teams to ensure seamless UX/UI.
            </p>
            <p>
              2022-2023, NTTDATA<br/>
              Backend Developer. <br/>
              Built microservices with Spring Boot, Apache Kafka, and MongoDB.
              Automated CI/CD pipelines with Jenkins for deployment.
            </p>
            <p>
              2023–Present, Universitat Oberta de Catalunya<br/>
              Master's Degree in Design and Programming of Video Games.
            </p>
            <p>
              2015 - 2019, Universitat de Vic<br/>
              Bachelor’s Degree in Multimedia, Applications and Video Games.
            </p>
          </section>
        </div>

        <div className="about-image-container">
          <img 
            src="/img/About_img.webp"
            alt=""
            className="about-image"
            itemProp="image"
          />
        </div>
      </div>
    </>
  );
};

export default About;
