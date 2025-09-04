import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function scrollToSection(sectionId: string, offset: number = 80) {
  const element = document.querySelector(sectionId)
  if (element) {
    const offsetTop = (element as HTMLElement).offsetTop - offset
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    })
  }
}
