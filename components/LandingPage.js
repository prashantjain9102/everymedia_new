"use client";

import { useEffect, useRef, useState } from "react";
import NoiseOverlay from "./NoiseOverlay";
import BackgroundE from "./BackgroundE";
import HeroSection from "./HeroSection";
import StatsBar from "./StatsBar";
import ServicesSection from "./ServicesSection";
import WorkSection from "./WorkSection";
import VideoSection from "./VideoSection";
import MarqueeSection from "./MarqueeSection";
import ClientsSection from "./ClientsSection";
import AboutSection from "./AboutSection";
import ProcessSection from "./ProcessSection";
import CTASection from "./CTASection";
import Preloader from "./Preloader";
import CursorElements from "./CursorElements";

const fallbackAnswer =
  "I'm Everymedia's AI assistant. I can help you find information about our film campaigns, services, or agency story. Try asking 'What services do you offer?'";

export default function LandingPage() {
  const [videoActive, setVideoActive] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const heroStageRef = useRef(null);
  const heroBrRef = useRef(null);
  const heroActionsRef = useRef(null);
  const timeoutRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("preloading");
    const preloadTimer = setTimeout(() => {
      document.body.classList.add("step2");
      timeoutRef.current = setTimeout(() => {
        document.body.classList.remove("preloading", "step2");
        const preloader = document.getElementById("preloader");
        if (preloader) {
          preloader.style.opacity = "0";
          setTimeout(() => {
            if (preloader) preloader.style.display = "none";
          }, 700);
        }
      }, 1500);
    }, 1600);

    return () => {
      clearTimeout(preloadTimer);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia("(pointer:fine)").matches) {
      return undefined;
    }

    const cDot = document.getElementById("cDot");
    const cRing = document.getElementById("cRing");
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let px = 0;
    let py = 0;

    const handleMouse = (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (cDot) {
        cDot.style.left = `${mx}px`;
        cDot.style.top = `${my}px`;
      }
    };

    const animate = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      if (cRing) {
        cRing.style.left = `${rx}px`;
        cRing.style.top = `${ry}px`;
      }
      px += ((mx / window.innerWidth - 0.5) * 2 - px) * 0.05;
      py += ((my / window.innerHeight - 0.5) * 2 - py) * 0.05;

      if (heroBrRef.current) {
        heroBrRef.current.style.transform = `translate(${px * -25}px, ${py * -25}px)`;
      }
      if (heroActionsRef.current) {
        heroActionsRef.current.style.transform = `translateY(-50%) translate(${px * 15}px, ${py * 15}px)`;
      }
      if (heroStageRef.current) {
        const scrollY = window.scrollY;
        heroStageRef.current.style.transform = `translate(calc(-50% + ${px * 30}px), calc(-50% - ${scrollY * 0.3}px + ${py * 30}px)) rotate(-12deg)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouse);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  useEffect(() => {
    const cRing = document.getElementById("cRing");
    if (!cRing) return undefined;
    const hoverTargets = document.querySelectorAll(
      "a,button,.card,.hero-actions a,.clients-track > div",
    );
    const enterHandler = () => {
      cRing.style.width = "46px";
      cRing.style.height = "46px";
      cRing.style.borderColor = "rgba(28,27,24,.3)";
    };
    const leaveHandler = () => {
      cRing.style.width = "32px";
      cRing.style.height = "32px";
      cRing.style.borderColor = "rgba(28,27,24,.26)";
    };
    hoverTargets.forEach((item) => {
      item.addEventListener("mouseenter", enterHandler);
      item.addEventListener("mouseleave", leaveHandler);
    });
    return () => {
      hoverTargets.forEach((item) => {
        item.removeEventListener("mouseenter", enterHandler);
        item.removeEventListener("mouseleave", leaveHandler);
      });
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".fiu").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePlayVideo = () => {
    setVideoUrl(
      "https://www.youtube.com/embed/?listType=user_uploads&list=everymediatechnologies&autoplay=1",
    );
    setVideoActive(true);
  };

  const handlePlayThumb = (url) => {
    setVideoUrl(url);
    setVideoActive(true);
  };

  return (
    <>
      <Preloader />
      <NoiseOverlay />
      <CursorElements />
      <HeroSection
        heroStageRef={heroStageRef}
        heroBrRef={heroBrRef}
        heroActionsRef={heroActionsRef}
      />
      <StatsBar />
      <ServicesSection />
      <WorkSection />
      <VideoSection
        videoActive={videoActive}
        videoUrl={videoUrl}
        onPlayVideo={handlePlayVideo}
        onPlayThumb={handlePlayThumb}
      />
      <MarqueeSection />
      <ClientsSection />
      <AboutSection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
