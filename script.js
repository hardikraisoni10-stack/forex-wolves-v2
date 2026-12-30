// Adds the fictional Sponsor Spotlight to every page that loads this file
const mainContent = document.querySelector("main");

const layout = document.createElement("div");
layout.className = "layout";
mainContent.before(layout);
layout.append(mainContent);

const panel = document.createElement("aside");
panel.className = "spotlight";
panel.setAttribute("aria-label", "Sponsor Spotlight");
panel.innerHTML = `
  <div>
    <h2>Sponsor Spotlight</h2>
    <p><strong>Sample Desk Gear</strong></p>
    <p class="sample">Sample sponsor — not a real partnership.</p>
  </div>
  <div>
    <p>Fictional perk: 10% off desk accessories. This is not a real offer.</p>
    <p>Sponsor discounts do not affect challenge fees, targets, drawdown limits, or evaluation results.</p>
  </div>
`;
layout.append(panel);