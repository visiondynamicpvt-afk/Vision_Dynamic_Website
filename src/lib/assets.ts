import studioBackground from "@/assets/vision-studio-background.png.asset.json";

export type BrandAsset = { local: string; remote: string; alt: string };
const image = (filename: string, alt: string, liveFilename = filename): BrandAsset => ({
  local: `/assets/${filename}`,
  remote: `https://visiondynamic.com.np/assets/${liveFilename}`,
  alt,
});
export const assets = {
  hero: {
    local: "/assets/vision-studio-background.jpg?v=studio-clean",
    remote: studioBackground.url,
    alt: "Vision Dynamic's sculptural VD monogram in a glass architectural studio overlooking Kathmandu and the Himalayas",
  },
  heroMobile: {
    local: "/assets/vision-studio-background-mobile.jpg?v=studio-mobile-1",
    remote: studioBackground.url,
    alt: "Vision Dynamic's sculptural VD monogram in a vertical glass architectural studio overlooking Kathmandu and the Himalayas",
  },
  logo: image("logo.png", "Vision Dynamic logo", "logo-CryIMLch.png"),
  rajnish: {
    local: "/assets/team-rajnish.jpeg?v=2",
    remote: "https://visiondynamic.com.np/assets/rajnish-CWi7JnZ9.jpeg",
    alt: "Rajnish Chaudhary, CEO & Founder of Vision Dynamic Pvt. Ltd.",
  },
  pratik: image(
    "team-pratik.jpeg",
    "Pratik Chaudhary, Co-Founder & Lead Full Stack Developer at Vision Dynamic Pvt. Ltd.",
    "team-2.JPG-BxqyVGs6.jpeg",
  ),
  sajan: image("team-sajan.webp", "Sajan Amatya, Project Manager", "IMG_1756-BS7HjwMv.PNG"),
  utsav: image("team-utsav.webp", "Utsav Shrestha, Backend Developer", "image-BIqeJhnY.png"),
  aayush: image("team-aayush.jpeg", "Aayush Shrestha, BDE - Finance"),
  smith: image("team-smith.jpeg", "Smith Himal, Full Stack Developer"),
  project: image(
    "project-hotel-grill-durbar.webp",
    "Hotel Grill Durbar website",
    "image-dsQzjjTK.png",
  ),
  omsun: image("project-omsun.jpg", "Omsun solar solutions website"),
  support: image("service-247.jpeg", "Round-the-clock technical support", "24hr-C50JoWgT.jpeg"),
  social: image("hero-student-BCagbZBu.jpg", "Vision Dynamic digital services"),
};
export const introVideo = "/assets/intro-eye.mp4?v=cropped";
