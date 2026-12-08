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
  rajnish: image(
    "team-rajnish.jpeg",
    "Rajnish Chaudhary, CEO and Founder",
    "rajnish-CWi7JnZ9.jpeg",
  ),
  pratik: image("team-pratik.jpeg", "Pratik Chaudhary, Co-Founder", "team-2.JPG-BxqyVGs6.jpeg"),
  sajan: image("team-sajan.webp", "Sajan Amatya, Project Manager", "IMG_1756-BS7HjwMv.PNG"),
  utsav: image("team-utsav.webp", "Utsav Shrestha, Backend Developer", "image-BIqeJhnY.png"),
  aayush: image("team-aayush.jpeg", "Aayush Shrestha, BDE - Finance"),
  smith: image("team-smith.jpeg", "Smith Himal, Full Stack Developer"),
  project: image(
    "project-hotel-grill-durbar.webp",
    "Hotel Grill Durbar website",
    "image-dsQzjjTK.png",
  ),
  support: image("service-247.jpeg", "Round-the-clock technical support", "24hr-C50JoWgT.jpeg"),
  social: image("hero-student-BCagbZBu.jpg", "Vision Dynamic digital services"),
};
export const introVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260922_195107_ed3f055a-3a13-4a71-b743-e10310454246.mp4";
