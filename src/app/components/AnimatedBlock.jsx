"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function AnimatedBlock({
  title,
  text,
  bgColor = "bg-white",
  reverse = false,
}) {
  const blockRef = useRef(null);

  useEffect(() => {
    if (blockRef.current) {
      gsap.from(blockRef.current.querySelectorAll(".anim-text"), {
        scrollTrigger: {
          trigger: blockRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <div
      ref={blockRef}
      className={`min-h-[70vh] flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-center justify-center px-10 py-20 gap-10 ${bgColor}`}
    >
      <div className="flex-1 anim-text">
        <h2 className="text-4xl font-extrabold mb-4">{title}</h2>
        <p className="text-lg leading-relaxed">{text}</p>
      </div>
      <div className="flex-1 anim-text">
        <div className="w-full h-64 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg"></div>
      </div>
    </div>
  );
}
