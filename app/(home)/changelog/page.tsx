import { GITHUB_URL } from "@/app/site";

export const metadata = {
  title: "Changelog — blackchalk",
  description: "Release notes for the blackchalk component library.",
};

type Release = {
  version: string;
  date: string;
  summary: string;
  changes: string[];
};

/**
 * Hand-maintained for now. Once releases are tagged on GitHub this could read from
 * the Releases API at build time instead.
 */
const RELEASES: Release[] = [
  {
    version: "0.6.0",
    date: "December 2026",
    summary: "Every component behaves like the element it renders, so blackchalk can carry a real product's screens.",
    changes: [
      "The component contract (docs/contract.md, shipped in the package): every component forwards its ref, passes native props through and shows its state as data-* attributes",
      "One naming scheme for values: value/defaultValue/onValueChange, checked/onCheckedChange, open/onOpenChange. Text fields are native: onChange receives the event",
      "Breaking: SketchInput, SketchTextarea and SketchSearchInput pass the event to onChange; use onValueChange for the string. Other renamed props still work and warn once",
      "Forms work with react-hook-form register(); SketchButton defaults to type=\"button\" and gains loading, start/end icons and as=\"a\"",
      "Sizes sm, md and lg on every boxed control, and data-density=\"compact\" for dense desktop screens",
      "Menus, popovers, selects, dialogs and drawers handle focus, keys, dismissal and collision-aware positioning",
      "New SketchPopover, the SketchDropdownMenu family with submenus, SketchDateField and SketchDateRangeField, multi-select SketchCombobox, a toast() queue, a generic SketchTable, card and dialog parts, chart legends and a collapsible app-shell sidebar",
      "Every drawn line is seeded, so components and charts hold still across re-renders and resizes",
      "Storybook 11, behaviour tests for every component, and CI running the checks and an axe sweep in light and dark",
    ],
  },
  {
    version: "0.5.0",
    date: "October 2026",
    summary: "Built for agents: the rules ship in the package, and every value is a token.",
    changes: [
      "AGENTS.md, CATALOG.md and a Claude Code skill ship inside the npm package",
      "Components for the common 80%, draw the rest: the rules now say to build a missing piece from SketchOutline and SketchText instead of leaving it out",
      "New SketchText: eight named text styles, from display headline to hand-written note",
      "New SketchOutline: the drawn line around any content, as a rectangle, rounded rectangle, pill or circle",
      "New SketchPhoneFrame: a phone drawn around its children; drawers and modals opened inside stay inside it",
      "The type scale is in Caveat's real sizes (body 24px, up to a 92px hero), with no size-adjust behind it. A host that sets its own font may need to retune --sketch-text-*",
      "A theme's roughness setting calms or loosens every drawn line at once",
      "An optional second font for running text, --sketch-font-body",
      "SketchGrid and SketchProductGrid never exceed their column count on wide screens",
      "New roughness, spacing and type-scale tokens; every component draws from them",
      "Components are marked as client modules, so Next.js Server Component pages can render them",
      "New blackchalk/tokens entry: tokens and theme maths with no React, for server code",
      "Themes derive the same colours as the stylesheet (muted text now meets WCAG AA through the provider too)",
      "SketchCardGrid reaches its column count; metric tile sparklines no longer run into the value",
    ],
  },
  {
    version: "0.4.0",
    date: "September 2026",
    summary: "Embeddable anywhere, including inside a shadow root.",
    changes: [
      "Modals, dialogs and drawers take an optional container, or one set once with SketchPortalProvider",
      "blackchalk/styles.host.css: the tokens resolve inside a shadow root as well as the document",
      "lockScroll opt-out on SketchModal and SketchDrawer",
      "blackchalk/static: the same components with no animation runtime, about 40 KB gzipped lighter for a typical import",
      "New SketchSpinViewer, a frame-scrub 360 viewer",
      "SketchScrollRow full-bleed edge-to-edge mode",
    ],
  },
  {
    version: "0.3.0",
    date: "July 2026",
    summary: "Accessibility overhaul — the library is now axe-clean.",
    changes: [
      "Full keyboard operability: tabs, select, combobox, dropdown, date-picker grid, radios and rating",
      "Accessible names + ARIA roles across inputs, dialogs, tooltips, pagination and steppers",
      "Visible on-brand keyboard focus, plus focus trap and scroll lock for modals and drawers",
      "Modals, dialogs and drawers now inherit a scoped dark theme",
      "New SketchRangeSlider — a two-handle min/max slider",
      "Prepublish accessibility regression gate keeps releases axe-clean",
    ],
  },
  {
    version: "0.2.1",
    date: "June 2026",
    summary: "Fill-token refinements for consistent rough.js backgrounds.",
    changes: [
      "Background fills split by semantic role — object fills vs state fills",
      "Image placeholder uses the faint object fill",
    ],
  },
  {
    version: "0.2.0",
    date: "June 2026",
    summary: "Fluid charts and rough.js fills across surfaces.",
    changes: [
      "Charts re-render fluidly via ResizeObserver",
      "Rough.js fills on skeleton blocks and table zebra stripes",
      "Assorted visual polish across components",
    ],
  },
  {
    version: "0.1.1",
    date: "2026",
    summary: "Visual and responsive polish from the first design review.",
    changes: [
      "Hand-drawn close icon for cart item remove + modal close",
      "Killed the native search clear button and a serif leak in portalled surfaces",
      "Responsive + visual fixes across components",
    ],
  },
  {
    version: "0.1.0",
    date: "2026",
    summary: "First public extraction from the production design system.",
    changes: [
      "~70 hand-drawn components built on rough.js",
      "Single-hue theming with light/dark modes",
      "SSR-friendly, single stylesheet, no runtime CSS-in-JS",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-20">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Changelog</h1>
        <p className="mt-2 text-fd-muted-foreground">
          What's new in blackchalk. See full history on{" "}
          <a href={GITHUB_URL} className="underline">
            GitHub
          </a>
          .
        </p>
      </header>

      <ol className="relative border-l pl-8">
        {RELEASES.map((r) => (
          <li key={r.version} className="mb-12 last:mb-0">
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-fd-background bg-fd-foreground" />
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-semibold tracking-tight">
                v{r.version}
              </h2>
              <span className="text-sm text-fd-muted-foreground">{r.date}</span>
            </div>
            <p className="mt-1 text-fd-muted-foreground">{r.summary}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {r.changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
