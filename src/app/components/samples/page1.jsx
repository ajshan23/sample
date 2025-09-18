"use client";
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const UltraAnimatedHomepage = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const titleRefs = useRef([]);
  const magneticRefs = useRef([]);
  const morphRef = useRef(null);
  const infiniteTextRef = useRef(null);
  const revealRefs = useRef([]);
  const cursorRef = useRef(null);
  const cursorTextRef = useRef(null);
  const pinSectionRef = useRef(null);
  const horizontalRef = useRef(null);
  const portfolioRefs = useRef([]);
  const counterRefs = useRef([]);
  const teamRefs = useRef([]);
  const testimonialRefs = useRef([]);
  const skillRefs = useRef([]);
  const timelineRefs = useRef([]);
  const awardRefs = useRef([]);
  const techRefs = useRef([]);
  const caseStudyRefs = useRef([]);
  const priceRefs = useRef([]);
  
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Set initial states for all animation classes
      gsap.set('.char', { opacity: 0, y: 100, rotationX: -90 });
      gsap.set('.reveal-element', { opacity: 0, y: 100, scale: 0.8 });
      gsap.set('.slide-up', { opacity: 0, y: 150 });
      gsap.set('.slide-down', { opacity: 0, y: -150 });
      gsap.set('.slide-left', { opacity: 0, x: -150 });
      gsap.set('.slide-right', { opacity: 0, x: 150 });
      gsap.set('.scale-in', { opacity: 0, scale: 0 });
      gsap.set('.scale-out', { opacity: 0, scale: 2 });
      gsap.set('.rotate-in', { opacity: 0, rotation: 180, scale: 0.5 });
      gsap.set('.rotate-left', { opacity: 0, rotation: -90, x: -100 });
      gsap.set('.rotate-right', { opacity: 0, rotation: 90, x: 100 });
      gsap.set('.flip-in', { opacity: 0, rotationY: 180, scale: 0.8 });
      gsap.set('.flip-up', { opacity: 0, rotationX: 90, y: 50 });
      gsap.set('.clip-reveal', { clipPath: 'inset(0 100% 0 0)' });
      gsap.set('.clip-up', { clipPath: 'inset(100% 0 0 0)' });
      gsap.set('.clip-down', { clipPath: 'inset(0 0 100% 0)' });
      gsap.set('.morph-shape', { scale: 0, rotation: 180 });
      gsap.set('.split-text', { y: '100%' });
      gsap.set('.bounce-in', { opacity: 0, y: 100, scale: 0.3 });
      gsap.set('.elastic-in', { opacity: 0, scaleX: 0.1, scaleY: 2 });
      gsap.set('.spiral-in', { opacity: 0, rotation: 720, scale: 0 });
      gsap.set('.wave-in', { opacity: 0, y: 50, skewY: 15 });
      gsap.set('.train-track', { scaleX: 0, transformOrigin: "left center" });
      gsap.set('.train-element', { x: -100, opacity: 0 });

      // Hero Animations with enhanced effects
      const textTimeline = gsap.timeline({ delay: 0.5 });
      textTimeline
        .to('.char', {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.5,
          stagger: {
            amount: 2.5,
            from: "random",
            ease: "power3.out"
          },
          ease: "back.out(1.7)"
        })
        .to('.split-text', {
          y: '0%',
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out"
        }, "-=1.2")
        .to('.hero-cta', {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1,
          ease: "elastic.out(1, 0.8)"
        }, "-=0.5");

      // Enhanced Morphing Shapes
      const morphTimeline = gsap.timeline({ repeat: -1, yoyo: true });
      morphTimeline
        .to('.morph-shape', {
          scale: 1,
          rotation: 0,
          duration: 2,
          ease: "power2.inOut"
        })
        .to('.morph-shape', {
          borderRadius: "50%",
          duration: 2,
          ease: "power2.inOut"
        })
        .to('.morph-shape', {
          borderRadius: "20%",
          rotation: 90,
          scaleX: 1.5,
          scaleY: 0.8,
          duration: 2,
          ease: "power2.inOut"
        })
        .to('.morph-shape', {
          borderRadius: "0%",
          rotation: 180,
          scaleX: 1,
          scaleY: 1,
          duration: 2,
          ease: "power2.inOut"
        });

      // Train Animation Effect
      const trainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.train-section',
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse"
        }
      });
      
      trainTimeline
        .to('.train-track', {
          scaleX: 1,
          duration: 2,
          ease: "power2.out"
        })
        .to('.train-element', {
          x: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.2,
          ease: "power2.out"
        }, "-=1.5")
        .to('.train-smoke', {
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: "power1.out"
        }, "-=1")
        .to('.train-wheels', {
          rotation: 360,
          duration: 2,
          repeat: -1,
          ease: "none"
        }, "-=0.5");

      // Multiple Infinite Marquees with different speeds
      gsap.to('.marquee-left', {
        xPercent: -100,
        duration: 30,
        ease: "none",
        repeat: -1
      });

      gsap.to('.marquee-right', {
        xPercent: 100,
        duration: 25,
        ease: "none",
        repeat: -1
      });

      gsap.to('.marquee-slow', {
        xPercent: -100,
        duration: 50,
        ease: "none",
        repeat: -1
      });

      // About Section - Enhanced slide animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.about-section',
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
          onEnter: () => {
            gsap.to('.about-bg', {
              scale: 1.1,
              rotation: 5,
              duration: 2,
              ease: "power2.out"
            });
          },
          onLeave: () => {
            gsap.to('.about-bg', {
              scale: 1,
              rotation: 0,
              duration: 1.5,
              ease: "power2.out"
            });
          },
          onEnterBack: () => {
            gsap.to('.about-bg', {
              scale: 1.1,
              rotation: 5,
              duration: 2,
              ease: "power2.out"
            });
          },
          onLeaveBack: () => {
            gsap.to('.about-bg', {
              scale: 1,
              rotation: 0,
              duration: 1.5,
              ease: "power2.out"
            });
          }
        }
      })
      .to('.slide-up', {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out"
      })
      .to('.wave-in', {
        opacity: 1,
        y: 0,
        skewY: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out"
      }, "-=1");

      // Services Section - Multi-directional animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.services-section',
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.slide-left', {
        opacity: 1,
        x: 0,
        rotation: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(1.7)"
      })
      .to('.slide-right', {
        opacity: 1,
        x: 0,
        rotation: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(1.7)"
      }, "-=0.8")
      .to('.bounce-in', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.1,
        ease: "bounce.out"
      }, "-=0.6");

      // Skills Section - Progress bar animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.skills-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.skill-bar', {
        width: (i, el) => el.dataset.width,
        duration: 2,
        stagger: 0.2,
        ease: "power3.out"
      })
      .to('.skill-number', {
        textContent: (i, el) => el.dataset.number,
        duration: 2,
        snap: { textContent: 1 },
        stagger: 0.2,
        ease: "power2.out"
      }, "-=2");

      // Technology Stack - Spiral animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.tech-section',
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.spiral-in', {
        opacity: 1,
        rotation: 0,
        scale: 1,
        duration: 1.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
      })
      .to('.tech-orbit', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });

      // Case Studies - Flip animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.case-studies-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.flip-in', {
        opacity: 1,
        rotationY: 0,
        scale: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out"
      })
      .to('.flip-up', {
        opacity: 1,
        rotationX: 0,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out"
      }, "-=1");

      // Portfolio Section - Enhanced horizontal scroll
      const portfolioItems = gsap.utils.toArray('.portfolio-item');
      if (portfolioItems.length > 0) {
        gsap.timeline({
          scrollTrigger: {
            trigger: '.portfolio-section',
            pin: true,
            scrub: 1,
            snap: 1 / (portfolioItems.length - 1),
            end: () => "+=" + (document.querySelector('.portfolio-container')?.offsetWidth || 0),
            onUpdate: (self) => {
              // Add rotation based on scroll progress
              gsap.to('.portfolio-bg', {
                rotation: self.progress * 360,
                duration: 0.3
              });
            }
          }
        })
        .to(portfolioItems, {
          xPercent: -100 * (portfolioItems.length - 1),
          ease: "none"
        })
        .to('.portfolio-item img', {
          scale: 1.1,
          rotation: 5,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out"
        }, 0);
      }

      // Timeline Section - Sequential reveals
      gsap.timeline({
        scrollTrigger: {
          trigger: '.timeline-section',
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.timeline-item:nth-child(odd)', {
        opacity: 1,
        x: 0,
        rotation: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out"
      })
      .to('.timeline-item:nth-child(even)', {
        opacity: 1,
        x: 0,
        rotation: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out"
      }, "-=0.6")
      .to('.timeline-line', {
        height: "100%",
        duration: 2,
        ease: "power2.out"
      }, 0);

      // Awards Section - Elastic animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.awards-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.elastic-in', {
        opacity: 1,
        scaleX: 1,
        scaleY: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "elastic.out(1, 0.8)"
      })
      .to('.award-glow', {
        boxShadow: "0 0 50px rgba(16, 185, 129, 0.5)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Pricing Section - Scale animations with rotation
      gsap.timeline({
        scrollTrigger: {
          trigger: '.pricing-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.scale-in', {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "back.out(1.7)"
      })
      .to('.price-highlight', {
        scale: 1.1,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });

      // Stats Section - Enhanced counter animations
      counterRefs.current.forEach((counter, index) => {
        if (counter) {
          const target = parseInt(counter.dataset.target);
          gsap.timeline({
            scrollTrigger: {
              trigger: counter,
              start: "top 80%",
              toggleActions: "play reverse play reverse"
            }
          })
          .fromTo(counter, 
            { textContent: 0, scale: 0.5, opacity: 0, rotation: -180 },
            {
              textContent: target,
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 2.5,
              ease: "back.out(1.7)",
              snap: { textContent: 1 },
              delay: index * 0.2
            }
          )
          .to(counter, {
            textShadow: "0 0 20px rgba(16, 185, 129, 0.8)",
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }
      });

      // Team Section - Enhanced rotation animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.team-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.rotate-in', {
        opacity: 1,
        rotation: 0,
        scale: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "back.out(1.7)"
      })
      .to('.team-card', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: "sine.inOut"
      });

      // Process Section - Chain reaction animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.process-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.process-step', {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "bounce.out"
      })
      .to('.process-connector', {
        width: "100%",
        duration: 0.5,
        stagger: 0.3,
        ease: "power2.out"
      }, "-=1");

      // Testimonials - Multi-layer clip reveals
      gsap.timeline({
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.clip-reveal', {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.5,
        stagger: 0.3,
        ease: "power3.inOut"
      })
      .to('.clip-up', {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.2,
        stagger: 0.2,
        ease: "power2.inOut"
      }, "-=1")
      .to('.testimonial-star', {
        scale: 1.2,
        rotation: 360,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)"
      });

      // Blog Section - Wave animations
      gsap.timeline({
        scrollTrigger: {
          trigger: '.blog-section',
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse"
        }
      })
      .to('.slide-down', {
        opacity: 1,
        y: 0,
        duration: 1.3,
        stagger: 0.15,
        ease: "power3.out"
      })
      .to('.blog-image', {
        scale: 1.05,
        rotation: 2,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Enhanced Floating Elements with different behaviors
      gsap.to('.float-element', {
        y: "random(-30, 30)",
        x: "random(-20, 20)",
        rotation: "random(-15, 15)",
        scale: "random(0.8, 1.2)",
        duration: "random(3, 6)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          amount: 4,
          from: "random"
        }
      });

      gsap.to('.float-slow', {
        y: "random(-50, 50)",
        x: "random(-30, 30)",
        rotation: "random(-30, 30)",
        duration: "random(8, 12)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          amount: 6,
          from: "random"
        }
      });

      // Enhanced Parallax Effects with multiple layers
      gsap.to('.parallax-ultra-slow', {
        y: -30,
        rotation: 5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 3
        }
      });

      gsap.to('.parallax-slow', {
        y: -100,
        rotation: 10,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      });

      gsap.to('.parallax-fast', {
        y: -200,
        rotation: -15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to('.parallax-reverse', {
        y: 100,
        rotation: -5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        }
      });

      gsap.to('.parallax-ultra-fast', {
        y: -400,
        rotation: 20,
        scale: 1.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5
        }
      });

    }, containerRef);

    // Enhanced Custom Cursor with morphing
    const handleMouseMove = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });
    };

    // Enhanced Magnetic Effect with elastic response
    const handleMagnetic = (e, isEntering, element) => {
      if (isEntering) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const handleMouseMoveMagnetic = (e) => {
          const deltaX = (e.clientX - centerX) * 0.4;
          const deltaY = (e.clientY - centerY) * 0.4;
          
          gsap.to(element, {
            x: deltaX,
            y: deltaY,
            rotation: deltaX * 0.1,
            duration: 0.3,
            ease: "power2.out"
          });
        };
        
        element.addEventListener('mousemove', handleMouseMoveMagnetic);
        element._magneticHandler = handleMouseMoveMagnetic;
      } else {
        if (element._magneticHandler) {
          element.removeEventListener('mousemove', element._magneticHandler);
        }
        gsap.to(element, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)"
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <div ref={containerRef} className="relative bg-black text-white overflow-hidden cursor-none">
      {/* Ultra Advanced Custom Cursor */}
      <div 
        ref={cursorRef}
        className={`fixed pointer-events-none z-50 transition-all duration-500 ${
          isHovering ? 'w-28 h-28' : 'w-4 h-4'
        }`}
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className={`w-full h-full rounded-full border-2 border-emerald-400 ${
          isHovering ? 'bg-emerald-400/20 backdrop-blur-md shadow-lg shadow-emerald-400/50' : 'bg-transparent'
        }`}>
          {isHovering && (
            <div className="flex items-center justify-center h-full text-xs font-bold animate-pulse">
              {cursorText}
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Floating Particles System */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className={`${i % 3 === 0 ? 'float-slow' : 'float-element'} absolute rounded-full ${
              i % 4 === 0 ? 'w-2 h-2 bg-emerald-400/40' : 
              i % 4 === 1 ? 'w-1 h-1 bg-blue-400/30' :
              i % 4 === 2 ? 'w-3 h-3 bg-purple-400/20' :
              'w-1.5 h-1.5 bg-pink-400/35'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Multi-Layer Background Morphing Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="morph-shape parallax-ultra-slow absolute top-1/4 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-500/15 to-emerald-500/15 blur-2xl" />
        <div className="morph-shape parallax-fast absolute bottom-1/3 right-1/3 w-60 h-60 bg-gradient-to-r from-blue-500/10 to-pink-500/10 blur-3xl" />
        <div className="morph-shape parallax-reverse absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-xl" />
        <div className="morph-shape parallax-ultra-fast absolute top-3/4 left-1/3 w-48 h-48 bg-gradient-to-r from-pink-500/12 to-purple-500/12 blur-2xl" />
        <div className="morph-shape parallax-slow absolute bottom-1/4 left-3/4 w-56 h-56 bg-gradient-to-r from-yellow-500/8 to-red-500/8 blur-3xl" />
      </div>

      {/* Navigation with enhanced effects */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-xl bg-black/30 border-b border-white/5 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-black bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              NEXUS
            </div>
            <div className="flex space-x-8">
              {['Work', 'About', 'Services', 'Skills', 'Team', 'Process', 'Blog', 'Contact'].map((item) => (
                <button
                  key={item}
                  ref={el => magneticRefs.current.push(el)}
                  className="magnetic-btn relative px-4 py-2 text-white hover:text-emerald-400 transition-all duration-500 font-medium group"
                  onMouseEnter={(e) => {
                    handleMagnetic(e, true, e.currentTarget);
                    setIsHovering(true);
                    setCursorText(item);
                  }}
                  onMouseLeave={(e) => {
                    handleMagnetic(e, false, e.currentTarget);
                    setIsHovering(false);
                    setCursorText('');
                  }}
                >
                  {item}
                  <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-blue-400 transition-all duration-500 group-hover:w-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-8 overflow-hidden">
        <div className="text-center z-10 max-w-7xl">
          <div className="overflow-hidden mb-6">
            <h1 className="text-6xl md:text-9xl font-black leading-none tracking-tight">
              {splitText('ULTRA')}
            </h1>
          </div>
          
          <div className="overflow-hidden mb-6">
            <h1 className="text-6xl md:text-9xl font-black leading-none tracking-tight bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {splitText('CREATIVE')}
            </h1>
          </div>

          <div className="overflow-hidden mb-10">
            <h1 className="text-6xl md:text-9xl font-black leading-none tracking-tight">
              {splitText('STUDIO')}
            </h1>
          </div>
          
          <div className="overflow-hidden mb-12">
            <p className="split-text text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Pushing the boundaries of digital innovation with extraordinary animated experiences
            </p>
          </div>

          <div className="hero-cta opacity-0 transform translate-y-20 scale-75 rotate-12 flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-12 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full font-bold text-lg text-white relative overflow-hidden group shadow-2xl shadow-emerald-500/30"
              onMouseEnter={(e) => {
                handleMagnetic(e, true, e.currentTarget);
                setIsHovering(true);
                setCursorText('EXPLORE');
              }}
              onMouseLeave={(e) => {
                handleMagnetic(e, false, e.currentTarget);
                setIsHovering(false);
                setCursorText('');
              }}
            >
              <span className="relative z-10">View Our Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
            
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-12 py-4 border-2 border-white/30 rounded-full font-bold text-lg text-white relative overflow-hidden group backdrop-blur-sm"
              onMouseEnter={(e) => {
                handleMagnetic(e, true, e.currentTarget);
                setIsHovering(true);
                setCursorText('LEARN');
              }}
              onMouseLeave={(e) => {
                handleMagnetic(e, false, e.currentTarget);
                setIsHovering(false);
                setCursorText('');
              }}
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>

        {/* Enhanced Parallax Decorative Elements */}
        <div className="parallax-ultra-slow absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-emerald-500/8 to-transparent rounded-full blur-3xl" />
        <div className="parallax-fast absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-tl from-blue-500/8 to-transparent rounded-full blur-3xl" />
        <div className="parallax-reverse absolute top-1/3 left-1/2 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-transparent rounded-full blur-2xl" />
      </section>

      {/* Train Animation Section */}
      <section className="train-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Process Journey
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Like a well-oiled machine, our workflow moves with precision and power
            </p>
          </div>
          
          <div className="relative h-64">
            {/* Train Track */}
            <div className="train-track absolute top-1/2 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/20 via-blue-400/50 to-purple-400/20 transform -translate-y-1/2"></div>
            
            {/* Train Elements */}
            <div className="train-element absolute top-1/2 left-0 w-16 h-16 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-2">
                <div className="w-4 h-4 bg-gray-800 rounded-full"></div>
                <div className="w-4 h-4 bg-gray-800 rounded-full"></div>
              </div>
              <span>1</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-3">
                <div className="w-5 h-5 bg-gray-800 rounded-full"></div>
                <div className="w-5 h-5 bg-gray-800 rounded-full"></div>
              </div>
              <span>2</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-2/4 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-4">
                <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
                <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
              </div>
              <span>3</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-3/4 w-28 h-28 bg-gradient-to-r from-pink-500 to-red-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-3 w-full flex justify-between px-5">
                <div className="w-7 h-7 bg-gray-800 rounded-full"></div>
                <div className="w-7 h-7 bg-gray-800 rounded-full"></div>
              </div>
              <span>4</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-full w-32 h-32 bg-gradient-to-r from-red-500 to-orange-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-3 w-full flex justify-between px-6">
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
              </div>
              <span>5</span>
            </div>
            
            {/* Smoke Effects */}
            <div className="train-smoke absolute top-1/2 left-0 opacity-0 w-16 h-16 bg-white/10 rounded-full blur-xl transform -translate-y-1/2 -translate-x-1/2"></div>
            <div className="train-smoke absolute top-1/2 left-1/4 opacity-0 w-20 h-20 bg-white/15 rounded-full blur-xl transform -translate-y-1/2 -translate-x-1/2"></div>
            <div className="train-smoke absolute top-1/2 left-2/4 opacity-0 w-24 h-24 bg-white/20 rounded-full blur-xl transform -translate-y-1/2 -translate-x-1/2"></div>
            <div className="train-smoke absolute top-1/2 left-3/4 opacity-0 w-28 h-28 bg-white/25 rounded-full blur-xl transform -translate-y-1/2 -translate-x-1/2"></div>
            <div className="train-smoke absolute top-1/2 left-full opacity-0 w-32 h-32 bg-white/30 rounded-full blur-xl transform -translate-y-1/2 -translate-x-1/2"></div>
          </div>
          
          <div className="grid md:grid-cols-5 gap-8 mt-20">
            {[
              { title: "Discovery", desc: "Research & strategy development" },
              { title: "Design", desc: "Wireframing & visual design" },
              { title: "Development", desc: "Coding & implementation" },
              { title: "Testing", desc: "Quality assurance & refinement" },
              { title: "Launch", desc: "Deployment & ongoing support" }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Triple Infinite Marquee System */}
      <div className="py-16 border-y border-white/10 bg-gradient-to-r from-black via-gray-900 to-black overflow-hidden">
        <div className="flex whitespace-nowrap mb-8">
          <div className="marquee-left flex items-center space-x-12 text-4xl md:text-6xl font-black text-white/10">
            <span>INNOVATION</span><span>•</span><span>CREATIVITY</span><span>•</span><span>TECHNOLOGY</span><span>•</span><span>DESIGN</span><span>•</span><span>INNOVATION</span><span>•</span>
          </div>
        </div>
        <div className="flex whitespace-nowrap mb-8">
          <div className="marquee-right flex items-center space-x-12 text-4xl md:text-6xl font-black text-emerald-400/20">
            <span>STRATEGY</span><span>•</span><span>DEVELOPMENT</span><span>•</span><span>BRANDING</span><span>•</span><span>EXPERIENCE</span><span>•</span><span>STRATEGY</span><span>•</span>
          </div>
        </div>
        <div className="flex whitespace-nowrap">
          <div className="marquee-slow flex items-center space-x-12 text-4xl md:text-6xl font-black text-purple-400/15">
            <span>ANIMATION</span><span>•</span><span>INTERACTION</span><span>•</span><span>MOTION</span><span>•</span><span>VISUAL</span><span>•</span><span>ANIMATION</span><span>•</span>
          </div>
        </div>
      </div>

      {/* Enhanced About Section */}
      <section className="about-section py-32 px-8 relative overflow-hidden">
        <div className="about-bg absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-blue-900/10 transform scale-100"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="slide-up text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              About Our Vision
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="slide-up mb-8">
                <p className="text-xl md:text-2xl leading-relaxed text-gray-300 mb-8">
                  We are pioneers in digital innovation, crafting experiences that transcend traditional boundaries.
                </p>
              </div>
              <div className="wave-in mb-8">
                <p className="text-lg leading-relaxed text-gray-400 mb-8">
                  Our team combines technical expertise with creative vision to deliver solutions that inspire and engage.
                </p>
              </div>
              <div className="slide-up">
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                    <span>Award-winning design & development</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    <span>Cutting-edge technology stack</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span>Global client satisfaction</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="wave-in relative">
              <div className="w-full h-80 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-3xl backdrop-blur-sm border border-white/10 relative overflow-hidden">
                <div className="absolute inset-4 bg-gradient-to-tr from-purple-500/30 to-pink-500/30 rounded-2xl"></div>
                <div className="absolute inset-8 bg-gradient-to-bl from-blue-500/40 to-emerald-500/40 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className="services-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="slide-left text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Expertise
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Web Development", desc: "Next.js, React, modern frameworks", icon: "🚀", direction: "slide-left", animation: "bounce-in" },
              { title: "Brand Identity", desc: "Logo design & complete brand systems", icon: "✨", direction: "slide-right", animation: "bounce-in" },
              { title: "Digital Marketing", desc: "SEO, social media & growth strategies", icon: "📊", direction: "slide-left", animation: "bounce-in" },
              { title: "Mobile Apps", desc: "iOS, Android & cross-platform", icon: "📱", direction: "slide-right", animation: "bounce-in" },
              { title: "UI/UX Design", desc: "User-centered design & research", icon: "🎨", direction: "slide-left", animation: "bounce-in" },
              { title: "E-commerce", desc: "Online stores & payment systems", icon: "🛒", direction: "slide-right", animation: "bounce-in" }
            ].map((service, index) => (
              <div
                key={index}
                className={`${service.direction} ${service.animation} group p-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-emerald-400/50 transition-all duration-700 hover:shadow-2xl hover:shadow-emerald-400/20`}
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('VIEW');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="text-5xl mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-6 w-full h-1 bg-gradient-to-r from-emerald-400/0 via-emerald-400/80 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section with Progress Bars */}
      <section className="skills-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flip-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              {[
                { skill: "Frontend Development", percentage: 95, color: "emerald" },
                { skill: "Backend Systems", percentage: 90, color: "blue" },
                { skill: "Mobile Development", percentage: 85, color: "purple" },
                { skill: "DevOps & Cloud", percentage: 88, color: "pink" }
              ].map((item, index) => (
                <div key={index} className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold text-white">{item.skill}</span>
                    <span 
                      ref={el => skillRefs.current.push(el)}
                      className="skill-number text-emerald-400 font-bold"
                      data-number={item.percentage}
                    >
                      0%
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`skill-bar h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-400 rounded-full transition-all duration-1000 ease-out`}
                      data-width={`${item.percentage}%`}
                      style={{ width: '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flip-up">
              <div className="p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10">
                <h3 className="text-2xl font-bold mb-4 text-white">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>5+ years of industry experience</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>200+ successful projects delivered</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>24/7 support and maintenance</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>Cutting-edge technology stack</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="tech-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="spiral-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Technology Stack
            </h2>
          </div>
          
          <div className="relative">
            <div className="tech-orbit absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 w-80 h-80 border-2 border-emerald-400/20 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-64 h-64 border border-blue-400/20 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-purple-400/20 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10">
              {[
                { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
                { name: "Next.js", icon: "🚀", color: "from-gray-800 to-gray-600" },
                { name: "TypeScript", icon: "📘", color: "from-blue-600 to-blue-400" },
                { name: "Node.js", icon: "🟢", color: "from-green-600 to-green-400" },
                { name: "Python", icon: "🐍", color: "from-yellow-500 to-green-500" },
                { name: "AWS", icon: "☁️", color: "from-orange-500 to-yellow-500" },
                { name: "Docker", icon: "🐳", color: "from-blue-500 to-blue-700" },
                { name: "GraphQL", icon: "📊", color: "from-pink-500 to-purple-500" }
              ].map((tech, index) => (
                <div
                  key={index}
                  className={`spiral-in text-center p-6 bg-gradient-to-br ${tech.color} bg-opacity-10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:scale-110 transition-all duration-500`}
                  onMouseEnter={() => {
                    setIsHovering(true);
                    setCursorText(tech.name.toUpperCase());
                  }}
                  onMouseLeave={() => {
                    setIsHovering(false);
                    setCursorText('');
                  }}
                >
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <h3 className="font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {tech.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="case-studies-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flip-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Case Studies
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "E-Commerce Revolution",
                client: "TechStore Inc.",
                result: "300% increase in conversions",
                description: "Complete platform redesign with advanced animations and micro-interactions",
                image: "from-emerald-500 to-blue-500",
                animation: "flip-in"
              },
              {
                title: "Mobile App Success",
                client: "StartupXYZ",
                result: "1M+ downloads in 6 months",
                description: "Cross-platform mobile app with engaging user experience",
                image: "from-purple-500 to-pink-500",
                animation: "flip-up"
              }
            ].map((study, index) => (
              <div
                key={index}
                className={`${study.animation} group cursor-pointer`}
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('VIEW CASE');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className={`w-full h-64 bg-gradient-to-br ${study.image} rounded-3xl mb-6 group-hover:scale-105 group-hover:rotate-2 transition-all duration-700 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
                </div>
                <div className="p-2">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {study.title}
                  </h3>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-emerald-400 font-semibold">{study.client}</span>
                    <span className="text-blue-400 font-bold">{study.result}</span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {study.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Portfolio Section - Horizontal Scroll */}
      <section className="portfolio-section h-screen flex items-center overflow-hidden relative">
        <div className="portfolio-bg absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-blue-900/10 transform"></div>
        <div className="portfolio-container flex relative z-10">
          {[
            { title: "Project Alpha", category: "Web Design", color: "from-emerald-500 to-blue-500", year: "2025" },
            { title: "Brand Beta", category: "Branding", color: "from-purple-500 to-pink-500", year: "2024" },
            { title: "App Gamma", category: "Mobile App", color: "from-blue-500 to-emerald-500", year: "2024" },
            { title: "Site Delta", category: "E-commerce", color: "from-pink-500 to-purple-500", year: "2023" },
            { title: "Platform Echo", category: "Web App", color: "from-emerald-500 to-purple-500", year: "2023" },
            { title: "System Foxtrot", category: "SaaS Platform", color: "from-yellow-500 to-red-500", year: "2024" }
          ].map((project, index) => (
            <div
              key={index}
              className="portfolio-item flex-shrink-0 w-screen h-screen flex items-center justify-center px-8"
            >
              <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="text-emerald-400 font-semibold mb-3">{project.year}</div>
                  <h3 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {project.title}
                  </h3>
                  <p className="text-xl text-emerald-400 mb-6 font-semibold">
                    {project.category}
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed mb-8">
                    Innovative design solutions that push creative boundaries and deliver exceptional user experiences through cutting-edge technology.
                  </p>
                  <button 
                    className="px-10 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 hover:scale-105"
                    onMouseEnter={() => {
                      setIsHovering(true);
                      setCursorText('VIEW PROJECT');
                    }}
                    onMouseLeave={() => {
                      setIsHovering(false);
                      setCursorText('');
                    }}
                  >
                    View Project
                  </button>
                </div>
                <div className={`h-80 bg-gradient-to-br ${project.color} rounded-3xl opacity-80 relative overflow-hidden group`}>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-4 border-2 border-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Timeline Section */}
      <section className="timeline-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="rotate-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Journey
            </h2>
          </div>
          
          <div className="relative">
            <div className="timeline-line absolute left-1/2 top-0 w-1 h-0 bg-gradient-to-b from-emerald-400 to-blue-400 transform -translate-x-1/2"></div>
            
            <div className="space-y-16">
              {[
                { year: "2020", title: "Company Founded", desc: "Started with a vision to revolutionize digital experiences", side: "left" },
                { year: "2021", title: "First Major Client", desc: "Landed our breakthrough project with TechCorp", side: "right" },
                { year: "2022", title: "Team Expansion", desc: "Grew to 15 talented developers and designers", side: "left" },
                { year: "2023", title: "Award Recognition", desc: "Won 'Best Digital Agency' at WebAwards", side: "right" },
                { year: "2024", title: "Global Expansion", desc: "Opened offices in 3 countries", side: "left" },
                { year: "2025", title: "Innovation Hub", desc: "Launched R&D division for emerging technologies", side: "right" }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`timeline-item opacity-0 ${item.side === 'left' ? 'transform translate-x-20' : 'transform -translate-x-20'} flex items-center ${item.side === 'left' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-5/12 ${item.side === 'left' ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:border-emerald-400/50 transition-all duration-500">
                      <div className="text-emerald-400 font-bold mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 w-5 h-5 bg-emerald-400 rounded-full transform -translate-x-1/2 border-4 border-black"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="stats-section py-32 px-8 bg-gradient-to-r from-black via-emerald-900/20 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="scale-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Our Impact
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: 500, label: "Projects Completed", suffix: "+", icon: "🚀" },
              { number: 150, label: "Happy Clients", suffix: "+", icon: "😊" },
              { number: 8, label: "Years Experience", suffix: "+", icon: "⭐" },
              { number: 24, label: "Support Hours", suffix: "/7", icon: "🛠️" }
            ].map((stat, index) => (
              <div key={index} className="p-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:border-emerald-400/50 transition-all duration-700">
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500">{stat.icon}</div>
                <div
                  ref={el => counterRefs.current[index] = el}
                  data-target={stat.number}
                  className="text-5xl md:text-7xl font-black mb-3 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"
                >
                  0
                </div>
                <span className="text-2xl font-bold text-emerald-400">{stat.suffix}</span>
                <div className="text-gray-400 mt-3 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="awards-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="elastic-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Awards & Recognition
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                title: "Webby Awards 2024", 
                category: "Best UX/UI Design", 
                icon: "🏆", 
                description: "Recognized for exceptional user experience design in enterprise applications" 
              },
              { 
                title: "Awwwards", 
                category: "Site of the Year", 
                icon: "⭐", 
                description: "Honored for innovative design and technical excellence in web development" 
              },
              { 
                title: "CSS Design Awards", 
                category: "Special Kudos", 
                icon: "🎨", 
                description: "Awarded for creative use of CSS animations and interactive elements" 
              },
              { 
                title: "Design Excellence", 
                category: "Gold Medal", 
                icon: "🥇", 
                description: "International design competition winner for brand identity systems" 
              },
              { 
                title: "Tech Innovation", 
                category: "Breakthrough Award", 
                icon: "💡", 
                description: "Recognized for innovative use of emerging technologies in digital products" 
              },
              { 
                title: "Mobile Excellence", 
                category: "Best App Design", 
                icon: "📱", 
                description: "Awarded for outstanding mobile application design and functionality" 
              }
            ].map((award, index) => (
              <div
                key={index}
                className="elastic-in award-glow p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:border-emerald-400/50 transition-all duration-700"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('AWARD');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="text-4xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                  {award.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {award.title}
                </h3>
                <div className="text-emerald-400 font-semibold mb-3">
                  {award.category}
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {award.description}
                </p>
                <div className="mt-4 w-full h-0.5 bg-gradient-to-r from-emerald-400/0 via-emerald-400 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="rotate-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Our Team
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Sarah Johnson", role: "Creative Director", emoji: "👩‍💻", color: "from-emerald-500 to-blue-500" },
              { name: "Marcus Chen", role: "Lead Developer", emoji: "👨‍💻", color: "from-purple-500 to-pink-500" },
              { name: "Elena Rodriguez", role: "UX Designer", emoji: "👩‍🎨", color: "from-blue-500 to-emerald-500" },
              { name: "David Kim", role: "Project Manager", emoji: "👨‍💼", color: "from-pink-500 to-purple-500" }
            ].map((member, index) => (
              <div
                key={index}
                className="rotate-in team-card p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 text-center group hover:border-emerald-400/50 transition-all duration-500"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('PROFILE');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className={`w-24 h-24 mx-auto mb-4 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500`}>
                  {member.emoji}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {member.name}
                </h3>
                <div className="text-emerald-400 font-semibold mb-3">
                  {member.role}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Passionate about creating exceptional digital experiences that push the boundaries of technology and design.
                </p>
                <div className="flex justify-center space-x-3 mt-4">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-70"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-70"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-70"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="scale-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Process
            </h2>
          </div>
          
          <div className="relative">
            <div className="grid md:grid-cols-4 gap-6 relative z-10">
              {[
                { step: "01", title: "Discovery", desc: "Research & strategy development", icon: "🔍", color: "from-emerald-500 to-emerald-400" },
                { step: "02", title: "Design", desc: "Wireframing & visual design", icon: "🎨", color: "from-blue-500 to-blue-400" },
                { step: "03", title: "Development", desc: "Coding & implementation", icon: "💻", color: "from-purple-500 to-purple-400" },
                { step: "04", title: "Delivery", desc: "Testing & launch", icon: "🚀", color: "from-pink-500 to-pink-400" }
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="process-step opacity-0 scale-75 mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${process.color} flex items-center justify-center text-2xl mb-3 shadow-lg`}>
                      {process.icon}
                    </div>
                    <div className="text-3xl font-black text-white mb-1">{process.step}</div>
                    <h3 className="text-lg font-bold mb-1 text-white">{process.title}</h3>
                    <p className="text-gray-400 text-sm">{process.desc}</p>
                  </div>
                  {index < 3 && (
                    <div className="process-connector hidden md:block h-1 w-0 mx-auto bg-gradient-to-r from-emerald-400/50 to-blue-400/50"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="clip-reveal text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Client Testimonials
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                text: "Absolutely transformed our digital presence. The attention to detail and creativity exceeded all expectations.", 
                author: "Jennifer Lee", 
                role: "CEO, TechInnovate",
                stars: 5
              },
              { 
                text: "Working with this team was a game-changer for our business. Their technical expertise is matched only by their creative vision.", 
                author: "Michael Torres", 
                role: "Marketing Director, GrowthCo",
                stars: 5
              },
              { 
                text: "The results speak for themselves - 300% increase in conversions after the website redesign. Incredible work!", 
                author: "Sarah Johnson", 
                role: "E-commerce Manager, StyleShop",
                stars: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="clip-up p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:border-emerald-400/50 transition-all duration-500"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('REVIEW');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <span key={i} className="testimonial-star text-yellow-400 text-lg mr-1">⭐</span>
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-4 italic text-sm">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="text-white font-bold">{testimonial.author}</div>
                  <div className="text-emerald-400 text-xs">{testimonial.role}</div>
                </div>
                <div className="mt-4 w-full h-0.5 bg-gradient-to-r from-emerald-400/0 via-emerald-400/50 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="slide-down text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Latest Insights
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                title: "Future of Web Animation", 
                category: "Design", 
                date: "May 15, 2025", 
                readTime: "5 min read",
                image: "from-emerald-500 to-blue-500"
              },
              { 
                title: "AI in UX Design", 
                category: "Technology", 
                date: "April 28, 2025", 
                readTime: "7 min read",
                image: "from-purple-500 to-pink-500"
              },
              { 
                title: "Mobile First Strategies", 
                category: "Development", 
                date: "April 12, 2025", 
                readTime: "6 min read",
                image: "from-blue-500 to-emerald-500"
              }
            ].map((post, index) => (
              <div
                key={index}
                className="slide-down group cursor-pointer"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('READ MORE');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className={`blog-image w-full h-48 bg-gradient-to-br ${post.image} rounded-3xl mb-4 transition-all duration-700`}></div>
                <div className="p-2">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-emerald-400 font-semibold text-xs">{post.category}</span>
                    <span className="text-gray-500 text-xs">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-3 text-sm">
                    Explore the latest trends and innovations shaping the future of digital experiences and technology.
                  </p>
                  <div className="text-blue-400 font-semibold text-xs flex items-center">
                    Read Article
                    <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section py-32 px-8 bg-gradient-to-br from-gray-900/50 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="scale-in text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Pricing Plans
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                plan: "Starter", 
                price: "$4,999", 
                description: "Perfect for small businesses and startups",
                features: ["Custom Design", "5 Pages", "SEO Setup", "3 Revisions", "1 Month Support"],
                highlight: false,
                color: "from-gray-600 to-gray-500"
              },
              { 
                plan: "Professional", 
                price: "$9,999", 
                description: "Ideal for growing businesses",
                features: ["Advanced Design", "10 Pages", "SEO Optimization", "Unlimited Revisions", "3 Months Support", "E-commerce Setup"],
                highlight: true,
                color: "from-emerald-500 to-blue-500"
              },
              { 
                plan: "Enterprise", 
                price: "$19,999", 
                description: "For large organizations with complex needs",
                features: ["Premium Design", "Unlimited Pages", "Advanced SEO", "Priority Support", "6 Months Support", "Full E-commerce", "Custom Features"],
                highlight: false,
                color: "from-purple-500 to-pink-500"
              }
            ].map((pricing, index) => (
              <div
                key={index}
                className={`scale-in ${pricing.highlight ? 'price-highlight transform scale-105' : ''} p-6 bg-gradient-to-br ${pricing.color} bg-opacity-10 backdrop-blur-xl rounded-3xl border border-white/10 group hover:border-emerald-400/50 transition-all duration-500`}
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('GET STARTED');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                {pricing.highlight && (
                  <div className="text-center mb-4">
                    <span className="inline-block px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-3 text-white text-center">{pricing.plan}</h3>
                <div className="text-4xl font-black mb-3 text-white text-center">
                  {pricing.price}
                </div>
                <p className="text-gray-400 text-center mb-6 text-sm">{pricing.description}</p>
                <ul className="space-y-3 mb-6 text-sm">
                  {pricing.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs mr-2">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl font-bold text-white hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 text-sm">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-32 px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flip-in mb-10">
            <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Ready to Begin?
            </h2>
          </div>
          
          <div className="slide-up mb-12">
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Let's create something extraordinary together. Get in touch with our team to discuss your project and how we can help bring your vision to life.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-12 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full font-bold text-lg text-white relative overflow-hidden group shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-all duration-500"
              onMouseEnter={() => {
                setIsHovering(true);
                setCursorText('CONTACT');
              }}
              onMouseLeave={() => {
                setIsHovering(false);
                setCursorText('');
              }}
            >
              <span className="relative z-10">Start a Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
            
            <button 
              className="px-12 py-4 border-2 border-white/30 rounded-full font-bold text-lg text-white relative overflow-hidden group backdrop-blur-sm hover:scale-105 transition-all duration-500"
              onMouseEnter={() => {
                setIsHovering(true);
                setCursorText('CALL');
              }}
              onMouseLeave={() => {
                setIsHovering(false);
                setCursorText('');
              }}
            >
              <span className="relative z-10">Schedule a Call</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="text-2xl font-black bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                NEXUS
              </div>
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                Creating extraordinary digital experiences that push the boundaries of innovation and design.
              </p>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors duration-300 cursor-pointer text-sm">📱</div>
                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors duration-300 cursor-pointer text-sm">💬</div>
                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors duration-300 cursor-pointer text-sm">🐦</div>
                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors duration-300 cursor-pointer text-sm">📸</div>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-white">Services</h3>
              <ul className="space-y-2 text-sm">
                {['Web Development', 'UI/UX Design', 'Mobile Apps', 'E-commerce', 'Branding', 'Digital Marketing'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-white">Company</h3>
              <ul className="space-y-2 text-sm">
                {['About Us', 'Our Team', 'Careers', 'Case Studies', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-white">Contact</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>hello@nexusstudio.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Innovation Street<br />San Francisco, CA 94103</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-xs mb-3 md:mb-0">
              © 2025 Nexus Studio. All rights reserved.
            </div>
            <div className="flex space-x-4 text-xs text-gray-400">
              <a href="#" className="hover:text-emerald-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-emerald-400 transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UltraAnimatedHomepage;