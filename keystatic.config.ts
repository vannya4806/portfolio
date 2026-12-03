import { config, collection, singleton, fields } from "@keystatic/core";

/**
 * Storage:
 * - Locally (no env var set): content is read from and saved to this folder.
 * - On Vercel: set NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO="your-username/your-repo"
 *   and the /keystatic admin will commit changes to GitHub, which triggers a redeploy.
 */
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

/** One portfolio version (AI, iOS, UI/UX). Lists are shown in the order given here. */
const versionFields = (defaultLabel: string) =>
  fields.object(
    {
      headline: fields.text({
        label: "Headline",
        description: "One position only, e.g. iOS Developer",
        defaultValue: defaultLabel,
      }),
      bio: fields.text({ label: "Short bio", multiline: true }),
      cv: fields.file({
        label: "CV for this version (PDF)",
        description: "Leave empty to use the CV from Profile.",
        directory: "public/files",
        publicPath: "/files/",
      }),
      projects: fields.array(
        fields.object({
          project: fields.relationship({ label: "Project", collection: "projects" }),
          summary: fields.text({
            label: "Card summary for this version (optional)",
            description: "Leave empty to use the project's own summary.",
            multiline: true,
          }),
        }),
        {
          label: "Highlighted projects (in this order)",
          description: "Leave empty to show every featured project.",
          itemLabel: (props) => props.fields.project.value ?? "(pick a project)",
        }
      ),
      achievements: fields.array(
        fields.relationship({ label: "Achievement", collection: "achievements" }),
        {
          label: "Achievements (in this order)",
          description: "Leave empty to show all.",
          itemLabel: (props) => props.value ?? "(pick one)",
        }
      ),
      certificates: fields.array(
        fields.relationship({ label: "Certificate", collection: "certificates" }),
        {
          label: "Certificates (in this order)",
          description: "Leave empty to show all.",
          itemLabel: (props) => props.value ?? "(pick one)",
        }
      ),
      leadership: fields.array(
        fields.relationship({ label: "Leadership role", collection: "leadership" }),
        {
          label: "Leadership (in this order)",
          description: "Leave empty to show all.",
          itemLabel: (props) => props.value ?? "(pick one)",
        }
      ),
    },
    { label: defaultLabel }
  );

const sortDate = fields.date({
  label: "Sort date",
  description: "Used only to order items (newest first). Not shown on the site.",
  validation: { isRequired: true },
});

export default config({
  storage: repo ? { kind: "github", repo } : { kind: "local" },
  ui: {
    brand: { name: "Portfolio admin" },
    navigation: {
      Site: ["profile", "versions"],
      Content: ["projects", "experience", "achievements", "certificates", "leadership"],
    },
  },

  singletons: {
    profile: singleton({
      label: "Profile",
      path: "content/profile",
      schema: {
        name: fields.text({ label: "Full name", validation: { isRequired: true } }),
        logo: fields.text({
          label: "Logo text",
          description: "Shown top-left, e.g. vannya.dev",
          defaultValue: "vannya.dev",
        }),
        status: fields.text({
          label: "Status line",
          description: "Shown above the headline. Leave empty to hide.",
        }),
        headline: fields.text({ label: "Headline", validation: { isRequired: true } }),
        bio: fields.text({ label: "Short bio", multiline: true }),
        location: fields.text({ label: "Location" }),
        email: fields.text({ label: "Email" }),
        github: fields.url({ label: "GitHub URL" }),
        linkedin: fields.url({ label: "LinkedIn URL" }),
        cv: fields.file({
          label: "CV (PDF)",
          directory: "public/files",
          publicPath: "/files/",
        }),
        contactHeading: fields.text({
          label: "Contact heading",
          defaultValue: "Building something with AI?",
        }),
        contactText: fields.text({ label: "Contact text", multiline: true }),
        siteUrl: fields.url({
          label: "Site URL",
          description: "Your live address, e.g. https://vannya.dev (used for link previews).",
        }),
      },
    }),

    versions: singleton({
      label: "Portfolio versions",
      path: "content/versions",
      schema: {
        ai: versionFields("AI Engineer"),
        ios: versionFields("iOS Developer"),
        uiux: versionFields("UI/UX Designer"),
      },
    }),
  },

  collections: {
    projects: collection({
      label: "Projects",
      path: "content/projects/*",
      slugField: "title",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        published: fields.checkbox({
          label: "Published",
          description: "Untick to hide this project without deleting it.",
          defaultValue: true,
        }),
        featured: fields.checkbox({
          label: "Featured on home page",
          defaultValue: true,
        }),
        status: fields.select({
          label: "Status badge",
          options: [
            { label: "None", value: "none" },
            { label: "In progress", value: "in-progress" },
            { label: "Published paper", value: "published-paper" },
            { label: "Award winner", value: "award" },
          ],
          defaultValue: "none",
        }),
        role: fields.text({ label: "Your role" }),
        context: fields.text({
          label: "Context",
          description: "e.g. DAC 2026 · team of 2",
        }),
        date: fields.text({ label: "Date shown", description: "e.g. Sep 2026" }),
        sortDate,
        summary: fields.text({
          label: "One-line summary",
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "App screenshot or mockup. Optional.",
          directory: "public/images/projects",
          publicPath: "/images/projects/",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tools / tags",
          itemLabel: (props) => props.value,
        }),
        highlights: fields.array(
          fields.object({
            value: fields.text({ label: "Value", description: "e.g. 96.8%" }),
            label: fields.text({ label: "Label", description: "e.g. audit precision" }),
          }),
          {
            label: "Key metrics (max 2 shown on card)",
            itemLabel: (props) => `${props.fields.value.value} ${props.fields.label.value}`,
          }
        ),
        links: fields.object(
          {
            github: fields.url({ label: "GitHub" }),
            figma: fields.url({ label: "Figma" }),
            demo: fields.url({ label: "Live demo" }),
            paper: fields.url({ label: "Paper" }),
            appStore: fields.url({ label: "App Store" }),
          },
          { label: "Links (buttons only appear when filled)" }
        ),
        problem: fields.text({ label: "Problem", multiline: true }),
        approach: fields.array(fields.text({ label: "Step", multiline: true }), {
          label: "Approach (steps)",
          itemLabel: (props) => props.value.slice(0, 60),
        }),
        scenarios: fields.array(
          fields.object({
            label: fields.text({ label: "Button label", description: "e.g. 5% capacity" }),
            metrics: fields.array(
              fields.object({
                value: fields.text({ label: "Value" }),
                label: fields.text({ label: "Label" }),
              }),
              {
                label: "Metrics",
                itemLabel: (props) => `${props.fields.value.value} ${props.fields.label.value}`,
              }
            ),
            note: fields.text({ label: "Small note under the numbers" }),
          }),
          {
            label: "Interactive results (optional)",
            description: "Add 2+ scenarios to show switchable result buttons.",
            itemLabel: (props) => props.fields.label.value,
          }
        ),
        sections: fields.array(
          fields.object({
            heading: fields.text({ label: "Heading", description: "e.g. fairness" }),
            body: fields.text({ label: "Text", multiline: true }),
          }),
          {
            label: "Extra sections",
            itemLabel: (props) => props.fields.heading.value,
          }
        ),
      },
    }),

    experience: collection({
      label: "Experience & education",
      path: "content/experience/*",
      slugField: "title",
      schema: {
        title: fields.slug({ name: { label: "Title", description: "e.g. iOS Engineer" } }),
        organization: fields.text({ label: "Organization" }),
        period: fields.text({ label: "Period shown", description: "e.g. 2026.03 — now" }),
        sortDate,
        description: fields.text({ label: "Description", multiline: true }),
      },
    }),

    achievements: collection({
      label: "Achievements",
      path: "content/achievements/*",
      slugField: "title",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        badge: fields.text({ label: "Badge", description: "e.g. #2 · Jul 2026" }),
        detail: fields.text({ label: "Detail", description: "e.g. Pekan IT UNISKA · Replate" }),
        sortDate,
      },
    }),

    certificates: collection({
      label: "Certificates",
      path: "content/certificates/*",
      slugField: "name",
      schema: {
        name: fields.slug({ name: { label: "Certificate name" } }),
        issuer: fields.text({ label: "Issuer" }),
        date: fields.text({ label: "Date shown", description: "e.g. Oct 2026" }),
        sortDate,
        image: fields.image({
          label: "Certificate image",
          directory: "public/images/certificates",
          publicPath: "/images/certificates/",
        }),
        credentialId: fields.text({ label: "Credential ID" }),
        verifyUrl: fields.url({ label: "Verification link" }),
      },
    }),

    leadership: collection({
      label: "Leadership",
      path: "content/leadership/*",
      slugField: "role",
      schema: {
        role: fields.slug({ name: { label: "Role" } }),
        organization: fields.text({ label: "Organization / detail" }),
        date: fields.text({ label: "Date shown", description: "e.g. 2026.08" }),
        sortDate,
      },
    }),
  },
});
