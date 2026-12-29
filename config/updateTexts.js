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
  const home = await Page.findOne({ slug: "home" }).lean();
  if (!home) return;

  // Only replace the old values, so later edits are left alone. Each field is
  // written on its own: saving the whole page fails if another field is invalid.
  const highlights = await Page.updateOne(
    { slug: "home", "experience.highlights": OLD },
    {
      $set: {
        "experience.$.highlights": home.experience
          .find((e) => e.highlights?.includes(OLD))
          ?.highlights.flatMap((h) => (h === OLD ? NEW : [h])),
      },
    }
  );
  const portrait = await Page.updateOne(
    { slug: "home", aboutPortrait: OLD_PORTRAIT },
    { $set: { aboutPortrait: NEW_PORTRAIT } }
  );
  console.log(
    `✅ Texts updated: highlights ${highlights.modifiedCount}, portrait ${portrait.modifiedCount}`
  );
}
