import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const revealText = (element: string) => {
  const split = new SplitText(element, { type: 'chars' })
  gsap.from(split.chars, {
    opacity: 0,
    y: 50,
    rotateX: -90,
    stagger: 0.02,
    duration: 0.8,
    ease: 'back.out',
  })
}

export const reelCardHover = (element: HTMLElement, isHover: boolean) => {
  gsap.to(element, {
    scale: isHover ? 1.05 : 1,
    duration: 0.3,
    ease: 'power2.out',
  })
}

export const scrollFadeUp = (elements: string) => {
  gsap.from(elements, {
    y: 60,
    opacity: 0,
    filter: 'blur(10px)',
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: elements,
      start: 'top 85%',
    },
  })
}
