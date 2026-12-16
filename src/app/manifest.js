export const dynamic = "force-static";
export default function manifest() {
  return {
    name: "Service Towing Utah — Towing & Accident Recovery",
    short_name: "Service Towing",
    description:
      "Towing, accident recovery, flatbed and EV transport, roadside assistance and commercial fleet towing across northern Utah.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "browser",
    orientation: "portrait",
    background_color: "#eeeeee",
    theme_color: "#2d3c59",
    lang: "en-US",
    dir: "ltr",
    categories: ["automotive", "business"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
