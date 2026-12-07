export type CanvasFrame = {
  id: string;
  title: string;
  threeD: string;
  video: string;
  motion: string;
  mobile: string;
};

export const canvasFrames: CanvasFrame[] = [
  { id: "preloader", title: "00 · Preloader", threeD: "None. SVG + CSS + GSAP, under 20 KB", video: "None", motion: "Timecode ticks, leader sweep 3-2-1, slate clap, white flash, hero rack-focus. 1.8 to 3.0 s, skip button", mobile: "Same frames stacked, 16:9 panels" },
  { id: "hero", title: "01 · Hero + nav", threeD: "Canvas 1: reel + clapperboard GLBs (stand-ins shown), cursor parallax", video: "Dimmed showreel loop behind, poster first, desktop only", motion: "Headline line-mask reveal, props float, live timecode in nav", mobile: "Poster + headline first (LCP), one reel prop at 60vh, drag to tilt, bottom nav bar" },
  { id: "showreel", title: "02 · Showreel + stats + film strip", threeD: "None", video: "Reel opens the player on click (HLS)", motion: "Count-up stats, film strip drifts 60 s loop, pauses on hover", mobile: "Stats in a row of 3 under the reel, strip 120px" },
  { id: "clients", title: "03 · Worked with", threeD: "None", video: "None", motion: "None. Brackets brighten on hover", mobile: "Horizontal snap row of name plates" },
  { id: "doors", title: "04 · Doors + Behind the doors", threeD: "Canvas 2: hall + 5 doors in code. Door 02 near (8deg), door 03 open", video: "Preview plays only inside the open door", motion: "Proximity glow, hinge 900 ms, light spill", mobile: "No WebGL. CSS 2.5D snap carousel, EDL rows stack" },
  { id: "work", title: "05 · Selected work", threeD: "None. CSS tilt max 6deg on hover", video: "One preview at a time (card 02 shown playing), posters otherwise", motion: "Filter swap, hover tilt, brackets to brass", mobile: "One column, card nearest center plays, filter scrolls sideways" },
  { id: "work-modal", title: "05b · Case-study modal", threeD: "None", video: "Full video via HLS, custom controls, no browser chrome", motion: "Opens with 400 ms fade, focus trapped, Esc closes", mobile: "Player full width, details below, related in 3 columns" },
  { id: "timeline", title: "06 · Timeline", threeD: "None", video: "Monitor loads clip under playhead: poster, then preview", motion: "Scroll drives red playhead, clips light up, Space plays", mobile: "Sticky monitor, vertical clip list, tap to load, no scroll hijack" },
  { id: "words", title: "07 · From the edit bay", threeD: "None", video: "None", motion: "None", mobile: "Quotes stack. Whole section hidden until real quotes exist" },
  { id: "about", title: "08 · About", threeD: "None", video: "None", motion: "Photos parallax max 40px", mobile: "Contact sheet first, bio and slate below" },
  { id: "process", title: "09 · Process (paper band)", threeD: "None", video: "None", motion: "Steps reveal with line mask", mobile: "Steps as a vertical list, skills in 2 columns" },
  { id: "contact", title: "10 · Contact + footer", threeD: "None", video: "None (strip is posters)", motion: "Brass focus line on fields, success slate TAKE 1 - SENT", mobile: "Buttons full width, form one column, footer above bottom bar" },
];
