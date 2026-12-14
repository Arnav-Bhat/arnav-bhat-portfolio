import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountTimelines(sections: HTMLElement[]) {
  const [origin, engineer, flag, , , , journey] = sections;
  const ctx = gsap.context(() => {
    gsap.to(origin.querySelector(".intro"), {
      yPercent: -7,
      ease: "none",
      scrollTrigger: {
        trigger: origin,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.from(engineer.querySelectorAll("[data-engineer-block]"), {
      y: 24,
      opacity: 0.5,
      stagger: 0.1,
      scrollTrigger: {
        trigger: engineer,
        start: "top 89%",
        end: "center 65%",
        scrub: 0.25,
      },
    });
    const assembly = gsap.timeline({
      scrollTrigger: {
        trigger: flag,
        start: "top 55%",
        end: "bottom 105%",
        scrub: 0.18,
      },
    });
    assembly
      .from(
        flag.querySelector(".assembly"),
        {
          rotationX: 12,
          rotationY: -18,
          scale: 0.86,
          duration: 1,
          ease: "power1.inOut",
        },
        0,
      )
      .from(
        flag.querySelectorAll(".piece"),
        {
          xPercent: (i) => (i % 2 ? 9 : -12),
          yPercent: (i) => (i < 2 ? -7 : 9),
          z: (i) => 60 + i * 16,
          rotationY: (i) => (i % 2 ? 9 : -12),
          opacity: 0.13,
          stagger: 0.07,
          duration: 0.56,
          ease: "power2.out",
        },
        0,
      )
      .fromTo(
        flag.querySelector(".assembled"),
        { opacity: 0 },
        { opacity: 1, duration: 0.1 },
        0.9,
      )
      .to(flag.querySelector(".pieces"), { opacity: 0, duration: 0.06 }, 1);
    gsap.fromTo(
      journey.querySelector("[data-spine]"),
      { strokeDashoffset: 1000 },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: journey,
          start: "top 70%",
          end: "bottom 75%",
          scrub: true,
        },
      },
    );
    gsap.from(journey.querySelectorAll("[data-milestone]"), {
      y: 18,
      opacity: 0.55,
      stagger: 0.15,
      scrollTrigger: {
        trigger: journey,
        start: "top 85%",
        end: "center 65%",
        scrub: 0.25,
      },
    });
  });
  return () => ctx.revert();
}
