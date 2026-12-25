export type ProjectImage = {
  src: string
  alt: string
  caption: string
  width?: number
  height?: number
}

export type ProjectBlock = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  images?: ProjectImage[]
}

export type ProjectPhase = {
  id: string
  label: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  blocks?: ProjectBlock[]
}

export type Project = {
  slug: string
  title: string
  cardTitle: string
  category: string
  client: string
  summary: string
  cardSummary: string
  role: string
  projectType: string
  duration?: string
  goal: string
  overview: string[]
  cover: ProjectImage
  phases: ProjectPhase[]
  originalUrl: string
}

const image = (
  folder: string,
  filename: string,
  alt: string,
  caption: string,
  size?: { width: number; height: number }
): ProjectImage => ({
  src: `/portfolio/images/${folder}/${filename}`,
  alt,
  caption,
  ...(size ? { width: size.width, height: size.height } : {}),
})

export const projects: Project[] = [
  {
    slug: "quiet-ink-design-system",
    title: "Quiet Ink - A Design System Built With AI",
    cardTitle: "Quiet Ink: A Design System Built With AI",
    category: "Design system",
    client: "Self-initiated",
    summary: "The system behind this portfolio - and the AI-assisted workflow that keeps it honest.",
    cardSummary:
      "How a documented design system changes what AI can be trusted with - built on this site, verified on this site.",
    role: "Designer & front-end builder",
    projectType: "Website + design system",
    goal: "Build and ship this portfolio with an AI collaborator doing real work in it - and find, in practice, where AI-assisted design work can be trusted and where it cannot.",
    overview: [
      "This site is its own case study. Quiet Ink - the near-black-on-paper design system behind it - was designed and built with an AI collaborator writing most of the code, while judgment, taste, and final verification stayed with me. Every claim on this page can be checked by opening the site, its Storybook, or its repository.",
      "The point is not that AI wrote a website. It is that a documented, atomic design system changes what AI can be trusted with: a structured hierarchy tells the model which values, primitives, and patterns are allowed - and the same structure makes its mistakes visible fast enough to matter.",
    ],
    cover: image(
      "quiet-ink",
      "cover-quiet-ink.png",
      "The portfolio's case-study page and a panel of design-token swatches floating on a graphite canvas",
      "Quiet Ink", { width: 850, height: 400 }
    ),
    originalUrl: "https://mikedmccarthy.com",
    phases: [
      {
        id: "align",
        label: "Align",
        title: "Decide the contract before anyone generates",
        paragraphs: [
          "Most AI-assisted workflows start at the prompt. The quality of the result is set earlier than that - in the conversation before it: which sources are real, what counts as done, what may be changed and what may only be reviewed. On this project that pre-flight was a standing step. An exploratory question got an answer, never an edit; edits happened only after the approach was agreed.",
          "The same rule applied to the system itself. Before any screen was built, the design decisions were written down: a DESIGN.md document holding the palette, the type scale, spacing, shape, motion, and a section of explicit rules for design agents - what they may choose, and what they may not.",
        ],
        bullets: [
          "One document defines every value once; nothing is allowed to change a value anywhere else.",
          "Agent rules encode judgment - when a token is used - not just which tokens exist.",
          "Scope, sources, and acceptance criteria agreed before generation starts.",
        ],
      },
      {
        id: "system",
        label: "System",
        title: "An atomic system as the constraint on generation",
        paragraphs: [
          "An unstructured brief forces a model to guess layout, styling, and naming on every request - and it will guess differently each time. The atomic structure removes most of the guessing: color, spacing, radius, and state tokens define what values exist; a small set of primitives defines what building blocks exist; the rules document defines when each is allowed. Generation happens inside that space.",
          "This maps onto a distinction worth stating plainly: tokens are values, doctrine is judgment. The CSS custom properties (111 of them, all derived from the document) say what the colors and spaces are. The rules section says when the error red is allowed, why focus rings are never used as text color, and why dark mode inverts inside the same hue family. A model that reads both produces output that matches the system instead of approximating it.",
          "The layering also pays an efficiency tax bill. Because buttons, cards, and dialogs already exist as tested primitives, new screens are composed rather than re-invented - a request like “add an error state to this flow” touches a shared component once instead of regenerating similar markup on every page.",
        ],
        blocks: [
          {
            title: "The system in the open",
            paragraphs: [
              "The design tokens are published inside Storybook as a live documentation page, read from the running stylesheet rather than copied into a doc - so the reference cannot drift from the implementation.",
            ],
            images: [
              image(
  "quiet-ink",
  "storybook-tokens.png",
                "Storybook documentation page listing the Quiet Ink color tokens with hex values and usage notes, read live from the stylesheet",
                "Design tokens, documented live", { width: 1888, height: 1188 }
              ),
            ],
          },
        ],
      },
      {
        id: "flow",
        label: "Workflow",
        title: "The adjusted flow: align, delegate, verify, document",
        paragraphs: [
          "Working this way changed my UX flow in one specific way: I stopped reviewing outputs and started auditing systems. The sequence below ran on every change to this site, from a button variant to a full case study.",
          "The division of labor was explicit. I prompted in the system's own language - “compose this from the existing primitives”, “use the defined focus treatment” - and kept the design surface: the Figma side of the work was mine, the code side was the AI's. Every change arrived as a diff, reviewed in GitHub before merge; the history is the audit trail. And when a change revealed a gap in the document - a missing token, an unstated rule - the document was updated in the same commit as the code, because an agent copies whatever the docs say, true or not.",
        ],
        blocks: [
          {
            title: "The loop that actually ran",
            paragraphs: [
              "Two stages are the ones most “AI workflow” summaries skip, and they are where quality is set: the scope agreement before generation, and the rendered-page verification after it.",
            ],
            images: [
              image(
  "quiet-ink",
  "flow-diagram.png",
                "Eight-stage loop: Align, Doctrine, Tokens, Atoms, Story gate, Pages, Verify, Update docs, feeding back to Align",
                "The flow every change on this site went through", { width: 1600, height: 900 }
              ),
            ],
          },
        ],
      },
      {
        id: "limits",
        label: "Limits",
        title: "Where AI fell short: the checks pass, and the output is still wrong",
        paragraphs: [
          "The clearest lesson came from an unglamorous task: placing screenshots into the case study. AI was genuinely useful as a structural scaffold - mapping which frame belonged in which section, slicing exports, wiring captions. Then it shipped three kinds of wrong that no check caught: a full-page frame placed as if it were a component frame, two screenshots of the same screen presented as different features, and - the instructive one - a one-pixel border.",
          "A light hairline was baked into every exported screenshot. When I asked for a check, the model tested for a white edge (pixels at 250 or above), got a clean result, and reported it honestly. The line was #BDC3CB - just under the threshold, because the check encoded what the checker believed about borders instead of what was actually on screen. A human saw it in one glance.",
          "That is the general shape of the limit. AI verifies against the criteria it believed; a human notices when the criteria themselves are wrong. Checks can be automated; the question “are the checks the right ones?” cannot be. As a sequencing problem - which step belongs where, what an error state implies three screens later - the model can frame the problem well and still not own the answer.",
        ],
        blocks: [
          {
            title: "What shipped after the human pass",
            paragraphs: [
              "After the review loop: consistent framing on the brand canvas, no duplicate screens, and a single-pixel-perfect edge - verified the slow way, by looking at the rendered page.",
            ],
            images: [
              image(
  "quiet-ink",
  "case-figures.png",
                "The AgilLink case study page rendering figures as screenshots matted on the brand-navy canvas",
                "Case-study figures after human verification", { width: 1888, height: 1188 }
              ),
            ],
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        title: "What held up, what I would change",
        paragraphs: [
          "As of writing: 111 design tokens defined once, eleven shared primitives, ten story files driving 43 render tests that run against the real stylesheet, and a deploy pipeline where the last gate is a human reading the diff. A single token added for figure framing (one line, plus its document entry in the same commit) restyled every image window across every case study - the argument for “values in one place” told as a ten-line diff.",
          "The tradeoffs are real and I hit two of them. Verification suites make over-fragmentation cheap to survive but not free: too many micro-atoms and every change becomes a meeting of diffs. And stale documentation is not a cosmetic problem in this setup - agents copy outdated rules faithfully, which is why the rule became “docs change in the same commit or the change is incomplete.” This is also why the ecosystem is converging on the same idea from different directions: token-and-context starters like democrito, design systems exposed to agents over MCP servers, and Brad Frost's own recent writing on keeping atomic systems as the substrate AI builds on.",
          "What I would change: start the perceptual QA pass earlier - the human looking at rendered output belongs in the loop from day one, not as a rescue; and write acceptance criteria down at scope time instead of holding them in my head, because “does this pass the checks?” is only as good as the checks.",
        ],
        blocks: [
          {
            title: "The public surface",
            paragraphs: [
              "The cards below are rendered by the same system the case study describes - the constraint and the proof are the same artifact.",
            ],
            images: [
              image(
  "quiet-ink",
  "home-cards.png",
                "The portfolio home page rendering dark-themed case-study cards built from the Quiet Ink primitives",
                "Home grid, composed entirely from the system", { width: 1888, height: 1188 }
              ),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "agillink-vendor-center",
    title: "AgilLink Vendor Center",
    cardTitle: "AgilLink Vendor Center",
    category: "Accounting platform",
    client: "AgilLink",
    summary: "A clearer way to create, manage, and pay the vendors behind a business.",
    cardSummary:
      "A redesigned vendor experience — creation, bulk import, payment methods, and settings — for a small-business accounting platform.",
    role: "User experience designer",
    projectType: "Web application",
    goal: "Redesign vendor management so bookkeeping teams and business owners can add vendors, connect payment methods, and get paid tasks done without leaving context or calling for support.",
    overview: [
      "AgilLink provides outsourced accounting and bookkeeping for growing businesses, with a client platform built on top of QuickBooks. Vendors sit at the center of that work: every bill, payment run, and reconciliation touches them.",
      "The redesign covered the full vendor lifecycle — browsing and reviewing vendors, creating and importing them in bulk, attaching ACH, wire, and Bill Pay payment methods, and the settings that control how vendor payments are recorded.",
    ],
    cover: image(
      "vendor-redesign",
      "cover-vendor-redesign.png",
      "The vendors list with an Add a payment method panel, and an Add international wire dialog floating in front",
      "Vendor Center", { width: 850, height: 400 }
    ),
    originalUrl: "",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Understand how vendor work actually happens",
        paragraphs: [
          "Vendor management touched every team — bookkeepers setting up a client's books, support agents unblocking a payment, owners trying to pay a supplier. Discovery mapped where each of them got stuck.",
          "Most friction clustered around the moments between the happy paths: a vendor created in a hurry with missing details, a bulk import that failed with no clear reason, a wire payment blocked by an incomplete form.",
        ],
        bullets: [
          "Creating a vendor meant leaving the task you were working on and filling a long form.",
          "Payment methods — ACH, domestic and international wires — each had different required details that users learned only after errors.",
          "Onboarding a client's full vendor list was slow, and failures in bulk uploads were hard to diagnose.",
          "Destructive actions like deleting a vendor carried real risk in a live ledger.",
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Keep people in context, and make states explicit",
        paragraphs: [
          "The direction: every vendor task should be completable without losing your place, and every system state — empty, loading, error, success — should tell you exactly what happened and what to do next.",
        ],
        bullets: [
          "Create and edit vendors from a side sheet, in context.",
          "Design every payment method flow around its real required fields.",
          "Give bulk import real feedback: progress, results, and recoverable errors.",
          "Treat banks as reusable records — matched by SWIFT autocomplete, editable from any payment.",
          "Surface settings — deposit recording, default accounts — where vendors are managed.",
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Design the flows, one state at a time",
        paragraphs: [
          "The work moved flow by flow — add, import, pay, correct — and each flow was designed through every state it could visit, not just its default screen.",
        ],
        blocks: [
          {
            title: "Creating vendors without leaving the page",
            paragraphs: [
              "Vendor creation moved into a side sheet: one short form, inline validation, and a clear error state — with the vendor list staying visible behind it.",
            ],
            images: [
              image(
  "vendor-redesign",
  "add-vendor.png",
                "Add vendor side panel with an inline validation error on the required name field",
                "Add vendor, with inline validation", { width: 1470, height: 1002 }
              ),
              image(
  "vendor-redesign",
  "vendor-grid-empty.png",
                "Vendor list empty state before any vendors exist, with a single add-vendor call to action",
                "Empty state", { width: 1470, height: 1002 }
              ),
            ],
          },
          {
            title: "Bulk import with honest feedback",
            paragraphs: [
              "Importing a client's existing vendor list runs as a visible background task — uploading, success, error, and per-row results each got their own notification design so failures become to-do lists instead of dead ends.",
            ],
            images: [
              image(
  "vendor-redesign",
  "import-vendors.png",
                "Import vendors panel with an uploaded spreadsheet showing progress beside the vendor list",
                "Import in progress", { width: 1470, height: 1003 }
              ),
              image(
  "vendor-redesign",
  "import-results.png",
                "Vendor update results dialog summarizing rows updated and inserted per file part",
                "Per-row results", { width: 1470, height: 1003 }
              ),
            ],
          },
          {
            title: "Payment methods shaped by their real requirements",
            paragraphs: [
              "ACH, domestic wire, and international wire each carry different required information — routing details, correspondent banks, SWIFT codes. Each flow was laid out around its own fields, with an editable payment list once configured.",
            ],
            images: [
              image(
  "vendor-redesign",
  "add-payment-method.png",
                "Add payment method options for ACH and wire transfers",
                "Add a payment method", { width: 1470, height: 1007 }
              ),
              image(
  "vendor-redesign",
  "add-wire-international.png",
                "International wire form mid-entry: SWIFT autocomplete suggesting banks, account fields, and default currency",
                "International wire details", { width: 1022, height: 1626 }
              ),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "One vendor record, everything in its place",
        paragraphs: [
          "The delivered design brings the flows together in a vendor record with clear tabs — overview, transactions, settings — plus the safety rails: contacts you can add over time, bank records that stay editable, and settings that explain themselves.",
        ],
        blocks: [
          {
            title: "The vendor record",
            paragraphs: [
              "Overview shows what a vendor is and how it is being paid. Transactions shows the money trail. Settings holds the controls that change how vendor payments behave — automatically recording deposits, default ledger accounts, and sign-in details.",
            ],
            images: [
              image(
  "vendor-redesign",
  "vendor-details.png",
                "Vendor record with basic info, contact and 1099 details beside the Overview tab showing payment methods and vendor contacts",
                "The vendor record and its Overview tab", { width: 1470, height: 1381 }
              ),
              image(
  "vendor-redesign",
  "settings-deposits.png",
                "Vendor settings for automatically recording deposits",
                "Deposit settings", { width: 1470, height: 1498 }
              ),
            ],
          },
          {
            title: "The people behind the vendor",
            paragraphs: [
              "Every vendor grows a contact list over time — the person who approves invoices, the one who chases payments. Contacts start from an explicit empty state, are added with a short modal form, and stay editable afterward.",
            ],
            images: [
              image(
  "vendor-redesign",
  "add-contact.png",
                "Add vendor contact modal over the vendor record, with name, role, phone, email, and note fields",
                "Add a contact", { width: 1470, height: 1002 }
              ),
              image(
  "vendor-redesign",
  "contact-table.png",
                "Vendor contacts table with a saved contact row beside the add-contact form",
                "A saved contact, editable", { width: 1470, height: 1002 }
              ),
            ],
          },
          {
            title: "Bank details that stay fixable",
            paragraphs: [
              "International wires resolve banks by SWIFT code — typing a few characters matches against known banks, and an unmatched code opens an add-a-bank form instead of a dead end. Every saved bank stays editable from the payment it is attached to, because codes get typed wrong.",
            ],
            images: [
              image(
  "vendor-redesign",
  "domestic-wire.png",
                "Domestic wire form with account, routing, and intermediary bank fields",
                "Domestic wire details", { width: 1022, height: 2130 }
              ),
              image(
  "vendor-redesign",
  "add-bank.png",
                "Add a bank form opened from an unrecognized SWIFT code, with fields for code, name, address, and country",
                "Unmatched code, add a bank", { width: 1022, height: 1620 }
              ),
              image(
  "vendor-redesign",
  "edit-bank.png",
                "Edit bank form prefilled with a saved bank's details",
                "Correcting a saved bank", { width: 1022, height: 1620 }
              ),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "ipayment",
    title: "iAccess",
    cardTitle: "iPayment Inc.",
    category: "Web portal",
    client: "iPayment Inc.",
    summary: "A better way to connect a business with its customers.",
    cardSummary:
      "A shared customer-account experience for sales and customer service teams.",
    role: "User experience designer",
    projectType: "Web portal",
    goal: "Give sales and customer service teams better tools to manage customer accounts and support customers.",
    overview: [
      "iAccess is a web portal that lets store owners monitor transaction data, gather store analytics, and connect with customer service.",
      "The redesign focused first on helping sales agents monitor onboarding, manage accounts, and run reports. Customer service teams also needed faster access to the tools they use to resolve issues with clients.",
    ],
    cover: image(
      "ipayment",
      "cover-ipayment.png",
      "iAccess customer portal interface",
      "iAccess portal", { width: 850, height: 400 }),
    originalUrl: "https://cargocollective.com/mikedmccarthy/iPayment-Inc",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Research and understand the problem",
        paragraphs: [
          "Stakeholder and user interviews established what the project needed to solve and where teams and customers were getting stuck.",
          "A content audit and workflow mapping helped assess the existing information architecture and identify the interactions that needed to be tested.",
        ],
        blocks: [
          {
            title: "What stakeholders needed",
            bullets: [
              "One system for Sales and Customer Service to communicate with customers.",
              "A clear view of the customer pipeline.",
              "A way to guide customers through card-reader setup online and in real time.",
            ],
          },
          {
            title: "What users needed",
            bullets: [
              "A more understandable system with a lower learning curve.",
              "Clearer language throughout the experience.",
              "Visibility into the card-reader approval process.",
            ],
          },
          {
            title: "Map the current experience",
            paragraphs: [
              "The workflow review covered account access, adding and removing users, updating user information, and sharing access across merchant accounts.",
            ],
            images: [
              image(
                "ipayment",
                "Group-582x_1250.png",
                "iPayment content audit artifact",
                "Content audit", { width: 1250, height: 850 }),
              image(
                "ipayment",
                "Group-2652x_1250.png",
                "iPayment account management workflow",
                "Workflow mapping", { width: 1250, height: 1001 }),
            ],
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Define the problem and requirements",
        paragraphs: [
          "Sales and customer service teams needed a shared, easier-to-use system to manage customer accounts, understand the pipeline, and help customers without confusing language or processes.",
        ],
        bullets: [
          "Build a shared system for sales and customer service.",
          "Make the customer pipeline and approval process easier to understand.",
          "Improve navigation and language for customers.",
          "Make repetitive sales reporting simpler.",
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Design a more connected experience",
        paragraphs: [
          "Teams wanted to guide customers through the product. An impersonation mode lets sales and service representatives see what the customer sees while assisting them.",
          "Navigation needed to flex for different user types so teams could move quickly between support and sales tasks.",
        ],
        blocks: [
          {
            title: "Sales team workflows",
            paragraphs: [
              "Sales managers can get a snapshot of their organization, manage users, and run reports from one place.",
            ],
            images: [
              image(
                "ipayment",
                "Web-1366--22x_1250.png",
                "iAccess portal interface",
                "Portal interface", { width: 1250, height: 786 }),
              image(
                "ipayment",
                "Group-2662x_1250.png",
                "iAccess navigation design",
                "Navigation design", { width: 1250, height: 623 }),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "Deliver the final experience",
        paragraphs: [
          "The reporting area lets users run, edit, or create reports. A simpler reporting tool helped the sales team save time on daily tasks and reduce user errors.",
          "The experience continued to evolve after the project. The redesign improved speed of use, while training remained an important part of helping people adapt to the new workflows.",
        ],
        blocks: [
          {
            title: "Sales reporting",
            images: [
              image(
                "ipayment",
                "Group-2692x_1250.png",
                "iAccess sales reporting screen",
                "Sales reporting", { width: 1250, height: 863 }),
              image(
                "ipayment",
                "Group-1192x_1250.png",
                "iAccess report editor",
                "Report editor", { width: 1250, height: 861 }),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "guitar-center-mobile",
    title: "Guitar Center Mobile",
    cardTitle: "Guitar Center Mobile",
    category: "Omni-channel commerce",
    client: "Guitar Center",
    summary: "How to find out what gear your favorite musicians use.",
    cardSummary:
      "A personal, omni-channel shopping experience built around checkout and store inventory.",
    role: "User experience designer",
    projectType: "Omni-channel commerce",
    duration: "Two-year project",
    goal: "Replace an outdated ecommerce system with a personal experience that improves checkout and inventory search.",
    overview: [
      "This two-year omni-channel redesign brought together customer insight, product management, and development teams.",
      "Research explored how shoppers move between online convenience and the inspiration and help they find in a store.",
    ],
    cover: image(
      "mobile",
      "cover-mobile.png",
      "Guitar Center Mobile shopping experience",
      "Guitar Center Mobile", { width: 850, height: 400 }),
    originalUrl:
      "https://cargocollective.com/mikedmccarthy/Guitar-Center-Mobile",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Understand how musicians shop",
        paragraphs: [
          "Guitar Center's ecommerce experience needed to be overhauled. Interviews explored both in-store and online shopping behaviors.",
        ],
        blocks: [
          {
            title: "In-store inspiration, online convenience",
            bullets: [
              "In-store, customers can experience products, talk with staff, and find inspiration.",
              "Online, customers can quickly browse, compare product details, and save items for later.",
            ],
            images: [
              image(
                "mobile",
                "Group-2582x_1250.png",
                "Music shopper persona profiles",
                "Music shopper personas", { width: 1250, height: 1074 }),
            ],
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Set a clear direction",
        paragraphs: [
          "The new experience needed to combine the best parts of in-store discovery with the speed and convenience of online shopping.",
        ],
        bullets: [
          "Personalize the customer's experience.",
          "Improve the checkout process.",
          "Make store inventory easier to search.",
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Shape the mobile checkout",
        paragraphs: [
          "The design work focused on checkout workflows and the many ways a customer might complete an order.",
        ],
        bullets: [
          "Shopping cart and sign-in.",
          "Ship to home or pick up in store.",
          "Split payment and mobile wireframes.",
        ],
        blocks: [
          {
            title: "Explore the checkout flow",
            images: [
              image(
                "mobile",
                "Group-2572x_1250.png",
                "Guitar Center Mobile checkout concept",
                "Mobile checkout concepts", { width: 1250, height: 755 }),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "Test, refine, and deliver",
        paragraphs: [
          "User testing asked shoppers to add an item to their cart, check out as a guest, and choose a store pickup or shipping option.",
          "Testing uncovered points of frustration in the checkout process and informed improvements to the final design.",
        ],
        blocks: [
          {
            title: "Final mobile screens",
            images: [
              image(
                "mobile",
                "Group-2592x_8_1250.png",
                "Guitar Center mobile checkout screens",
                "Checkout screens", { width: 1250, height: 1160 }),
              image(
                "mobile",
                "Group-2562x_1250.png",
                "Guitar Center mobile final design screens",
                "Final design", { width: 1250, height: 2352 }),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "guitar-center-mpos",
    title: "Guitar Center mPOS",
    cardTitle: "Guitar Center mPOS",
    category: "In-store sales",
    client: "Guitar Center",
    summary: "Empowering sales teams to seamlessly work with customers.",
    cardSummary:
      "A mobile point-of-sale experience that brings product lookup and checkout to the sales floor.",
    role: "User experience designer",
    projectType: "In-store sales / mobile point of sale",
    goal: "Give sales teams a mobile way to help customers and complete sales without returning to the counter.",
    overview: [
      "For years, sales associates had to leave a customer on the sales floor and return to the counter to look up product information. Busy counters made that interaction feel disjointed.",
      "Working with sales teams and Guitar Center Insights, the project rethought the core in-store sales workflow.",
    ],
    cover: image(
      "mpos",
      "cover-mpos.png",
      "Guitar Center mPOS tablet experience",
      "Guitar Center mPOS", { width: 850, height: 400 }),
    originalUrl: "https://cargocollective.com/mikedmccarthy/Guitar-Center-mPOS",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Bring research onto the sales floor",
        paragraphs: [
          "The existing terminal emulators held everything needed to make a sale or locate products across stores, but the workflow kept associates tied to the counter.",
          "Interviews, feedback, and observation helped turn assumptions into features grounded in sales associate behavior.",
        ],
        blocks: [
          {
            title: "Understand the current workflow",
            images: [
              image(
                "mpos",
                "Group-2302x_14_1250.png",
                "Guitar Center point-of-sale checkout screen",
                "Point-of-sale checkout", { width: 1250, height: 997 }),
              image(
                "mpos",
                "Group-2602x_1250.png",
                "Guitar Center sales associate persona",
                "Sales associate persona", { width: 1250, height: 600 }),
            ],
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Make complicated tasks feel simple",
        paragraphs: [
          "Sales teams needed a mobile workflow to answer product questions and complete a sale without taking the customer back to a crowded counter.",
        ],
        bullets: [
          "Support everyday sales tasks on a mobile device.",
          "Bring product lookup and checkout together.",
          "Support barcode scanning.",
          "Keep the application clear and straightforward.",
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Move quickly with Lean UX",
        paragraphs: [
          "The team used a Lean UX process to move quickly, learn from feedback, and keep the work focused on the main store workflows.",
          "Task flows, whiteboard sessions, and wireframes helped the team evaluate scenarios and align on design direction.",
        ],
        blocks: [
          {
            title: "From process to prototype",
            images: [
              image(
                "mpos",
                "Group-2292x_1250.png",
                "Guitar Center mPOS design process flow",
                "Design process", { width: 1250, height: 418 }),
              image(
                "mpos",
                "Group-2612x_1250.png",
                "Guitar Center mPOS navigation flow",
                "Navigation flow", { width: 1250, height: 600 }),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "Design for the sales floor",
        paragraphs: [
          "Multiple rounds of user testing and iteration shaped a simpler application for a complicated sales process.",
          "The work included direct collaboration with the CTO, developers, and IT teams to align the product experience with company and customer needs.",
        ],
        blocks: [
          {
            title: "Core selling workflows",
            images: [
              image(
                "mpos",
                "Group-2192x_1250.png",
                "Guitar Center mPOS sign-in workflow",
                "Sign-in workflow", { width: 1250, height: 997 }),
              image(
                "mpos",
                "Group-2172x_1250.png",
                "Guitar Center mPOS shopping cart",
                "Shopping cart", { width: 1250, height: 997 }),
              image(
                "mpos",
                "Group-2202x_1250.png",
                "Guitar Center mPOS payment selection",
                "Payment selection", { width: 1250, height: 997 }),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cydcor-erp",
    title: "Cydcor ERP Contact Manager",
    cardTitle: "Cydcor ERP Contact Manager",
    category: "Back office application",
    client: "Cydcor",
    summary: "A simpler, user-focused application for decentralized sales offices.",
    cardSummary:
      "A flexible contact-management workflow for independent sales offices and support teams.",
    role: "Discovery and design lead",
    projectType: "Back office web application",
    goal: "Create a newer, simpler back-office application for decentralized external sales offices.",
    overview: [
      "Cydcor's independent offices have a complex structure of contractors, employees, and support roles that changes over time.",
      "I led discovery and design with stakeholders, product managers, and developers to evolve workflows and build a flexible Office Manager application.",
    ],
    cover: image(
      "cydcor-erp",
      "cover-cydcor-erp.png",
      "Cydcor Office Manager contact grid",
      "Office Manager", { width: 200, height: 134 }),
    originalUrl:
      "https://cargocollective.com/mikedmccarthy/Cydcor-ERP-Contact-Manager",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Understand a changing organization",
        paragraphs: [
          "Customer and business interviews helped the team understand both office needs and the relationships between independent sales entities.",
          "Support roles changed as offices evolved, so the system needed to make those relationships visible and manageable.",
        ],
        blocks: [
          {
            title: "Map roles and relationships",
            images: [
              image(
                "cydcor-erp",
                "persona-OM_20_1047.png",
                "Office Manager persona research",
                "Persona research", { width: 1047, height: 326 }),
              image(
                "cydcor-erp",
                "agent-flow_786.png",
                "Cydcor agent lifecycle workflow",
                "Agent lifecycle", { width: 786, height: 286 }),
            ],
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Define the workflows and design direction",
        paragraphs: [
          "Workflow mapping with product management focused on terminology differences between support center and field agents, as well as reusable patterns across system levels.",
          "Identifying those shared patterns early helped the team work more efficiently throughout development.",
        ],
        blocks: [
          {
            title: "Align on the process",
            images: [
              image(
                "cydcor-erp",
                "wb-1_1250.png",
                "Cydcor ERP whiteboard design session",
                "Whiteboard design session", { width: 1250, height: 792 }),
              image(
                "cydcor-erp",
                "wb-2_1250.png",
                "Cydcor ERP process mapping wall",
                "Process mapping", { width: 1250, height: 792 }),
            ],
          },
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Prototype and validate the solution",
        paragraphs: [
          "High-level whiteboard sessions let the team work through design concerns together. Wireframes then made key workflows tangible for discussions with end users and stakeholders.",
          "Prototypes turned assumptions into testable hypotheses and helped validate the proposed workflows.",
        ],
        blocks: [
          {
            title: "Office Manager workflows",
            images: [
              image(
                "cydcor-erp",
                "1-OM---Grid-View-_1250.png",
                "Cydcor Office Manager grid view",
                "Grid view", { width: 1250, height: 785 }),
              image(
                "cydcor-erp",
                "2-OM---Transfer-Agent-View-_1250.png",
                "Cydcor Office Manager transfer agent view",
                "Transfer agent", { width: 1250, height: 785 }),
              image(
                "cydcor-erp",
                "5-OM---Pending-Approval-_1250.png",
                "Cydcor Office Manager pending approval view",
                "Pending approval", { width: 1250, height: 785 }),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "Deliver a flexible final product",
        paragraphs: [
          "The final product brought the validated workflows into a production-ready interface. I partnered with a visual designer who refined the designs into final screens.",
        ],
        blocks: [
          {
            title: "Final interface",
            images: [
              image(
                "cydcor-erp",
                "10-OM---Grid---Pending-Approval-Overlay_1250.png",
                "Cydcor Office Manager pending approval dialog",
                "Pending approval dialog", { width: 1250, height: 785 }),
              image(
                "cydcor-erp",
                "13-OM---Grid---All--done-copy_1250.png",
                "Cydcor Office Manager completed confirmation",
                "Completion confirmation", { width: 1250, height: 785 }),
              image(
                "cydcor-erp",
                "1-Finail-set_1000.png",
                "Cydcor ERP final transaction grid",
                "Transaction grid", { width: 1000, height: 600 }),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cydcor-recruiting",
    title: "Cydcor Recruiting Manager",
    cardTitle: "Cydcor Recruiting Manager",
    category: "Recruiting application",
    client: "Cydcor",
    summary: "A new recruiting application designed around recruiters’ workflows.",
    cardSummary:
      "A clearer recruiting tool for posting roles and managing candidate workflows.",
    role: "User experience designer",
    projectType: "Recruiting application",
    goal: "Replace a legacy recruiting system with an experience that better supports recruiters' workflows.",
    overview: [
      "I led the design of Cydcor's new recruiting manager, working with product management to gather user and business requirements.",
      "The team was building a custom application for the first time, making it important to make UX principles and design decisions visible throughout the process.",
    ],
    cover: image(
      "cydcor-recruiting",
      "cover-cydcor-recruiting.png",
      "Cydcor Recruiting Manager job posting dashboard",
      "Recruiting Manager", { width: 200, height: 134 }),
    originalUrl:
      "https://cargocollective.com/mikedmccarthy/Cydcor-Recruiting-Manager",
    phases: [
      {
        id: "discover",
        label: "Discover",
        title: "Learn where recruiting work gets stuck",
        paragraphs: [
          "Discovery with the product owner, user interviews, and direct observation helped the team understand the current recruiting process.",
          "Following the end-to-end job-posting workflow revealed areas that needed the most attention.",
        ],
        bullets: [
          "The system takes too long to load.",
          "Recruiters cannot tell whether a job posting went live.",
          "Application notifications are not reaching users by email.",
        ],
        blocks: [
          {
            title: "Job posting process",
            images: [
              image(
                "cydcor-recruiting",
                "RM-Job-Posting_2_1250.png",
                "Cydcor Recruiting job posting process flow",
                "Job posting process", { width: 1250, height: 391 }),
            ],
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        title: "Make recruiting faster and clearer",
        paragraphs: [
          "The redesign focused on a system that is quick to understand and supports recruiters across multiple platforms.",
        ],
        bullets: [
          "Make the system fast and easy to understand.",
          "Post jobs to multiple recruiting platforms.",
          "Search candidates across recruiting platforms.",
        ],
      },
      {
        id: "develop",
        label: "Develop",
        title: "Explore a more direct posting workflow",
        paragraphs: [
          "Brainstorming sessions helped the team communicate ideas and address high-level problems in the existing system.",
          "I mapped out the ideas and created wireframes for the new job posting experience.",
        ],
        blocks: [
          {
            title: "Wireframes and design exploration",
            images: [
              image(
                "cydcor-recruiting",
                "whiteboard_1250.jpg",
                "Cydcor Recruiting whiteboard wireframes",
                "Whiteboard wireframes", { width: 1250, height: 703 }),
              image(
                "cydcor-recruiting",
                "postings-active_1250.png",
                "Cydcor Recruiting annotated job posting screens",
                "Job posting explorations", { width: 1250, height: 759 }),
            ],
          },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        title: "Give recruiters a clearer working view",
        paragraphs: [
          "Design documentation captured the visual and interaction requirements and was maintained as a living reference for the team.",
        ],
        blocks: [
          {
            title: "Recruiting Manager screens",
            images: [
              image(
                "cydcor-recruiting",
                "1-jp_1250.png",
                "Cydcor Recruiting job posting dashboard",
                "Job posting dashboard", { width: 1250, height: 647 }),
              image(
                "cydcor-recruiting",
                "2-jp_1250.png",
                "Cydcor Recruiting create job posting dialog",
                "Create a job posting", { width: 1250, height: 647 }),
              image(
                "cydcor-recruiting",
                "4-jp_1250.png",
                "Cydcor Recruiting job description dashboard",
                "Job description dashboard", { width: 1250, height: 647 }),
            ],
          },
        ],
      },
    ],
  },
]
