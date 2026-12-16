// next/image sizes hints. Breakpoints match Tailwind's sm, md and lg.
// ds-allow-hardcode: these are media queries for the image loader, not styling.
export const SIZES = {
  thumb: "(min-width: 768px) 10rem, 7rem", // ds-allow-hardcode
  half: "(min-width: 1024px) 55vw, 100vw", // ds-allow-hardcode
  third: "(min-width: 1024px) 40vw, 100vw", // ds-allow-hardcode
  option: "(min-width: 640px) 22rem, 100vw", // ds-allow-hardcode
  full: "(min-width: 1200px) 1200px, 100vw", // ds-allow-hardcode
  quarter: "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw", // ds-allow-hardcode
};
