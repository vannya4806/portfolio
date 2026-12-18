import { config, collection, singleton, fields } from "@keystatic/core";

/**
 * Storage:
 * - Locally (no env var): the admin reads and writes the content/ folder.
 * - On Vercel: set NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO="your-username/your-repo"
 *   and /keystatic commits to GitHub, which redeploys the site.
 */
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

const order = fields.integer({
  label: "Order",
  description: "Lower numbers show first.",
  defaultValue: 10,
});

export default config({
  storage: repo ? { kind: "github", repo } : { kind: "local" },
  ui: {
    brand: { name: "Portfolio admin" },
    navigation: {
      Site: ["profile"],
      Content: ["projects", "experience", "education", "awards", "certificates"],
    },
  },

  singletons: {
    profile: singleton({
      label: "Profile",
      path: "content/profile",
      schema: {
        name: fields.text({ label: "Full name", validation: { isRequired: true } }),
        status: fields.text({
          label: "Status line",
          description: "Small line above the headline. Leave empty to hide.",
        }),
        headline: fields.text({ label: "Headline", validation: { isRequired: true } }),
        bio: fields.text({ label: "Bio", multiline: true }),
        location: fields.text({ label: "Location" }),
        email: fields.text({ label: "Email" }),
        github: fields.url({ label: "GitHub URL" }),
        linkedin: fields.url({ label: "LinkedIn URL" }),
        cv: fields.file({
          label: "CV (PDF)",
          description: "The Download CV buttons download this file.",
          directory: "public/files",
          publicPath: "/files/",
        }),
        pdStatus: fields.text({
          label: "Product Design page: status line",
          description: "Shown on /product-design. Leave empty to use the main status line.",
        }),
        pdHeadline: fields.text({ label: "Product Design page: headline" }),
        pdBio: fields.text({ label: "Product Design page: bio", multiline: true }),
        pdCv: fields.file({
          label: "Product Design page: CV (PDF)",
          description: "Leave empty to use the main CV.",
          directory: "public/files",
          publicPath: "/files/",
        }),
        contactHeading: fields.text({ label: "Contact heading", defaultValue: "Contact Me" }),
        contactText: fields.text({ label: "Contact text", multiline: true }),
        siteUrl: fields.url({
          label: "Site URL",
          description: "Your live address, used for link previews.",
        }),
      },
    }),
  },

  collections: {
    projects: collection({
      label: "Projects",
      path: "content/projects/*",
      slugField: "title",
      columns: ["title", "year"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        published: fields.checkbox({
          label: "Published",
          description: "Untick to hide without deleting.",
          defaultValue: true,
        }),
        order,
        category: fields.select({
          label: "Filter category",
          options: [
            { label: "AI/ML", value: "ai" },
            { label: "Software Development", value: "software" },
            { label: "Other", value: "other" },
          ],
          defaultValue: "ai",
        }),
        pdCategory: fields.select({
          label: "Filter category on the Product Design page",
          options: [
            { label: "Product Designer", value: "product" },
            { label: "AI Engineer", value: "ai" },
            { label: "Others", value: "other" },
          ],
          defaultValue: "other",
        }),
        kind: fields.text({ label: "Type label", description: "e.g. Machine learning, iOS, UI/UX design" }),
        year: fields.text({ label: "Year" }),
        summary: fields.text({
          label: "Card text",
          description: "One sentence about your part. Shown on the project card.",
          multiline: true,
          validation: { isRequired: true },
        }),
        award: fields.text({
          label: "Award badge",
          description: "e.g. 2nd place · KTI Hology 8.0. Leave empty for none.",
        }),

        caseLabel: fields.text({
          label: "Case study: label above the title",
          description: "e.g. Machine learning · DAC 2026",
        }),
        intro: fields.text({ label: "Case study: intro", multiline: true }),
        role: fields.text({ label: "Case study: my role" }),
        team: fields.text({ label: "Case study: team", description: "e.g. 2 people" }),
        timeline: fields.text({ label: "Case study: timeline" }),
        tools: fields.text({ label: "Case study: tools" }),
        links: fields.array(
          fields.object({
            label: fields.text({ label: "Label", description: "e.g. GitHub, Figma, App Store" }),
            url: fields.url({ label: "URL" }),
          }),
          { label: "Results: links (buttons)", itemLabel: (p) => p.fields.label.value || "Link" }
        ),
        whatIDid: fields.text({
          label: "What I did: intro",
          description: "One or two sentences on your role in the team.",
          multiline: true,
        }),
        steps: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            body: fields.text({ label: "Text", multiline: true }),
          }),
          { label: "What I did: steps", itemLabel: (p) => p.fields.title.value || "Step" }
        ),
        decisions: fields.array(
          fields.object({
            question: fields.text({ label: "Question" }),
            contextLabel: fields.select({
              label: "Context label",
              options: [
                { label: "Options", value: "Options" },
                { label: "Found", value: "Found" },
              ],
              defaultValue: "Options",
            }),
            context: fields.text({ label: "Context", multiline: true }),
            chose: fields.text({ label: "Chose", multiline: true }),
            why: fields.text({ label: "Why", multiline: true }),
          }),
          {
            label: "Key decisions (3)",
            description: "Three decisions, each with what you chose and why.",
            itemLabel: (p) => p.fields.question.value || "Decision",
            validation: { length: { max: 3 } },
          }
        ),
        results: fields.array(
          fields.object({
            label: fields.text({ label: "Button label", description: "e.g. 5% capacity" }),
            metrics: fields.array(
              fields.object({
                value: fields.text({ label: "Value" }),
                label: fields.text({ label: "Label" }),
              }),
              { label: "Numbers", itemLabel: (p) => `${p.fields.value.value} ${p.fields.label.value}` }
            ),
            note: fields.text({ label: "Small note" }),
          }),
          {
            label: "Results",
            description: "One item shows plain numbers. Two or more add switch buttons.",
            itemLabel: (p) => p.fields.label.value || "Result",
          }
        ),
      },
    }),

    experience: collection({
      label: "Experience",
      path: "content/experience/*",
      slugField: "role",
      columns: ["role", "period"],
      schema: {
        role: fields.slug({ name: { label: "Role" } }),
        organization: fields.text({ label: "Organization" }),
        period: fields.text({ label: "Period", description: "e.g. 2026 — now" }),
        order,
      },
    }),

    education: collection({
      label: "Education",
      path: "content/education/*",
      slugField: "degree",
      columns: ["degree", "period"],
      schema: {
        degree: fields.slug({ name: { label: "Degree" } }),
        detail: fields.text({ label: "School and detail", description: "e.g. Universitas Brawijaya · GPA 3.74 / 4.00" }),
        period: fields.text({ label: "Period" }),
        order,
      },
    }),

    awards: collection({
      label: "Awards",
      path: "content/awards/*",
      slugField: "title",
      columns: ["title", "rank"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        rank: fields.text({ label: "Rank", description: "e.g. 2nd, 3rd, Scholar" }),
        detail: fields.text({ label: "Detail", description: "e.g. Hology 8.0, Universitas Brawijaya 2025" }),
        order,
      },
    }),

    certificates: collection({
      label: "Certificates",
      path: "content/certificates/*",
      slugField: "name",
      columns: ["name", "year"],
      schema: {
        name: fields.slug({ name: { label: "Name" } }),
        detail: fields.text({ label: "Detail" }),
        year: fields.text({ label: "Year" }),
        order,
      },
    }),
  },
});
