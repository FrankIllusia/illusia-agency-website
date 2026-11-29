import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.io"],
  // The decks are self-contained static pages under public/. Next does not
  // serve a directory index, so each one is mapped to its file.
  async rewrites() {
    return [
      { source: "/our-deck", destination: "/our-deck/index.html" },
      { source: "/experiential-examples", destination: "/experiential-examples/index.html" },
      { source: "/bms-examples", destination: "/bms-examples/index.html" },
      { source: "/salesforce-deck", destination: "/salesforce-deck/index.html" },
      { source: "/sjv", destination: "/sjv/index.html" },
      { source: "/mediaradar-pricing-deck", destination: "/mediaradar-pricing-deck/index.html" },
      { source: "/oakhill-deck", destination: "/oakhill-deck/index.html" },
      { source: "/devon-deck", destination: "/devon-deck/index.html" },
      { source: "/oakhill-campaign-deck", destination: "/oakhill-campaign-deck/index.html" },
      { source: "/illusia-capabilities", destination: "/illusia-capabilities/index.html" },
      { source: "/anne-klein-ss27", destination: "/anne-klein-ss27/index.html" },
      { source: "/selected-work", destination: "/selected-work/index.html" },
    ];
  },
};

export default nextConfig;
