// One-time content update. Safe to delete once it has run.
import Page from "../models/Page.js";

const OLD =
  "Use AI to support UX research, and currently setting up our own research software.";
const NEW = [
  "Use AI to support UX research, from planning to analysis.",
  "Setting up a simple in-house research tool to run surveys, recruit participants and analyse the results, with AI that connects the findings to what the company already knows.",
];

const OLD_PORTRAIT =
  "https://res.cloudinary.com/jumaber/image/upload/v1750793404/julia_bywsxy.png";
const NEW_PORTRAIT =
  "https://juliamaribernaus.netlify.app/images/julia-portrait-pink.png";

export async function updateTexts() {
  const home = await Page.findOne({ slug: "home" });
  if (!home) return;

  // Only replace the old values, so later edits are left alone
  const job = home.experience.find((e) => e.experienceCompany === "Jurafuchs");
  if (job?.highlights.includes(OLD)) {
    job.highlights = job.highlights.flatMap((h) => (h === OLD ? NEW : [h]));
  }
  if (home.aboutPortrait === OLD_PORTRAIT) home.aboutPortrait = NEW_PORTRAIT;

  if (home.isModified()) {
    await home.save();
    console.log("✅ Texts updated");
  }
}
