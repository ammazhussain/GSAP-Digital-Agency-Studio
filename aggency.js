// Animate all elements with class 'text-primary' inside an h1 tag
/*gsap.from("h1 .text-primary", {
    x: 50,
    opacity: 0,
    duration: 2,
    delay: 0.5,
    repeat: -1,
    yoyo: true
});*/
// File: Aggency.js
/*var tl = gsap.timeline({yoyo: true, repeat: -1});

tl.from("#text1", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});
tl.from("#text2", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});
tl.from("#text3", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});
tl.from("#text4", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});
tl.from("#text5", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});
tl.from("#text6", {
  x: -500,
  duration: 0.2,
  opacity: 0,
  scrub: 2,
});

  gsap.to(
    "#Profile-1", {
      y: -350,
      scrollTrigger: {
        trigger: "#Profile-Sec",
        start: "bottom 50%", // Start when the top of the element hits 80
      }
    }
  )

*/
// ====================
// Trigger-Space Animations
// ====================

// Move Trigger-Space-1 to the right
gsap.to(".Trigger-Space-1", {
  x: 100,
  scrollTrigger: {
    trigger: ".content",
    start: "bottom 55%",
    scrub: true,
  },
});

// Move Trigger-Space-2 to the left
gsap.to(".Trigger-Space-2", {
  x: -140,
  scrollTrigger: {
    trigger: ".content",
    start: "bottom 55%",
    scrub: true,
  },
});

// ====================
// Social Bar Entrance
// ====================

gsap.from(".social-bar .col", {
  opacity: 0,
  x: -20,
  duration: 0.9,
  delay: 0.2,
  ease: "power2.out",
});

// ====================
// Profile Section Parallax
// ====================

// Profile-1 moves down
gsap.to("#Profile-1", {
  y: 120,
  scrollTrigger: {
    trigger: "#Profile-Sec",
    start: "top 30%",
    end: "bottom 30%",
    scrub: 3,
  },
});

// Profile-2 moves up
gsap.to("#Profile-2", {
  y: -120,
  scrollTrigger: {
    trigger: "#Profile-Sec",
    start: "top 30%",
    end: "bottom 30%",
    scrub: 3,
  },
});

gsap.to("#Profile-3", {
  y: 65,
  scrollTrigger: {
    trigger: "#Profile-Sec-2",
    start: "top 30%",
    end: "bottom 30%",
    scrub: 3,
  },
});

// Profile-2 moves up
gsap.to("#Profile-4", {
  y: -60,
  scrollTrigger: {
    trigger: "#Profile-Sec-2",
    start: "top 30%",
    end: "bottom 30%",
    scrub: 3,
  },
});

gsap.registerPlugin(ScrollTrigger); // Ensure this is called only once

gsap.from("#Brand-Statement", {
  y: -30,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  scrollTrigger: {
    trigger: "#Brand-Statement",
    start: "top 85%", // adjust this based on when you want it to start
    toggleActions: "play none none none" // you can adjust this too
  }
});


  // Animate Headings
  gsap.from(".heading", {
  y: 50,
  duration: 1,
});

  // Animate Paragraph Lines
  gsap.from(".line", {
    scrollTrigger: {
      trigger: ".line",
      start: "bottom 50%",
      toggleActions: "play none none none"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15
  });

  gsap.registerPlugin(ScrollTrigger);

  // 1. Animate the "HONORABLE AWARDS" text and line first
  gsap.from("#line_sec", {
    width: 0,
    duration: 0.6,
    opacity: 0,
    scrollTrigger: {
      trigger: "#line_sec",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from("#line_sec ~ span", {
    y: -30,
    opacity: 0,
    duration: 0.7,
    scrollTrigger: {
      trigger: "#line_sec",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  // Animate the left text block
  gsap.from('#ach', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    scrollTrigger: {
      trigger: '#achivement_sec',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // Animate the right award list items
  gsap.from('#achivement_sec .col-lg-7 > div > div', {
    y: -50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    scrollTrigger: {
      trigger: '#achivement_sec',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });


// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animate brand logos
gsap.from(".brand", {
  y: -20,
  duration: 0.9,
  opacity: 0,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".brand",
    start: "top 80%", // when brand logos are 80% into viewport
  }
});

// Animate text rows
gsap.from("#left", {
  x: -30,
  duration: 0.8,
  opacity: 0,
  scrollTrigger: {
    trigger: "#left",
    start: "top 90%",
  }
});

gsap.from("#right", {
  x: 30,
  duration: 0.8,
  opacity: 0,
  scrollTrigger: {
    trigger: "#right",
    start: "top 90%",
  }
});

ScrollTrigger.create({
  trigger: "footer",
  start: "top 95%",
  end: "bottom bottom",
  onEnter: () => {
    gsap.to(".social-bar", {
      opacity: 0,
      x: -30, // slide to the left like the original entrance
      duration: 0.5,
      ease: "power2.inOut"
    });
  },
  onLeaveBack: () => {
    gsap.to(".social-bar", {
      opacity: 1,
      x: 0, // back to original position
      duration: 0.5,
      ease: "power2.out"
    });
  }
});



  // gsap.to(".achievement", {
  //   scrollTrigger: {
  //     trigger: "#achivement_sec",
  //     start: "bottom 90%", // triggers when top of element hits 85% of viewport
  //     toggleActions: "play none none none"
  //   },
  //   opacity: 0,
  //   y: 60,              // from below
  //   duration: 1.3,
  //   stagger: 0.25,
  //   ease: "power2.out"
  // });

  

// ====================
// AGENCY/STUDIO Loop Text
// ====================

const agency = document.getElementById("agency");
const studio = document.getElementById("studio");

const agencySpans = gsap.utils.toArray("#agency span");
const studioSpans = gsap.utils.toArray("#studio span");

// Timeline: infinite loop
const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });

// Initial state
gsap.set(agency, { visibility: "visible" });
gsap.set(studio, { visibility: "hidden" });
gsap.set([...agencySpans, ...studioSpans], { x: 0, opacity: 1 });

// AGENCY IN
tl.from(agencySpans, {
  x: -100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: "power2.out",
});

// Hold
tl.to({}, { duration: 1 });

// AGENCY OUT
tl.to(agencySpans, {
  x: 100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: "power2.in",
  onStart: () => gsap.set(studio, { visibility: "visible" }),
  onComplete: () => gsap.set(agency, { visibility: "hidden" }),
});

// STUDIO IN
tl.from(studioSpans, {
  x: -100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: "power2.out",
});

// Hold
tl.to({}, { duration: 1 });

// STUDIO OUT
tl.to(studioSpans, {
  x: 100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: "power2.in",
  onStart: () => gsap.set(agency, { visibility: "visible" }),
  onComplete: () => gsap.set(studio, { visibility: "hidden" }),
});

