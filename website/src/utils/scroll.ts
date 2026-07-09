export function scrollToSection(id: string): void {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function formatWhatsApp(display: string): string {
  return display.replace(/[^0-9]/g, '')
}