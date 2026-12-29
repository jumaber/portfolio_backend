// One-time content update. Safe to delete once it has run.
import Page from "../models/Page.js";
import Project from "../models/Project.js";

const EMAIL = "fraubernaus@gmail.com";
const paragraph = (id, text) => ({ id, type: "paragraph", data: { text } });

export async function updateTexts() {
  const home = await Page.findOne({ slug: "home" }).lean();
  // Already applied (or edited since): leave everything alone
  if (!home || home.experience.some((e) => e.experienceCompany === "Jurafuchs"))
    return;

  const [, ...restOfAbout] = home.aboutDescription.blocks;

  await Page.updateOne(
    { slug: "home" },
    {
      $set: {
        description: {
          ...home.description,
          blocks: [
            paragraph(
              "intro-2026",
              "I'm a <b>designer, researcher and former founder</b> who understands code. I turn user insights into products that feel good to use, with AI helping me go deeper into data, prototype faster and keep learning."
            ),
          ],
        },
        aboutDescription: {
          ...home.aboutDescription,
          blocks: [
            paragraph(
              "about-2026-1",
              "I'm a Senior Product Designer at Jurafuchs, where I'm redesigning the whole app and shaping how we use AI in research and design."
            ),
            paragraph(
              "about-2026-2",
              "AI helps me go further in all of it: deeper qualitative and quantitative analysis, faster prototypes, richer animation. It's also how I keep learning, picking up new tools and strengthening my skills with every project."
            ),
            ...restOfAbout,
          ],
        },
        contactDescription:
          "Want to talk about cool stuff? Let's stay in touch.",
        contactButton: "Say hi",
        contactButtonURL: `mailto:${EMAIL}`,
      },
      $push: {
        experience: {
          $position: 0,
          $each: [
            {
              experienceTitle: "Senior Product Designer",
              experienceCompany: "Jurafuchs",
              experienceLocation: "Remote (Berlin, Germany)",
              experiencePeriod: "Oct 2025 - Present",
              highlights: [
                "Redesigning the entire app with a new UI and branding: Start, content library (Stoff), Forum, Profile, Sign-up/Login and Onboarding.",
                "Introduced AI into the design process in Figma to explore ideas faster and add richer animation.",
                "Use AI to support UX research, and currently setting up our own research software.",
              ],
            },
          ],
        },
      },
    }
  );
  await Page.updateOne(
    { slug: "imprint" },
    { $set: { imprintContactEmail: EMAIL } }
  );
  await Project.updateOne({ slug: "design-friends" }, { $set: { liveUrl: "" } });
  console.log("✅ Texts updated");
}
