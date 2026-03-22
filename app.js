const appRoot = document.getElementById("app");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCloseButton = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");

const LINKEDIN_URL = "https://www.linkedin.com/in/tsz-yuen-yeung-13588a186/";
const GEOTECH_MEDIA = "Media/Geotechnical 3D & Section Modeler";

const PROJECTS = [
  {
    slug: "geotech-modeler",
    title: "Geotechnical 3D & Section Modeler",
    label: "Automation Suite",
    size: "large",
    description:
      "Automating 3D geological modeling and AutoCAD cross-sections with Python, from raw borehole logs to drafted DXF outputs.",
    stack: ["Python", "PyQt5", "PyVista", "AutoCAD DXF"],
    code: [
      "import pyvista as pv",
      "from ezdxf import new",
      "",
      "def export_section(boreholes):",
      "    # Generate 3D mesh from borehole logs",
      "    cloud = pv.PolyData(boreholes.coords)",
      "    surf = cloud.delaunay_2d()",
      "    surf.save('geology_model.vtk')",
    ].join("\n"),
    article: {
      intro: [
        "Processing ground investigation data and generating geological models is a task geotechnical engineers run into sooner or later. Interpreting complex stratigraphy from boreholes and manually drafting cross-sections in AutoCAD can become slow, repetitive work.",
        "As engineers, we always want to automate the boring and engineer the awesome.",
        "In this context, Python is the best available tool to automate these repetitive drafting tasks. It is widely adopted in engineering because it is approachable, has a large ecosystem, and can bridge multiple software packages across one workflow.",
        "This project uses a custom Python application to connect raw borehole data, automated 3D surface generation through Surfer, interactive 3D visualization in PyVista, and automated AutoCAD drafting with ezdxf.",
      ].join("\n\n"),
      showcaseImage: `${GEOTECH_MEDIA}/Demo.gif`,
      goal: [
        "Although there are commercial 3D geological modeling tools available, there is still a gap in open workflows that take you directly from raw data to a fully drafted DWG or DXF cross-section.",
        "This guide outlines how my custom Python script operates, transforming raw borehole logs into an interactive 3D model and automatically exporting formatted cross-sections.",
      ].join("\n\n"),
      disclaimer: [
        "There are many paid software packages that offer cross-section generation, but I personally prefer to develop a custom standalone graphical user interface using PyQt5.",
        "Absolute control: A custom application lets us define exactly how soil hatches, line weights, and layers are mapped in the final AutoCAD file so it matches company drafting standards.",
        "Flexibility with data: We can merge historic CSV data with AGS formats and handle missing values or messy coordinates on our own terms.",
        "No licensing bottlenecks: Packaging the workflow as a custom Python application means colleagues can use it without competing for extra export licenses.",
        "The ultimate goal of this tool is to show how Python can automatically extract a cross-section from a 3D geological model and draft it into CAD.",
      ].join("\n\n"),
      interface: [
        {
          title: "Main Workflow Toolbar",
          image: `${GEOTECH_MEDIA}/menu bar 1.png`,
          description: [
            "This top menu drives the core automation sequence, taking you from raw GI data to final AutoCAD exports.",
            "1. Upload CSV: Imports borehole data, including Eastings, Northings, and soil layer elevations.",
            "2. Load AGS (Optional): Merges AGS files for SPT N values, detailed descriptions, and precise ground levels.",
            "3. Process in Surfer: Triggers Surfer in the background to interpolate and generate 3D geological surfaces.",
            "4. Export DXF Section: Drafts the active 2D cross-section into a formatted AutoCAD file.",
            "5. Export DXF Plan: Generates a 2D plan view with boreholes and section lines.",
            "6. Export DXF Pack: Saves the plan view and every saved cross-section in one batch.",
            "Surfer 3D Generation Settings",
            "Z-Scale (Visual): Adjusts the vertical exaggeration in the 3D viewer.",
            "Buffer (%): Expands the processing extent beyond the borehole footprint.",
            "Grid Spacing (m): Defines the interpolation resolution used for the surface meshes.",
          ].join("\n"),
        },
        {
          title: "Section Extraction and Drafting Controls",
          image: `${GEOTECH_MEDIA}/menu bar 2.png`,
          description: [
            "This lower menu controls how you slice through the 3D model and how the final CAD export is drafted.",
            "Polyline and Create Section: Manually define a cut line using exact coordinates.",
            "Finish Clicked: Finalizes a custom section line drawn directly on the 2D plan view.",
            "Clear: Resets the current unsaved polyline.",
            "Saved Sections and Delete Saved: Switch between generated sections or remove unwanted cuts.",
            "Section Spacing (m): Controls the data sampling resolution along the section line.",
            "BH Covered Zone (m): Sets the tolerance to capture nearby boreholes for projection.",
            "Borehole Width: Adjusts the drafted borehole column width in AutoCAD.",
            "Grid Interval (mPD): Controls the elevation grid spacing in the DXF output.",
            "Legend Type: Switches between standard borehole symbol styles for the exported plan view.",
          ].join("\n"),
        },
      ],
      steps: [
        {
          title: "Step 1: Parse CSV and AGS Borehole Data",
          content: [
            "The first step is getting the ground investigation data into the application. The parser is built with pandas so engineers can upload a standard CSV with Easting, Northing, borehole IDs, and soil layer depths.",
            "For more detailed jobs, the script also supports AGS, extracting SPT N values, geological descriptions, and ground levels. The script cleans the data, aligns coordinates, and handles missing elevations so the Excel cleanup work disappears.",
          ].join("\n\n"),
          image: `${GEOTECH_MEDIA}/Excel Data.png`,
        },
        {
          title: "Step 2: Process 3D Surfaces Through Surfer Automation",
          content: [
            "Once the data is loaded, the application creates the 3D geological layers.",
            "Instead of rebuilding gridding algorithms from scratch, the script uses win32com to silently launch Golden Software Surfer in the background. It sends the borehole point data to Surfer, applies a gridding workflow, and exports the generated XYZ surface grids.",
            "At the same time, PyVista renders an interactive 3D scene inside the app. Boreholes are shown as colored cylinders, the Surfer grids are reconstructed as Delaunay meshes, and clicking a borehole reveals its detailed logs and coordinates.",
          ].join("\n\n"),
          image: `${GEOTECH_MEDIA}/Demo.gif`,
        },
        {
          title: "Step 3: Define and Extract Cross-Sections",
          content: [
            "With the 3D model generated, the next step is extracting a 2D cross-section.",
            "The application includes a 2D plan view built with Matplotlib. Engineers can click across the map to draw a polyline through the site. Once the section line is finalized, scipy.interpolate slices through the 3D Surfer grids along that exact path.",
            "The workflow calculates the intersection of every soil layer, projects nearby boreholes onto the section line with a user-defined tolerance zone, and builds a live 2D preview of the geological profile.",
          ].join("\n\n"),
          image: `${GEOTECH_MEDIA}/Define and Extract Cross-Sections.gif`,
        },
        {
          title: "Step 4: Export Automated AutoCAD DXF Files",
          content: [
            "This is where the real time saving happens. Once the cross-section preview looks right, the application uses ezdxf to programmatically write a DXF file.",
            "The script does not just draw lines. It generates a formatted elevation grid, draws closed polygons for each soil layer, applies the correct CAD hatches and colors, and drafts borehole columns with depth markers, geological descriptions, offset distances, and SPT N value plots.",
          ].join("\n\n"),
          images: [
            `${GEOTECH_MEDIA}/GI plan with section.png`,
            `${GEOTECH_MEDIA}/Section1dxf.png`,
            `${GEOTECH_MEDIA}/Section2dxf.png`,
            `${GEOTECH_MEDIA}/Section3dxf.png`,
          ],
        },
      ],
    },
    progress: [
      "Initial borehole data parser implementation (Completed)",
      "3D mesh generation using Delaunay triangulation (Completed)",
      "DXF export engine for cross-sections (Completed)",
      "Real-time layer editing and visualization (In Progress)",
      "Integration with GIS mapping services (Planned)",
    ],
    tutorialVideo: `${GEOTECH_MEDIA}/Demo video.mp4`,
    downloadUrl:
      "https://drive.google.com/file/d/1KCik9nHGcb9NpC0ZD1KNbgKjBf8VprPp/view?usp=sharing",
    result:
      "By clicking Export DXF Pack, the script outputs a formatted plan view and all saved cross-sections in seconds - a process that normally takes a CAD drafter hours or even days.",
  },
  {
    slug: "coordinate-transformer",
    title: "Coordinate Transformer",
    label: "Browser Utility",
    size: "small",
    description:
      "A web utility for converting AutoCAD polyline coordinates into formats optimized for PLAXIS and Slope/W. It removes manual entry errors and speeds up geotechnical model setup.",
    stack: ["TypeScript", "React", "AutoCAD", "Geometry"],
    code: [
      "const transformCoords = (polyline) => {",
      "  return polyline.map(([x, y]) => ({",
      "    x: x - offset.x,",
      "    y: y - offset.y,",
      "    slopeW: `${x} ${y}`",
      "  }));",
      "};",
    ].join("\n"),
    tutorial: [
      "Copy the coordinate list from AutoCAD using the LIST command.",
      "Paste the coordinates into the Input area.",
      "Set the X and Y offsets if your project uses a local datum.",
      "Choose the output format: PLAXIS or Slope/W.",
      "Copy the transformed coordinates directly into your analysis software.",
    ],
    progress: [
      "Core coordinate parsing logic (Completed)",
      "PLAXIS format generator (Completed)",
      "Slope/W format generator (Completed)",
      "Batch offset transformation (Completed)",
      "Direct DXF file upload and parsing (Planned)",
    ],
    result:
      "Eliminated manual coordinate transcription and saves roughly 30 minutes of repetitive setup time on complex model geometries.",
  },
  {
    slug: "plaxis-automation",
    title: "PLAXIS Automation Tool",
    label: "Under Review",
    size: "medium",
    locked: true,
    description:
      "A batch post-processing script using the PLAXIS Remote Scripting API for automated structural force extraction, plotting, and report generation.",
    stack: ["Python", "PLAXIS API", "Matplotlib", "Automation"],
    code: [
      "from plxscripting.easy import *",
      "",
      "def extract_forces(phase):",
      "    # Connect to PLAXIS Remote Scripting API",
      "    s_i, g_i = new_server('localhost', 10000)",
      "    forces = g_i.getresults(",
      "        phase,",
      "        g_i.Plate,",
      "        g_i.ResultTypes.Plate.M2D,",
      "    )",
    ].join("\n"),
    tutorial: [
      "Enable Remote Scripting in PLAXIS from Expert > Configure Remote Scripting Server.",
      "Run the script and provide the PLAXIS project path.",
      "Select the phases and structural elements for analysis.",
      "Let the script extract forces and generate PDF reports automatically.",
      "Review the generated force envelopes in the output folder.",
    ],
    progress: [
      "API connection and project loading (Completed)",
      "Structural force extraction for plates and beams (Completed)",
      "Automated Matplotlib plotting engine (Completed)",
      "Batch processing for multiple phases (Completed)",
      "Interactive GUI for phase selection (In Progress)",
    ],
    result:
      "Automated the extraction of hundreds of data points per phase and generates design-ready reports in seconds instead of hours.",
  },
];

const transformerState = {
  input: "",
  mode: "plaxis",
  unit: "millimeter",
  distanceThreshold: 0.1,
  offsetX: 0,
  offsetY: 0,
  output: "",
};

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderTextBlock(text, className = "body-copy") {
  return String(text || "")
    .split(/\n{2,}/)
    .map((paragraph) => `<p class="${className}">${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");

  if (!raw) {
    return { type: "home" };
  }

  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "project" && parts[1]) {
    return { type: "project", slug: decodeURIComponent(parts[1]) };
  }

  return { type: "missing" };
}

function projectStatusClass(item) {
  if (item.includes("(Completed)")) {
    return "progress-item progress-item--complete";
  }

  if (item.includes("(In Progress)")) {
    return "progress-item progress-item--active";
  }

  return "progress-item progress-item--planned";
}

function renderFooter(extraLink) {
  return `
    <footer class="footer">
      <div class="page-shell">
        <div class="footer__panel">
          <p class="footer__copy">
            (c) 2026 Larry Yeung. Static local portfolio build.
          </p>
          <div class="footer__links">
            <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            ${extraLink ?? `<a href="#/">Back to Portfolio</a>`}
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderCodeFrame(code, label = "Snippet") {
  return `
    <div class="code-frame">
      <div class="code-frame__bar">
        <span class="code-frame__dot code-frame__dot--red"></span>
        <span class="code-frame__dot code-frame__dot--amber"></span>
        <span class="code-frame__dot code-frame__dot--green"></span>
        <span class="code-frame__label">${escapeHtml(label)}</span>
      </div>
      <pre><code>${escapeHtml(code)}</code></pre>
    </div>
  `;
}

function renderProjectCard(project, index) {
  const sizeClass =
    project.size === "large"
      ? "project-card--large"
      : project.size === "medium"
        ? "project-card--medium"
        : "";
  const cardBody = `
    <div>
      <div class="project-card__top">
        <div>
          <div class="project-card__badge">${String(index + 1).padStart(2, "0")}</div>
        </div>
        <div class="project-card__arrow">${project.locked ? "..." : "->"}</div>
      </div>
      <div class="project-card__type">${escapeHtml(project.label)}</div>
      <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
      <p class="project-card__body">${escapeHtml(project.description)}</p>
      <div class="stack-list">
        ${project.stack
          .map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`)
          .join("")}
      </div>
    </div>
    <div>
      ${renderCodeFrame(project.code)}
      <div class="project-card__action ${project.locked ? "project-card__action--muted" : ""}">
        ${project.locked ? "Under Review" : "View Tutorial and Details"}
      </div>
    </div>
  `;

  if (project.locked) {
    return `
      <article class="project-card project-card--locked ${sizeClass}">
        ${cardBody}
        <div class="review-stamp">
          <div class="review-stamp__label">Reviewing</div>
        </div>
      </article>
    `;
  }

  return `
    <a class="project-card ${sizeClass}" href="#/project/${encodeURIComponent(project.slug)}">
      ${cardBody}
    </a>
  `;
}

function renderHero() {
  return `
    <section class="hero">
      <div class="page-shell">
        <div class="hero__panel">
          <h1 class="hero__title">
            Hey! I am <span>Larry</span>.<br />
            I make scripts and automation tools for geotechnical engineering and civil design work.
          </h1>
          <div class="hero__actions">
            <a class="button" href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer">
              Follow me on LinkedIn
            </a>
            <button class="button button--ghost" type="button" data-jump="projects">
              Browse Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderHome() {
  document.title = "Larry Yeung | Geotechnical Automation";

  return `
    ${renderHero()}
    <section id="projects" class="projects">
      <div class="page-shell">
        <div class="projects__head">
          <div>
            <p class="section-kicker">Project Archive</p>
            <h2 class="section-title">Geotechnical automation tools, guides, and live utilities</h2>
          </div>
          <p class="section-copy">
            Open any project detail page directly from the local file system. The
            coordinate transformer below still runs live in the browser.
          </p>
        </div>
        <div class="projects-grid">
          ${PROJECTS.map((project, index) => renderProjectCard(project, index)).join("")}
        </div>
      </div>
    </section>
    ${renderFooter("")}
  `;
}

function renderMediaFrame(src, alt, clickable = true) {
  const safeSrc = escapeHtml(src);
  const safeAlt = escapeHtml(alt);
  const classes = `image-frame${clickable ? " image-frame--clickable" : ""}`;

  if (!clickable) {
    return `
      <div class="${classes}">
        <img src="${safeSrc}" alt="${safeAlt}" loading="lazy" />
      </div>
    `;
  }

  return `
    <button class="${classes}" type="button" data-lightbox-src="${safeSrc}" aria-label="Expand ${safeAlt}">
      <img src="${safeSrc}" alt="${safeAlt}" loading="lazy" />
    </button>
  `;
}

function renderArticle(project) {
  const article = project.article;

  if (!article) {
    return `
      <section class="detail-section">
        <div class="detail-section__head">
          <div>
            <div class="detail-section__kicker">How To Use</div>
            <h2 class="detail-section__title">Workflow</h2>
          </div>
        </div>
        <div class="simple-steps">
          ${project.tutorial
            .map(
              (step, index) => `
                <div class="simple-step">
                  <div class="simple-step__index">${index + 1}</div>
                  <p class="body-copy">${escapeHtml(step)}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>
    `;
  }

  return `
    <section class="detail-section">
      <div class="detail-section__head">
        <div>
          <div class="detail-section__kicker">Project Guide</div>
          <h2 class="detail-section__title">How the workflow fits together</h2>
        </div>
      </div>
      ${renderTextBlock(article.intro)}
      <div class="spacer-top">
        ${renderMediaFrame(article.showcaseImage, `${project.title} showcase`)}
      </div>
    </section>

    ${
      project.tutorialVideo
        ? `
          <section class="detail-section">
            <div class="detail-section__head">
              <div>
                <div class="detail-section__kicker">Walkthrough</div>
                <h2 class="detail-section__title">Tutorial Video</h2>
              </div>
            </div>
            <div class="image-frame">
              <video controls preload="metadata">
                <source src="${escapeHtml(project.tutorialVideo)}" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </section>
        `
        : ""
    }

    <section class="detail-section">
      <div class="callout">
        <h3 class="callout__title">The Goal</h3>
        ${renderTextBlock(article.goal)}
      </div>
    </section>

    <section class="detail-section">
      <div class="detail-section__head">
        <div>
          <div class="detail-section__kicker">Execution</div>
          <h2 class="detail-section__title">Main steps</h2>
        </div>
      </div>
      <div class="step-list">
        ${article.steps
          .map((step, index) => {
            const singleImage = step.image
              ? `<div class="spacer-top">${renderMediaFrame(step.image, step.title)}</div>`
              : "";
            const multiImage = Array.isArray(step.images)
              ? `
                  <div class="image-grid spacer-top">
                    ${step.images
                      .map((image, imageIndex) =>
                        renderMediaFrame(image, `${step.title} ${imageIndex + 1}`),
                      )
                      .join("")}
                  </div>
                `
              : "";

            return `
              <article class="step-item">
                <div class="step-item__index">${index + 1}</div>
                <h3 class="step-item__title">${escapeHtml(step.title)}</h3>
                ${renderTextBlock(step.content)}
                ${singleImage}
                ${multiImage}
              </article>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <div class="detail-section__head">
        <div>
          <div class="detail-section__kicker">Interface Notes</div>
          <h2 class="detail-section__title">Controls and drafting options</h2>
        </div>
      </div>
      <div class="interface-list">
        ${article.interface
          .map(
            (item) => `
              <article class="interface-card">
                <h4>${escapeHtml(item.title)}</h4>
                ${renderMediaFrame(item.image, item.title)}
                <div class="spacer-top">
                  ${renderTextBlock(item.description)}
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <div class="disclaimer">
        ${renderTextBlock(article.disclaimer)}
      </div>
    </section>
  `;
}

function renderProgress(project) {
  return `
    <section class="detail-section">
      <div class="detail-section__head">
        <div>
          <div class="detail-section__kicker">Delivery Status</div>
          <h2 class="detail-section__title">Development progress</h2>
        </div>
      </div>
      <div class="progress-panel">
        ${project.progress
          .map(
            (item) => `
              <div class="${projectStatusClass(item)}">
                <div class="progress-item__dot"></div>
                <span>${escapeHtml(item)}</span>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <div class="detail-section__head">
        <div>
          <div class="detail-section__kicker">Outcome</div>
          <h2 class="detail-section__title">Project result</h2>
        </div>
      </div>
      <div class="result-panel">
        <p>${escapeHtml(project.result)}</p>
      </div>
    </section>
  `;
}

function renderToolSection() {
  return `
    <section class="detail-section detail-section--plain">
      <div class="detail-section">
        <div class="detail-section__head">
          <div>
            <div class="detail-section__kicker">Live Utility</div>
            <h2 class="detail-section__title">Coordinate Transformer</h2>
          </div>
        </div>
        <p class="body-copy">
          Paste AutoCAD LIST output below to convert it into PLAXIS or Slope/W
          coordinates. This utility is implemented in plain JavaScript for the
          static local build.
        </p>
      </div>

      <div class="tool-shell" data-transformer>
        <div class="tool-shell__head">
          <div>
            <h3 class="tool-shell__title">Live Coordinate Transformer</h3>
            <p class="tool-shell__meta">AutoCAD LIST to PLAXIS or Slope/W</p>
          </div>
          <div class="tool-shell__status">System Ready</div>
        </div>

        <div class="tool-grid">
          <div class="tool-panel tool-panel--bordered">
            <div class="tool-row">
              <label class="tool-label" for="tool-input">Input Data</label>
              <div class="tool-actions-inline">
                <button type="button" class="tool-action-link" data-tool-action="sample">Load Sample</button>
                <button type="button" class="tool-action-link" data-tool-action="clear">Clear</button>
              </div>
            </div>
            <textarea
              id="tool-input"
              class="tool-textarea"
              placeholder="Paste AutoCAD LIST output here..."
            ></textarea>

            <div class="tool-grid-fields">
              <div>
                <label class="tool-label">Output Format</label>
                <div class="tool-segmented">
                  <button type="button" data-mode="plaxis">PLAXIS</button>
                  <button type="button" data-mode="slopew">Slope/W</button>
                </div>
              </div>
              <div>
                <label class="tool-label">Input Unit</label>
                <div class="tool-segmented">
                  <button type="button" data-unit="millimeter">MM</button>
                  <button type="button" data-unit="meter">Meter</button>
                </div>
              </div>
            </div>

            <div class="tool-grid-fields">
              <div>
                <label class="tool-label" for="tool-offset-x">Offset X</label>
                <input id="tool-offset-x" class="tool-input" type="number" step="0.001" />
              </div>
              <div>
                <label class="tool-label" for="tool-offset-y">Offset Y</label>
                <input id="tool-offset-y" class="tool-input" type="number" step="0.001" />
              </div>
            </div>

            <div class="tool-range-wrap">
              <div class="tool-range-row">
                <label class="tool-label" for="tool-threshold">Minimum Distance Filter</label>
                <span id="tool-threshold-value" class="tool-value-badge">0.10m</span>
              </div>
              <input
                id="tool-threshold"
                class="tool-range"
                type="range"
                min="0.01"
                max="2"
                step="0.01"
              />
              <p class="tool-hint">
                Skips vertices that are closer together than the chosen threshold.
                Useful when preparing cleaner analysis geometry.
              </p>
            </div>
          </div>

          <div class="tool-panel">
            <label class="tool-label">Geometry Preview</label>
            <div class="canvas-wrap">
              <canvas id="tool-canvas" width="900" height="500"></canvas>
              <div id="tool-canvas-empty" class="canvas-empty">Waiting for data</div>
            </div>

            <div class="spacer-top">
              <div class="tool-row">
                <label class="tool-label">Formatted Output</label>
                <button id="tool-copy" class="copy-button" type="button" disabled>Copy Output</button>
              </div>
              <pre id="tool-output" class="tool-output">// Transformed coordinates will appear here...</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProjectPage(project) {
  document.title = `${project.title} | Larry Yeung`;

  return `
    <header class="detail-header">
      <div class="detail-header__inner">
        <a class="back-link" href="#/"><- Back to Portfolio</a>
        <div class="detail-header__meta">
          <span>Project Detail</span>
          <span>|</span>
          <strong>${escapeHtml(project.title)}</strong>
        </div>
      </div>
    </header>

    <section class="detail-hero">
      <div class="page-shell">
        <div class="detail-hero__panel">
          <div class="stack-list">
            ${project.stack.map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`).join("")}
          </div>
          <div class="eyebrow">${escapeHtml(project.label)}</div>
          <h1 class="detail-hero__title">${escapeHtml(project.title)}</h1>
          <p class="detail-hero__copy">${escapeHtml(project.description)}</p>
          <div class="spacer-top">
            ${renderCodeFrame(project.code, "Source Snapshot")}
          </div>
        </div>
      </div>
    </section>

    <main class="detail-body">
      <div class="page-shell--narrow">
        ${renderArticle(project)}
        ${project.slug === "coordinate-transformer" ? renderToolSection() : ""}
        ${renderProgress(project)}
      </div>
    </main>

    ${project.downloadUrl ? `<div class="floating-download"><a href="${escapeHtml(project.downloadUrl)}" target="_blank" rel="noopener noreferrer">Download Application</a></div>` : ""}
    ${renderFooter(`<a href="#/">Back to Portfolio</a>`)}
  `;
}

function renderNotFound() {
  document.title = "Project Not Found | Larry Yeung";

  return `
    <section class="empty-state">
      <div class="page-shell--narrow">
        <div class="empty-state__panel">
          <h1 class="empty-state__title">Project not found</h1>
          <p class="empty-state__copy">
            That local route does not match any project in the portfolio.
          </p>
          <a class="button" href="#/">Back to Portfolio</a>
        </div>
      </div>
    </section>
  `;
}

function openLightbox(src) {
  if (!lightbox || !lightboxImage) {
    return;
  }

  lightboxImage.src = src;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) {
    return;
  }

  lightboxImage.removeAttribute("src");
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function bindLightboxTriggers() {
  document.querySelectorAll("[data-lightbox-src]").forEach((element) => {
    element.addEventListener("click", () => {
      openLightbox(element.getAttribute("data-lightbox-src"));
    });
  });
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "readonly");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function formatThreshold(value) {
  return `${Number(value).toFixed(2)}m`;
}

function transformCoordinates() {
  const input = transformerState.input;
  if (!input.trim()) {
    transformerState.output = "";
    return { polylines: [], valid: false };
  }

  const rawSegments = input.includes("LWPOLYLINE")
    ? input.split("LWPOLYLINE").slice(1)
    : [input];

  const allCoordinates = [];
  const chunks = [];
  const pattern = /X\s*=\s*([\d.-]+)[,\s]*Y\s*=\s*([\d.-]+)[,\s]*Z\s*=\s*([\d.-]+)/gi;

  rawSegments.forEach((segment) => {
    const rawPoints = [];
    let matches;

    while ((matches = pattern.exec(segment)) !== null) {
      let x = Number.parseFloat(matches[1]);
      let y = Number.parseFloat(matches[2]);

      x += transformerState.offsetX;
      y += transformerState.offsetY;

      if (transformerState.unit === "millimeter") {
        x /= 1000;
        y /= 1000;
      }

      rawPoints.push({
        x: Number(x.toFixed(3)),
        y: Number(y.toFixed(3)),
      });
    }

    const reduced = [];
    if (rawPoints.length > 0) {
      reduced.push(rawPoints[0]);
      for (let index = 1; index < rawPoints.length; index += 1) {
        const previous = reduced[reduced.length - 1];
        const current = rawPoints[index];
        const dx = current.x - previous.x;
        const dy = current.y - previous.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance >= transformerState.distanceThreshold) {
          reduced.push(current);
        }
      }
    }

    if (reduced.length > 0) {
      allCoordinates.push(reduced);

      if (transformerState.mode === "plaxis") {
        const lines = reduced.map((point) => `_point (${point.x} ${point.y})`);
        lines.push(`_line ${reduced.map((point) => `(${point.x} ${point.y})`).join(" ")}`);
        chunks.push(lines.join("\n"));
      } else {
        chunks.push(reduced.map((point) => `${point.x} ${point.y}`).join("\n"));
      }
    }
  });

  transformerState.output = chunks.join("\n\n").trim();
  return { polylines: allCoordinates, valid: allCoordinates.length > 0 };
}

function drawPolylines(canvas, emptyState, polylines, hasInput) {
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);

  if (!polylines.length) {
    emptyState.textContent = hasInput ? "No valid coordinates detected" : "Waiting for data";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  polylines.flat().forEach((point) => {
    minX = Math.min(minX, point.x);
    maxX = Math.max(maxX, point.x);
    minY = Math.min(minY, point.y);
    maxY = Math.max(maxY, point.y);
  });

  const padding = 42;
  const width = canvas.width - padding * 2;
  const height = canvas.height - padding * 2;
  const deltaX = maxX - minX || 1;
  const deltaY = maxY - minY || 1;
  const scale = Math.min(width / deltaX, height / deltaY);

  context.strokeStyle = "#3fa2ff";
  context.lineWidth = 3;
  context.lineJoin = "round";
  context.lineCap = "round";

  polylines.forEach((polyline) => {
    context.beginPath();
    polyline.forEach((point, index) => {
      const x = padding + (point.x - minX) * scale;
      const y = canvas.height - (padding + (point.y - minY) * scale);

      if (index === 0) {
        context.moveTo(x, y);
      } else {
        context.lineTo(x, y);
      }
    });
    context.stroke();
  });
}

function initTransformer() {
  const tool = document.querySelector("[data-transformer]");
  if (!tool) {
    return;
  }

  const input = tool.querySelector("#tool-input");
  const output = tool.querySelector("#tool-output");
  const copyButton = tool.querySelector("#tool-copy");
  const canvas = tool.querySelector("#tool-canvas");
  const canvasEmpty = tool.querySelector("#tool-canvas-empty");
  const offsetX = tool.querySelector("#tool-offset-x");
  const offsetY = tool.querySelector("#tool-offset-y");
  const threshold = tool.querySelector("#tool-threshold");
  const thresholdValue = tool.querySelector("#tool-threshold-value");
  const modeButtons = tool.querySelectorAll("[data-mode]");
  const unitButtons = tool.querySelectorAll("[data-unit]");
  const actionButtons = tool.querySelectorAll("[data-tool-action]");

  function syncInputs() {
    input.value = transformerState.input;
    offsetX.value = transformerState.offsetX;
    offsetY.value = transformerState.offsetY;
    threshold.value = transformerState.distanceThreshold;
    thresholdValue.textContent = formatThreshold(transformerState.distanceThreshold);
    output.textContent = transformerState.output || "// Transformed coordinates will appear here...";
    copyButton.disabled = !transformerState.output;

    modeButtons.forEach((button) => {
      button.classList.toggle("is-active", button.getAttribute("data-mode") === transformerState.mode);
    });

    unitButtons.forEach((button) => {
      button.classList.toggle("is-active", button.getAttribute("data-unit") === transformerState.unit);
    });
  }

  function updateTool() {
    const result = transformCoordinates();
    output.textContent = transformerState.output || "// Transformed coordinates will appear here...";
    copyButton.disabled = !transformerState.output;
    thresholdValue.textContent = formatThreshold(transformerState.distanceThreshold);
    drawPolylines(canvas, canvasEmpty, result.polylines, Boolean(transformerState.input.trim()));
  }

  input.addEventListener("input", () => {
    transformerState.input = input.value;
    updateTool();
  });

  offsetX.addEventListener("input", () => {
    transformerState.offsetX = Number.parseFloat(offsetX.value) || 0;
    updateTool();
  });

  offsetY.addEventListener("input", () => {
    transformerState.offsetY = Number.parseFloat(offsetY.value) || 0;
    updateTool();
  });

  threshold.addEventListener("input", () => {
    transformerState.distanceThreshold = Number.parseFloat(threshold.value) || 0.1;
    updateTool();
  });

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      transformerState.mode = button.getAttribute("data-mode");
      syncInputs();
      updateTool();
    });
  });

  unitButtons.forEach((button) => {
    button.addEventListener("click", () => {
      transformerState.unit = button.getAttribute("data-unit");
      syncInputs();
      updateTool();
    });
  });

  actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-tool-action");

      if (action === "clear") {
        transformerState.input = "";
      }

      if (action === "sample") {
        transformerState.input = [
          'LWPOLYLINE  Layer: "0"',
          "                            Space: Model space",
          "                   Handle = 2a1",
          "              Closed",
          "    Constant width 0.000",
          "              area   100.000",
          "            length   40.000",
          "          at point, X= 10.000  Y= 10.000  Z= 0.000",
          "          at point, X= 20.000  Y= 10.000  Z= 0.000",
          "          at point, X= 20.000  Y= 20.000  Z= 0.000",
          "          at point, X= 10.000  Y= 20.000  Z= 0.000",
        ].join("\n");
      }

      syncInputs();
      updateTool();
    });
  });

  copyButton.addEventListener("click", async () => {
    if (!transformerState.output) {
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(transformerState.output);
      } else {
        fallbackCopy(transformerState.output);
      }

      copyButton.textContent = "Copied";
      window.setTimeout(() => {
        copyButton.textContent = "Copy Output";
      }, 1400);
    } catch (error) {
      fallbackCopy(transformerState.output);
      copyButton.textContent = "Copied";
      window.setTimeout(() => {
        copyButton.textContent = "Copy Output";
      }, 1400);
    }
  });

  syncInputs();
  updateTool();
}

function render() {
  try {
    closeLightbox();

    const route = routeFromHash();

    if (route.type === "home") {
      appRoot.innerHTML = renderHome();
    } else if (route.type === "project") {
      const project = PROJECTS.find((entry) => entry.slug === route.slug);
      appRoot.innerHTML = project ? renderProjectPage(project) : renderNotFound();
    } else {
      appRoot.innerHTML = renderNotFound();
    }

    bindLightboxTriggers();
    initTransformer();

    const jumpButton = document.querySelector("[data-jump='projects']");
    const projectsSection = document.getElementById("projects");
    if (jumpButton && projectsSection) {
      jumpButton.addEventListener("click", () => {
        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    window.scrollTo(0, 0);
  } catch (error) {
    document.title = "Portfolio Error | Larry Yeung";
    if (appRoot) {
      appRoot.innerHTML = `
        <section class="empty-state">
          <div class="page-shell--narrow">
            <div class="empty-state__panel">
              <h1 class="empty-state__title">The page hit a startup error</h1>
              <p class="empty-state__copy">
                Refresh the file once. If it is still blank, this browser may be blocking a feature used by the static build.
              </p>
              <pre class="tool-output">${escapeHtml(error && error.message ? error.message : String(error))}</pre>
            </div>
          </div>
        </section>
      `;
    }
  }
}

if (lightboxCloseButton) {
  lightboxCloseButton.addEventListener("click", closeLightbox);
}

if (lightboxBackdrop) {
  lightboxBackdrop.addEventListener("click", closeLightbox);
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});
window.addEventListener("hashchange", render);

render();
