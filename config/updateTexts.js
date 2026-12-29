// One-time content update. Safe to delete once it has run.
import Page from "../models/Page.js";

const OLD =
  "Use AI to support UX research, and currently setting up our own research software.";
const NEW = [
  "Use AI to support UX research, from planning to analysis.",
  "Setting up a simple in-house research tool to run surveys, recruit participants and analyse the results, with AI that connects the findings to what the company already knows.",
];

export async function updateTexts() {
  const home = await Page.findOne({ slug: "home" });
  const job = home?.experience.find((e) => e.experienceCompany === "Jurafuchs");
  // Already applied (or edited since): leave everything alone
  if (!job?.highlights.includes(OLD)) return;

  job.highlights = job.highlights.flatMap((h) => (h === OLD ? NEW : [h]));
  await home.save();
  console.log("✅ Texts updated");
}
