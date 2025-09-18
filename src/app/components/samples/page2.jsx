"use client";
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const UltraAnimatedHomepage = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const titleRefs = useRef([]);
  const magneticRefs = useRef([]);
  const cursorRef = useRef(null);
  const counterRefs = useRef([]);
  const skillRefs = useRef([]);
  const trainRef = useRef(null);
  const trainTrackRef = useRef(null);
  const trainWheelsRef = useRef([]);
  
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set('.char', { opacity: 0, y: 30 });
      gsap.set('.reveal-element', { opacity: 0, y: 50 });
      gsap.set('.slide-up', { opacity: 0, y: 50 });
      gsap.set('.slide-left', { opacity: 0, x: -50 });
      gsap.set('.slide-right', { opacity: 0, x: 50 });
      gsap.set('.scale-in', { opacity: 0, scale: 0.8 });
      gsap.set('.rotate-in', { opacity: 0, rotation: -5 });
      gsap.set('.flip-in', { opacity: 0, rotationY: 10 });
      gsap.set('.stagger-item', { opacity: 0, y: 20 });
      gsap.set('.train-element', { x: -100, opacity: 0 });
      gsap.set('.train-track', { scaleX: 0 });

      // Hero Animations with advanced text effects
      const textTimeline = gsap.timeline({ delay: 0.3 });
      textTimeline
        .to('.char', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: {
            amount: 1.5,
            from: "random"
          },
          ease: "back.out(1.2)"
        })
        .to('.hero-subtitle', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.5")
        .to('.hero-cta', {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out"
        }, "-=0.3");

      // Floating elements animation
      gsap.to('.float-element', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          amount: 1.5,
          from: "random"
        }
      });

      // Infinite horizontal scroll for tech stack
      gsap.to('.tech-scroll', {
        x: '-50%',
        duration: 30,
        repeat: -1,
        ease: "none"
      });

      // Train Animation with ScrollTrigger
      const trainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.train-section',
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          onEnter: () => {
            // Start wheel rotation when train enters view
            gsap.to('.train-wheel', {
              rotation: 360,
              duration: 1,
              repeat: -1,
              ease: "none"
            });
          },
          onEnterBack: () => {
            // Reverse wheel rotation when scrolling back up
            gsap.to('.train-wheel', {
              rotation: -360,
              duration: 1,
              repeat: -1,
              ease: "none"
            });
          }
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
        }, "-=1.5");

      // About Section with advanced stagger
      gsap.timeline({
        scrollTrigger: {
          trigger: '.about-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.slide-up', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      })
      .to('.about-image', {
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: "power2.out"
      }, "-=0.5");

      // Services Section with magnetic card effect
      gsap.timeline({
        scrollTrigger: {
          trigger: '.services-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.slide-left', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      })
      .to('.slide-right', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      }, "-=0.4");

      // Skills Section with progress bar animation
      gsap.timeline({
        scrollTrigger: {
          trigger: '.skills-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.skill-bar', {
        width: (i, el) => el.dataset.width,
        duration: 1.5,
        stagger: 0.2,
        ease: "power2.out"
      })
      .to('.skill-number', {
        textContent: (i, el) => el.dataset.number,
        duration: 1.5,
        snap: { textContent: 1 },
        stagger: 0.2,
        ease: "power2.out"
      }, "-=1.5");

      // Portfolio Section with advanced card flip
      gsap.timeline({
        scrollTrigger: {
          trigger: '.portfolio-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.flip-in', {
        opacity: 1,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });

      // Process Section with connected timeline
      gsap.timeline({
        scrollTrigger: {
          trigger: '.process-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.process-step', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: "back.out(1.2)"
      })
      .to('.process-connector', {
        width: "100%",
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out"
      }, "-=0.8");

      // Stats Section with counter animation
      counterRefs.current.forEach((counter, index) => {
        if (counter) {
          const target = parseInt(counter.dataset.target);
          gsap.timeline({
            scrollTrigger: {
              trigger: counter,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          })
          .fromTo(counter, 
            { textContent: 0 },
            {
              textContent: target,
              duration: 2,
              ease: "power2.out",
              snap: { textContent: 1 },
              delay: index * 0.1
            }
          );
        }
      });

      // Team Section with staggered appearance
      gsap.timeline({
        scrollTrigger: {
          trigger: '.team-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.rotate-in', {
        opacity: 1,
        rotation: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });

      // Testimonials Section with scale animation
      gsap.timeline({
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: "top 85%",
          toggleActions: "play none none none"
        }
      })
      .to('.scale-in', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });

      // Advanced Parallax Effects
      gsap.to('.parallax-slow', {
        y: -30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      });

      gsap.to('.parallax-fast', {
        y: -60,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

    }, containerRef);

    // Enhanced Custom Cursor with Magnetic Effect
    const handleMouseMove = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });
    };

    // Magnetic button effect
    const handleMagnetic = (e, isEntering, element) => {
      if (isEntering) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const handleMouseMoveMagnetic = (e) => {
          const deltaX = (e.clientX - centerX) * 0.2;
          const deltaY = (e.clientY - centerY) * 0.2;
          
          gsap.to(element, {
            x: deltaX,
            y: deltaY,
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
    <div ref={containerRef} className="relative bg-white text-gray-800 overflow-hidden cursor-none">
      {/* Enhanced Custom Cursor */}
      <div 
        ref={cursorRef}
        className={`fixed pointer-events-none z-50 transition-all duration-300 ${
          isHovering ? 'w-20 h-20' : 'w-6 h-6'
        }`}
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className={`w-full h-full rounded-full border-2 border-[#C9FE6E] ${
          isHovering ? 'bg-[#C9FE6E]/20 backdrop-blur-sm' : 'bg-transparent'
        }`}>
          {isHovering && (
            <div className="flex items-center justify-center h-full text-xs font-bold">
              {cursorText}
            </div>
          )}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="float-element absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              backgroundColor: i % 3 === 0 ? '#C9FE6E' : i % 3 === 1 ? '#C9FE6E80' : '#C9FE6E40',
              opacity: 0.3 + Math.random() * 0.4
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-md bg-white/90 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-black text-[#C9FE6E]">
              NEXUS
            </div>
            <div className="flex space-x-6">
              {['Work', 'About', 'Services', 'Skills', 'Team', 'Contact'].map((item) => (
                <button
                  key={item}
                  ref={el => magneticRefs.current.push(el)}
                  className="magnetic-btn relative px-3 py-2 text-gray-600 hover:text-[#C9FE6E] transition-all duration-300 font-medium group"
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
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9FE6E] transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-8 overflow-hidden pt-20">
        <div className="text-center z-10 max-w-7xl">
          <div className="overflow-hidden mb-6">
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight text-gray-900">
              {splitText('MODERN')}
            </h1>
          </div>
          
          <div className="overflow-hidden mb-6">
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight text-[#C9FE6E]">
              {splitText('WEB')}
            </h1>
          </div>

          <div className="overflow-hidden mb-6">
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight text-gray-900">
              {splitText('DEVELOPMENT')}
            </h1>
          </div>
          
          <div className="overflow-hidden mb-10">
            <p className="hero-subtitle opacity-0 transform translate-y-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Building exceptional digital experiences with cutting-edge technology and innovative design
            </p>
          </div>

          <div className="hero-cta opacity-0 transform translate-y-10 scale-95 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-10 py-3 bg-[#C9FE6E] rounded-lg font-semibold text-gray-900 relative overflow-hidden group shadow-md hover:shadow-lg transition-shadow duration-300"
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
            </button>
            
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-10 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 relative overflow-hidden group hover:border-[#C9FE6E] transition-colors duration-300"
              onMouseEnter={(e) => {
                handleMagnetic(e, true, e.currentTarget);
                setIsHovering(true);
                setCursorText('CONTACT');
              }}
              onMouseLeave={(e) => {
                handleMagnetic(e, false, e.currentTarget);
                setIsHovering(false);
                setCursorText('');
              }}
            >
              <span className="relative z-10">Get Started</span>
            </button>
          </div>
        </div>

        {/* Parallax Elements */}
        <div className="parallax-slow absolute top-1/4 right-1/4 w-40 h-40 bg-[#C9FE6E]/10 rounded-full blur-xl" />
        <div className="parallax-fast absolute bottom-1/4 left-1/4 w-60 h-60 bg-[#C9FE6E]/5 rounded-full blur-xl" />
      </section>

      {/* Tech Stack Marquee */}
      <div className="py-8 bg-gray-50 overflow-hidden">
        <div className="flex whitespace-nowrap">
          <div className="tech-scroll flex items-center space-x-12 text-xl font-semibold text-gray-600">
            <span>React</span><span>•</span><span>Next.js</span><span>•</span><span>TypeScript</span><span>•</span>
            <span>Node.js</span><span>•</span><span>GraphQL</span><span>•</span><span>Tailwind CSS</span><span>•</span>
            <span>React</span><span>•</span><span>Next.js</span><span>•</span><span>TypeScript</span><span>•</span>
            <span>Node.js</span><span>•</span><span>GraphQL</span><span>•</span><span>Tailwind CSS</span><span>•</span>
          </div>
        </div>
      </div>

      {/* Train Animation Section */}
      <section className="train-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Our Development Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Like a well-oiled machine, our workflow moves with precision and power
            </p>
          </div>
          
          <div className="relative h-64">
            {/* Train Track */}
            <div ref={trainTrackRef} className="train-track absolute top-1/2 left-0 w-full h-2 bg-gradient-to-r from-[#C9FE6E]/20 via-[#C9FE6E]/50 to-[#C9FE6E]/20 transform -translate-y-1/2"></div>
            
            {/* Train Elements */}
            <div ref={trainRef} className="train-element absolute top-1/2 left-0 w-16 h-16 bg-gradient-to-r from-[#C9FE6E] to-[#a0e05a] rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-2">
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-4 h-4 bg-gray-800 rounded-full"></div>
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-4 h-4 bg-gray-800 rounded-full"></div>
              </div>
              <span>1</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-r from-[#a0e05a] to-[#87c947] rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-3">
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-5 h-5 bg-gray-800 rounded-full"></div>
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-5 h-5 bg-gray-800 rounded-full"></div>
              </div>
              <span>2</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-2/4 w-24 h-24 bg-gradient-to-r from-[#87c947] to-[#6fb236] rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-2 w-full flex justify-between px-4">
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-6 h-6 bg-gray-800 rounded-full"></div>
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-6 h-6 bg-gray-800 rounded-full"></div>
              </div>
              <span>3</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-3/4 w-28 h-28 bg-gradient-to-r from-[#6fb236] to-[#589b25] rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-3 w-full flex justify-between px-5">
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-7 h-7 bg-gray-800 rounded-full"></div>
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-7 h-7 bg-gray-800 rounded-full"></div>
              </div>
              <span>4</span>
            </div>
            
            <div className="train-element absolute top-1/2 left-full w-32 h-32 bg-gradient-to-r from-[#589b25] to-[#438215] rounded-full transform -translate-y-1/2 -translate-x-1/2 flex items-center justify-center text-white font-bold shadow-lg">
              <div className="train-wheels absolute -bottom-3 w-full flex justify-between px-6">
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-8 h-8 bg-gray-800 rounded-full"></div>
                <div ref={el => trainWheelsRef.current.push(el)} className="train-wheel w-8 h-8 bg-gray-800 rounded-full"></div>
              </div>
              <span>5</span>
            </div>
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
                <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section py-24 px-8 relative overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="slide-up text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              About Our Company
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are a team of passionate developers and designers creating digital solutions that make a difference
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="slide-up mb-8">
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  Founded in 2018, we've been helping businesses transform their digital presence with innovative web solutions.
                </p>
              </div>
              <div className="slide-up">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-[#C9FE6E] rounded-full"></span>
                    <span>5+ years of industry experience</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-[#C9FE6E] rounded-full"></span>
                    <span>Modern technology stack</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-[#C9FE6E] rounded-full"></span>
                    <span>Client-focused approach</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="slide-up about-image transform scale-90 rotate-2 relative">
              <div className="w-full h-80 bg-gradient-to-br from-[#C9FE6E]/20 to-gray-100 rounded-2xl border border-gray-200 relative overflow-hidden"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="slide-left text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Our Services
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Web Development", desc: "Modern, responsive websites and web applications", icon: "💻" },
              { title: "UI/UX Design", desc: "User-centered design that enhances experience", icon: "🎨" },
              { title: "E-commerce", desc: "Online stores with seamless shopping experiences", icon: "🛒" },
              { title: "Mobile Apps", desc: "iOS and Android applications", icon: "📱" },
              { title: "SEO Optimization", desc: "Improve visibility and search rankings", icon: "🔍" },
              { title: "Maintenance", desc: "Ongoing support and updates", icon: "⚙️" }
            ].map((service, index) => (
              <div
                key={index}
                className={`${index % 2 === 0 ? 'slide-left' : 'slide-right'} p-6 bg-white rounded-xl border border-gray-200 hover:border-[#C9FE6E] transition-all duration-300 group hover:shadow-md`}
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('VIEW');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#C9FE6E] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section py-24 px-8 relative overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Technical Expertise
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              {[
                { skill: "Frontend Development", percentage: 95 },
                { skill: "Backend Systems", percentage: 90 },
                { skill: "UI/UX Design", percentage: 85 },
                { skill: "DevOps & Cloud", percentage: 88 }
              ].map((item, index) => (
                <div key={index} className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-semibold text-gray-800">{item.skill}</span>
                    <span 
                      ref={el => skillRefs.current.push(el)}
                      className="skill-number text-[#C9FE6E] font-bold"
                      data-number={item.percentage}
                    >
                      0%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="skill-bar h-full bg-[#C9FE6E] rounded-full transition-all duration-1000 ease-out"
                      data-width={`${item.percentage}%`}
                      style={{ width: '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div>
              <div className="p-6 bg-white rounded-xl border border-gray-200">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Approach</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-[#C9FE6E] rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>Modern technology stack</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-[#C9FE6E] rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>Agile development methodology</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-[#C9FE6E] rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>Continuous integration & deployment</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-5 h-5 bg-[#C9FE6E] rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">✓</span>
                    <span>Quality assurance testing</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A structured approach to delivering exceptional results
            </p>
          </div>
          
          <div className="relative">
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Discovery", desc: "Research & strategy development", icon: "🔍" },
                { step: "02", title: "Design", desc: "Wireframing & visual design", icon: "🎨" },
                { step: "03", title: "Development", desc: "Coding & implementation", icon: "💻" },
                { step: "04", title: "Delivery", desc: "Testing & launch", icon: "🚀" }
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="process-step opacity-0 scale-90 mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-[#C9FE6E] flex items-center justify-center text-2xl mb-3 shadow-md">
                      {process.icon}
                    </div>
                    <div className="text-3xl font-black text-gray-900 mb-1">{process.step}</div>
                    <h3 className="text-lg font-bold mb-1 text-gray-900">{process.title}</h3>
                    <p className="text-gray-600 text-sm">{process.desc}</p>
                  </div>
                  {index < 3 && (
                    <div className="process-connector hidden md:block h-1 w-0 mx-auto bg-gradient-to-r from-[#C9FE6E] to-gray-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio-section py-24 px-8 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Our Work
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our latest projects and see how we've helped businesses succeed
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "E-Commerce Platform", 
                category: "Web Development", 
                description: "Complete online store with custom features",
              },
              { 
                title: "Corporate Website", 
                category: "UI/UX Design", 
                description: "Modern design for a growing business",
              },
              { 
                title: "Mobile Application", 
                category: "App Development", 
                description: "iOS and Android fitness tracking app",
              },
              { 
                title: "SaaS Dashboard", 
                category: "Web App", 
                description: "Data visualization and analytics platform",
              },
              { 
                title: "Brand Identity", 
                category: "Branding", 
                description: "Complete rebrand for tech startup",
              },
              { 
                title: "Booking System", 
                category: "Web Development", 
                description: "Reservation platform for service business",
              }
            ].map((project, index) => (
              <div
                key={index}
                className="flip-in group cursor-pointer bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('VIEW CASE');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="w-full h-48 bg-gradient-to-br from-[#C9FE6E]/20 to-gray-100 relative overflow-hidden"></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#C9FE6E] font-semibold text-sm">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#C9FE6E] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              By The Numbers
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: 250, label: "Projects Completed", suffix: "+", icon: "🚀" },
              { number: 120, label: "Happy Clients", suffix: "+", icon: "😊" },
              { number: 5, label: "Years Experience", suffix: "+", icon: "⭐" },
              { number: 98, label: "Client Satisfaction", suffix: "%", icon: "❤️" }
            ].map((stat, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl border border-gray-200 group hover:shadow-md transition-shadow duration-300">
                <div className="text-3xl mb-4">{stat.icon}</div>
                <div
                  ref={el => counterRefs.current[index] = el}
                  data-target={stat.number}
                  className="text-4xl md:text-5xl font-black mb-2 text-[#C9FE6E]"
                >
                  0
                </div>
                <span className="text-xl font-bold text-[#C9FE6E]">{stat.suffix}</span>
                <div className="text-gray-600 mt-3 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section py-24 px-8 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the talented individuals behind our success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Sarah Johnson", role: "Lead Developer", emoji: "👩‍💻" },
              { name: "Marcus Chen", role: "UI/UX Designer", emoji: "👨‍🎨" },
              { name: "Elena Rodriguez", role: "Project Manager", emoji: "👩‍💼" },
              { name: "David Kim", role: "Frontend Developer", emoji: "👨‍💻" }
            ].map((member, index) => (
              <div
                key={index}
                className="rotate-in p-6 bg-white rounded-xl border border-gray-200 text-center group hover:shadow-md transition-shadow duration-300"
                onMouseEnter={() => {
                  setIsHovering(true);
                  setCursorText('PROFILE');
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setCursorText('');
                }}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-[#C9FE6E]/20 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  {member.emoji}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[#C9FE6E] transition-colors duration-300">
                  {member.name}
                </h3>
                <div className="text-[#C9FE6E] font-semibold mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Passionate about creating exceptional digital experiences with modern technology.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Client Testimonials
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                text: "The team delivered an exceptional website that exceeded our expectations. Professional and highly skilled.", 
                author: "Jennifer Lee", 
                role: "CEO, TechInnovate",
                stars: 5
              },
              { 
                text: "Working with this team was a great experience. They understood our vision and executed perfectly.", 
                author: "Michael Torres", 
                role: "Marketing Director",
                stars: 5
              },
              { 
                text: "Our new website has significantly improved our online presence and customer engagement.", 
                author: "Sarah Johnson", 
                role: "E-commerce Manager",
                stars: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="scale-in p-6 bg-gray-50 rounded-xl border border-gray-200 group hover:shadow-md transition-shadow duration-300"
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
                    <span key={i} className="text-yellow-400 text-lg mr-1">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4 text-sm">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="text-gray-900 font-bold">{testimonial.author}</div>
                  <div className="text-[#C9FE6E] text-xs">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-24 px-8 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
              Ready to Start Your Project?
            </h2>
          </div>
          
          <div className="mb-12">
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Let's discuss how we can help bring your ideas to life with our expertise in web development and design.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-10 py-3 bg-[#C9FE6E] rounded-lg font-semibold text-gray-900 shadow-md hover:shadow-lg transition-shadow duration-300"
              onMouseEnter={(e) => {
                handleMagnetic(e, true, e.currentTarget);
                setIsHovering(true);
                setCursorText('CONTACT');
              }}
              onMouseLeave={(e) => {
                handleMagnetic(e, false, e.currentTarget);
                setIsHovering(false);
                setCursorText('');
              }}
            >
              Start a Project
            </button>
            
            <button 
              ref={el => magneticRefs.current.push(el)}
              className="magnetic-btn px-10 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:border-[#C9FE6E] transition-colors duration-300"
              onMouseEnter={(e) => {
                handleMagnetic(e, true, e.currentTarget);
                setIsHovering(true);
                setCursorText('CALL');
              }}
              onMouseLeave={(e) => {
                handleMagnetic(e, false, e.currentTarget);
                setIsHovering(false);
                setCursorText('');
              }}
            >
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="text-2xl font-black text-[#C9FE6E] mb-4">
                NEXUS
              </div>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                Creating exceptional digital experiences with modern web technologies.
              </p>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200 hover:bg-[#C9FE6E] transition-colors duration-300 cursor-pointer text-sm">📱</div>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200 hover:bg-[#C9FE6E] transition-colors duration-300 cursor-pointer text-sm">💬</div>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200 hover:bg-[#C9FE6E] transition-colors duration-300 cursor-pointer text-sm">🐦</div>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-gray-900">Services</h3>
              <ul className="space-y-2 text-sm">
                {['Web Development', 'UI/UX Design', 'Mobile Apps', 'E-commerce', 'SEO', 'Maintenance'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-[#C9FE6E] transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-gray-900">Company</h3>
              <ul className="space-y-2 text-sm">
                {['About Us', 'Our Team', 'Careers', 'Projects', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-[#C9FE6E] transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4 text-gray-900">Contact</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>hello@nexusdev.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Web Street<br />San Francisco, CA 94103</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-xs mb-3 md:mb-0">
              © 2025 Nexus Dev. All rights reserved.
            </div>
            <div className="flex space-x-4 text-xs text-gray-500">
              <a href="#" className="hover:text-[#C9FE6E] transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-[#C9FE6E] transition-colors duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UltraAnimatedHomepage;