import { imgur, type RemoteImage } from "./image";

/**
 * All visual media is referenced from existing remote hosting.
 * Nothing in this file is bundled with the site.
 */
export const media = {
  heroMarine: imgur(
    "5Nd26EJ",
    3840,
    2160,
    "Angular dark facade of the Marine Research Center against a pale coastal sky",
    { sizes: "100vw" },
  ),
  heroAlRashed: imgur(
    "4TmXfzM",
    3840,
    2160,
    "Al-Rashed residential complex at night, its stone facades washed in warm light",
    { sizes: "100vw" },
  ),
  heroInterior: imgur(
    "c4oItQ5",
    1080,
    1440,
    "Contemporary living room in warm oak, stone and linen",
    { ext: "jpg", sizes: "100vw" },
  ),
  studioDetail: imgur(
    "jHF9GCZ",
    3840,
    2160,
    "Close view of the Al-Rashed facade at night, its stone mouldings washed in warm light",
    { sizes: "100vw" },
  ),
  projectAlRashed: imgur(
    "Sl4bfoI",
    3840,
    2160,
    "Aerial night view of the Al-Rashed residential complex and its illuminated stone facades",
    { sizes: "(min-width: 900px) 54vw, 100vw" },
  ),
  projectMarine: imgur(
    "0rvjoub",
    3840,
    2160,
    "Aerial approach to the Marine Research Center and its coastal landscape",
    { sizes: "(min-width: 900px) 54vw, 100vw" },
  ),
  projectAB: imgur(
    "HMfS7mA",
    1080,
    1440,
    "Living room with a tailored stone table, soft sofa and layered textiles",
    { ext: "jpg", sizes: "(min-width: 900px) 54vw, 100vw" },
  ),
  servicesArchitecture: imgur(
    "Lw0l4UR",
    3840,
    2160,
    "Daylight study of the Al-Rashed stone facade, arched windows and palm planting",
    { sizes: "(min-width: 900px) 46vw, 100vw" },
  ),
  servicesInteriors: imgur(
    "2tTqhfy",
    1080,
    1440,
    "Reception room with a chandelier, tailored shelving and a soft seating group",
    { ext: "jpg", sizes: "(min-width: 900px) 46vw, 100vw" },
  ),
  experiencePoster: imgur(
    "6Du1ZL1",
    1080,
    1440,
    "Interior study of a living room used for the TODECORE Experience real-time walkthrough",
    { ext: "jpg", sizes: "(min-width: 1000px) 57vw, 100vw" },
  ),
  approachScene: imgur(
    "u1XPsAL",
    3840,
    2160,
    "Night aerial of the Al-Rashed complex, showing the geometry of the residential block",
    { sizes: "100vw" },
  ),
  contactScene: imgur(
    "qI1GMsI",
    3840,
    2160,
    "Street-level night view of the Al-Rashed facade, planting and entrance",
    { sizes: "100vw" },
  ),
} satisfies Record<string, RemoteImage>;

/**
 * TODECORE Experience walkthrough, hosted on Google Drive.
 * Swap for a Vimeo/YouTube embed when the studio has one.
 */
export const experienceVideo = {
  embedUrl:
    "https://drive.google.com/file/d/1_m-2_Xuu1UrUN4DAnKOVl0pYQTAwpUfZ/preview",
  watchUrl:
    "https://drive.google.com/file/d/1_m-2_Xuu1UrUN4DAnKOVl0pYQTAwpUfZ/view",
  poster: media.experiencePoster,
  title: "TODECORE Experience — interactive architectural walkthrough",
};
