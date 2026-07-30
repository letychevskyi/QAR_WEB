const serviceTypes = [
  {
    id: "engine",
    name: "Engine repair",
    details: "Diagnostics, timing chain or belt work, gasket replacement, leaks, noise and power-loss checks.",
  },
  {
    id: "paint",
    name: "Bodywork and paint",
    details: "Panel repair, paint matching, bumper scuffs, full respray preparation and polishing.",
  },
  {
    id: "tyres",
    name: "Tyres and fitting",
    details: "Tyre fitting, balancing, puncture repair, seasonal swaps and wheel condition checks.",
  },
  {
    id: "alignment",
    name: "Wheel alignment",
    details: "Four-wheel laser alignment, steering geometry checks and suspension pre-inspection.",
  },
  {
    id: "electric",
    name: "Electrical system",
    details: "Fault-code diagnostics, battery, alternator, starter motor, wiring and lighting checks.",
  },
];

const services = [
  makeService(1, "Camden Motor Works", "CM", "#0f766e", "#2563eb", "42 Royal College Street, Camden, London NW1 0TA", 1.8, 4.8, {
    engine: [760, "2-4 working days"],
    tyres: [96, "45 minutes"],
    electric: [145, "same day"],
  }),
  makeService(2, "Bristol Paint & Panel", "BP", "#b45309", "#dc2626", "18 York Road, Bedminster, Bristol BS3 4AD", 4.9, 4.6, {
    paint: [620, "3-5 working days"],
    alignment: [88, "90 minutes"],
  }),
  makeService(3, "Manchester Auto Pulse", "AP", "#1d4ed8", "#7c3aed", "7 Great Ancoats Street, Manchester M4 5AD", 2.2, 4.9, {
    electric: [132, "4-8 hours"],
    engine: [820, "3-5 working days"],
    tyres: [84, "40 minutes"],
  }),
  makeService(4, "TyrePoint Leeds", "TP", "#15803d", "#0f766e", "55 Kirkstall Road, Leeds LS3 1LH", 3.4, 4.4, {
    tyres: [72, "35 minutes"],
    alignment: [74, "1 hour"],
  }),
  makeService(5, "Glasgow Engine Room", "GE", "#334155", "#0f766e", "21 Argyle Street, Glasgow G2 8BU", 6.7, 4.7, {
    engine: [690, "2-3 working days"],
    electric: [168, "same day"],
  }),
  makeService(6, "Cardiff Colour Bay", "CB", "#be123c", "#f97316", "9 Penarth Road, Cardiff CF10 5DL", 4.2, 4.3, {
    paint: [540, "2-4 working days"],
    tyres: [92, "1 hour"],
  }),
  makeService(7, "Oxford Drive Geometry", "DG", "#0369a1", "#14b8a6", "12 Cowley Road, Oxford OX4 1HZ", 2.9, 4.8, {
    alignment: [68, "1 hour"],
    tyres: [82, "50 minutes"],
    electric: [155, "same day"],
  }),
  makeService(8, "Brighton Volt Road", "VR", "#4f46e5", "#0ea5e9", "64 Lewes Road, Brighton BN2 3HW", 7.8, 4.5, {
    electric: [118, "3-6 hours"],
    engine: [880, "4-6 working days"],
  }),
  makeService(9, "Birmingham Express Tyres", "ET", "#047857", "#84cc16", "30 Digbeth High Street, Birmingham B5 6DY", 1.4, 4.2, {
    tyres: [65, "30 minutes"],
    alignment: [82, "90 minutes"],
  }),
  makeService(10, "Yorkshire Prime Engines", "PE", "#7c2d12", "#b45309", "11 Walmgate, York YO1 9TX", 7.1, 4.9, {
    engine: [640, "2-4 working days"],
    electric: [158, "same day"],
  }),
  makeService(11, "City Paint Studio London", "CS", "#9f1239", "#db2777", "88 Old Street, London EC1V 9HU", 3.2, 4.6, {
    paint: [510, "2-3 working days"],
    engine: [940, "5-7 working days"],
  }),
  makeService(12, "Edinburgh RoadFit", "RF", "#0f172a", "#475569", "5 Leith Walk, Edinburgh EH6 8LN", 9.5, 4.1, {
    alignment: [62, "1 hour"],
    tyres: [78, "45 minutes"],
  }),
  makeService(13, "Liverpool Battery & Wire", "BW", "#155e75", "#22c55e", "24 Baltic Triangle, Liverpool L1 0AH", 5.1, 4.7, {
    electric: [105, "2-5 hours"],
    tyres: [88, "1 hour"],
  }),
  makeService(14, "Garage Atlas Nottingham", "GA", "#4338ca", "#ea580c", "16 Mansfield Road, Nottingham NG1 3GX", 4.7, 4.4, {
    engine: [735, "3-5 working days"],
    paint: [590, "3-4 working days"],
    alignment: [79, "2 hours"],
  }),
  makeService(15, "QuickFix Motors Sheffield", "QF", "#0e7490", "#65a30d", "3 Ecclesall Road, Sheffield S11 8HY", 2.3, 4.0, {
    tyres: [69, "35 minutes"],
    electric: [128, "same day"],
    paint: [680, "4-6 working days"],
  }),
];

const state = {
  route: "login",
  loggedIn: false,
  selectedType: "engine",
  sortBy: "price",
  filters: {
    maxDistance: 10,
    maxPrice: 1000,
    minReputation: 4.0,
  },
  selectedServiceId: null,
  driver: {
    name: "Oliver Bennett",
    email: "oliver.bennett@example.co.uk",
    password: "demo",
    address: "14 Baker Street, London W1U 3BW",
    postcode: "W1U 3BW",
    carModel: "Ford Focus 1.5 EcoBoost",
    vehicleReg: "AB19 CDE",
    v5cNumber: "V5C-49382716",
    licenceNumber: "BENNE806125OB9TS",
  },
};

const app = document.querySelector("#app");

function makeService(id, name, initials, c1, c2, address, distance, reputation, repairs) {
  return {
    id,
    name,
    initials,
    colors: [c1, c2],
    address,
    distance,
    reputation,
    repairs,
    description:
      "Offline mock garage profile with an invented logo, UK address, average prices, estimated lead times and service capabilities.",
  };
}

function getTypeName(typeId) {
  return serviceTypes.find((type) => type.id === typeId)?.name ?? "";
}

function formatPrice(value) {
  return `GBP ${value.toLocaleString("en-GB")}`;
}

function getGarageWebsite(service) {
  const slug = service.name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `https://www.${slug}.co.uk`;
}

function getRepairConditions(service) {
  const bookingWindow = service.distance <= 3 ? "next available slot within 24 hours" : "booking confirmation within 1 working day";
  const reputationWarranty = service.reputation >= 4.7 ? "12-month parts and labour warranty" : "6-month parts and labour warranty";

  return [
    "Free initial phone triage before workshop booking",
    bookingWindow,
    "Written approval required before any extra work",
    reputationWarranty,
    "Final invoice can differ from this mock estimate after inspection",
  ];
}

function getEstimate(service, typeId) {
  const [basePrice, term] = service.repairs[typeId] ?? Object.values(service.repairs)[0];
  const diagnostic = Math.round(basePrice * 0.16);
  const parts = Math.round(basePrice * 0.34);
  const labour = Math.round(basePrice * 0.42);
  const consumables = basePrice - diagnostic - parts - labour;
  const vat = Math.round(basePrice * 0.2);

  return {
    term,
    subtotal: basePrice,
    vat,
    total: basePrice + vat,
    rows: [
      ["Inspection and diagnostics", diagnostic],
      ["Parts or repair materials", parts],
      ["Labour", labour],
      ["Consumables and disposal", consumables],
    ],
  };
}

function getResults() {
  const filtered = services.filter((service) => {
    const repair = service.repairs[state.selectedType];
    if (!repair) return false;

    const [price] = repair;
    return (
      service.distance <= state.filters.maxDistance &&
      price <= state.filters.maxPrice &&
      service.reputation >= state.filters.minReputation
    );
  });

  return [...filtered].sort((a, b) => {
    if (state.sortBy === "distance") return a.distance - b.distance;
    if (state.sortBy === "reputation") return b.reputation - a.reputation;
    return a.repairs[state.selectedType][0] - b.repairs[state.selectedType][0];
  });
}

function getAvailablePriceRange() {
  const prices = services
    .filter((service) => service.repairs[state.selectedType])
    .map((service) => service.repairs[state.selectedType][0]);

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

function logoStyle(service) {
  return `--c1:${service.colors[0]};--c2:${service.colors[1]}`;
}

function layout(content) {
  const menuItems = [
    ["search", "Search"],
    ["register", "Registration"],
    ["garage-register", "For garages"],
    ["account", "My account"],
  ];

  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-logo">AF</div>
          <div>
            <strong>AutoCare Finder UK</strong>
            <span>Offline mock web app</span>
          </div>
        </div>
        <nav class="menu">
          ${menuItems
            .map(
              ([route, label]) =>
                `<button class="${state.route === route ? "active" : ""}" data-route="${route}">${label}</button>`,
            )
            .join("")}
          <button data-route="${state.loggedIn ? "logout" : "login"}">${state.loggedIn ? "Sign out" : "Sign in"}</button>
        </nav>
        <div class="account-box">
          <strong>${state.loggedIn ? state.driver.name : "Guest driver"}</strong>
          ${state.loggedIn ? `${state.driver.carModel} - ${state.driver.vehicleReg}` : "Sign in to request garage service"}
        </div>
      </aside>
      <main class="main">${content}</main>
    </div>
  `;

  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      const route = button.dataset.route;
      if (route === "logout") {
        state.loggedIn = false;
        state.route = "login";
      } else if (route === "search" && !state.loggedIn) {
        state.route = "login";
      } else {
        state.route = route;
      }
      render();
    });
  });
}

function renderLogin() {
  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">Driver sign in</p>
        <h1>Find a UK garage for a specific repair</h1>
        <p class="lead">This is an offline mock. Sign in with any name or email and a password. After sign-in, the app opens the garage search page.</p>
      </div>
    </section>
    <section class="grid two">
      <form class="panel form" id="login-form">
        <h2>Sign in</h2>
        <label class="field">Name or email <input name="identity" value="${state.driver.email}" required></label>
        <label class="field">Password <input name="password" type="password" value="${state.driver.password}" required></label>
        <button class="btn primary" type="submit">Sign in</button>
      </form>
      <div class="panel">
        <h2>Mock scope</h2>
        <p class="muted">The prototype simulates UK driver registration, vehicle passport details, garage search, sorting, garage profiles and a database of 15 invented UK garages.</p>
        <div class="notice">The future database is currently represented by the <strong>services</strong> array in app.js.</div>
      </div>
    </section>
  `);

  document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.driver.email = form.get("identity").toString();
    state.loggedIn = true;
    state.route = "search";
    render();
  });
}

function renderRegistration() {
  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">Registration</p>
        <h1>Driver and vehicle passport</h1>
        <p class="lead">The form collects the UK driver and vehicle details needed before requesting a garage service: contact data, address, postcode, V5C number, driving licence number and documents.</p>
      </div>
    </section>
    <form class="panel form" id="driver-form">
      <div class="grid two">
        <label class="field">Driver name <input name="name" value="${state.driver.name}" required></label>
        <label class="field">Email <input name="email" type="email" value="${state.driver.email}" required></label>
        <label class="field">Password <input name="password" type="password" value="${state.driver.password}" required></label>
        <label class="field">Address <input name="address" value="${state.driver.address}" required></label>
        <label class="field">Postcode <input name="postcode" value="${state.driver.postcode}" required></label>
        <label class="field">Vehicle <input name="carModel" value="${state.driver.carModel}" required></label>
        <label class="field">Vehicle registration <input name="vehicleReg" value="${state.driver.vehicleReg}" required></label>
        <label class="field">V5C logbook number <input name="v5cNumber" value="${state.driver.v5cNumber}" required></label>
        <label class="field">UK driving licence number <input name="licenceNumber" value="${state.driver.licenceNumber}" required></label>
        <label class="field">Documents <input type="file" multiple></label>
      </div>
      <div class="actions">
        <button class="btn primary" type="submit">Save and search garages</button>
        <button class="btn" type="button" data-route="login">Back to sign in</button>
      </div>
    </form>
  `);

  document.querySelector("#driver-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    Object.keys(state.driver).forEach((key) => {
      if (form.has(key)) state.driver[key] = form.get(key).toString();
    });
    state.loggedIn = true;
    state.route = "search";
    render();
  });
}

function renderGarageRegister() {
  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">Garage registration</p>
        <h1>Garage profile and average prices</h1>
        <p class="lead">This partner form represents the future flow for UK garages: service categories, average invoice value, address, logo and workshop photos.</p>
      </div>
    </section>
    <form class="panel form">
      <div class="grid two">
        <label class="field">Garage name <input value="Example MOT & Repairs"></label>
        <label class="field">Address <input value="22 High Street, Reading RG1 2EA"></label>
        <label class="field">Logo <input type="file"></label>
        <label class="field">Workshop photos <input type="file" multiple></label>
      </div>
      <div class="grid three">
        ${serviceTypes
          .map(
            (type, index) => `
              <label class="field">${type.name}, average price
                <input value="${formatPrice([720, 560, 78, 70, 130][index])}">
              </label>
            `,
          )
          .join("")}
      </div>
      <button class="btn primary" type="button">Save mock garage profile</button>
    </form>
  `);
}

function renderSearch() {
  const selected = serviceTypes.find((type) => type.id === state.selectedType);
  const priceRange = getAvailablePriceRange();
  const results = getResults();
  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">Garage search</p>
        <h1>Choose a service type</h1>
        <p class="lead">Choose a repair category, confirm the driver's UK address, then compare matching garages by price, distance or reputation.</p>
      </div>
      <button class="btn" data-route="account">My account</button>
    </section>
    <section class="grid three">
      <div class="metric card"><span>Garages in mock database</span><strong>${services.length}</strong></div>
      <div class="metric card"><span>Repair categories</span><strong>${serviceTypes.length}</strong></div>
      <div class="metric card"><span>Search postcode</span><strong>${state.driver.postcode}</strong></div>
    </section>
    <section class="panel" style="margin-top:16px">
      <h2>Service types</h2>
      <div class="grid three">
        ${serviceTypes
          .map(
            (type) => `
              <button class="service-type card ${type.id === state.selectedType ? "active" : ""}" data-type="${type.id}">
                <strong>${type.name}</strong>
                <span>${type.details}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
    <section class="panel" style="margin-top:16px">
      <h2>${selected.name}</h2>
      <p class="muted">${selected.details}</p>
      <div class="grid two">
        <label class="field">Your address <input id="address-input" value="${state.driver.address}"></label>
        <label class="field">Sort results
          <select id="sort-select">
            <option value="price" ${state.sortBy === "price" ? "selected" : ""}>Lowest price first</option>
            <option value="distance" ${state.sortBy === "distance" ? "selected" : ""}>Nearest first</option>
            <option value="reputation" ${state.sortBy === "reputation" ? "selected" : ""}>Best reputation first</option>
          </select>
        </label>
      </div>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="results-toolbar">
        <div>
          <h2>Search criteria</h2>
          <p class="muted">These are mock criteria for now. Distance and reputation are simulated values from the local database.</p>
        </div>
        <button class="btn" id="reset-filters" type="button">Reset criteria</button>
      </div>
      <div class="grid three">
        <label class="field range-field">
          Maximum distance
          <input id="distance-filter" type="range" min="1" max="10" step="0.5" value="${state.filters.maxDistance}">
          <span>${state.filters.maxDistance} miles or less</span>
        </label>
        <label class="field range-field">
          Maximum price
          <input id="price-filter" type="range" min="${priceRange.min}" max="${priceRange.max}" step="5" value="${state.filters.maxPrice}">
          <span>${formatPrice(state.filters.maxPrice)} or less</span>
        </label>
        <label class="field range-field">
          Minimum reputation
          <input id="reputation-filter" type="range" min="4" max="5" step="0.1" value="${state.filters.minReputation}">
          <span>${state.filters.minReputation.toFixed(1)} / 5 or better</span>
        </label>
      </div>
      <div class="pill-row criteria-summary">
        <span class="pill">Distance <= ${state.filters.maxDistance} miles</span>
        <span class="pill">Price <= ${formatPrice(state.filters.maxPrice)}</span>
        <span class="pill">Reputation >= ${state.filters.minReputation.toFixed(1)}</span>
      </div>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="results-toolbar">
        <div>
          <h2>Search results</h2>
          <p class="muted">Found ${results.length} garages for: ${selected.name}</p>
        </div>
      </div>
      <div class="grid">${renderResultCards()}</div>
    </section>
  `);

  document.querySelectorAll("[data-type]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedType = button.dataset.type;
      state.filters.maxPrice = getAvailablePriceRange().max;
      render();
    });
  });

  document.querySelector("#sort-select").addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    render();
  });

  document.querySelector("#address-input").addEventListener("change", (event) => {
    state.driver.address = event.target.value;
    render();
  });

  document.querySelector("#distance-filter").addEventListener("input", (event) => {
    state.filters.maxDistance = Number(event.target.value);
    render();
  });

  document.querySelector("#price-filter").addEventListener("input", (event) => {
    state.filters.maxPrice = Number(event.target.value);
    render();
  });

  document.querySelector("#reputation-filter").addEventListener("input", (event) => {
    state.filters.minReputation = Number(event.target.value);
    render();
  });

  document.querySelector("#reset-filters").addEventListener("click", () => {
    state.filters.maxDistance = 10;
    state.filters.maxPrice = getAvailablePriceRange().max;
    state.filters.minReputation = 4.0;
    render();
  });

  document.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedServiceId = Number(button.dataset.service);
      state.route = "service";
      render();
    });
  });
}

function renderResultCards() {
  const results = getResults();

  if (!results.length) {
    return `
      <div class="empty-results">
        No garages match the current criteria. Increase the distance, raise the maximum price, or lower the reputation threshold.
      </div>
    `;
  }

  return results
    .map((service) => {
      const [price, term] = service.repairs[state.selectedType];
      return `
        <article class="service-card card">
          <div class="logo" style="${logoStyle(service)}">${service.initials}</div>
          <div>
            <h3>${service.name}</h3>
            <p class="muted">${service.address}</p>
            <div class="pill-row">
              <span class="pill">${service.distance} miles</span>
              <span class="pill">Rating ${service.reputation}</span>
              <span class="pill">${term}</span>
            </div>
          </div>
          <div>
            <div class="price">${formatPrice(price)}</div>
            <button class="btn primary" data-service="${service.id}">Open</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderServiceDetail() {
  const service = services.find((item) => item.id === state.selectedServiceId) ?? getResults()[0];
  const [price, term] = service.repairs[state.selectedType] ?? Object.values(service.repairs)[0];
  const estimate = getEstimate(service, state.selectedType);
  const website = getGarageWebsite(service);
  const rows = Object.entries(service.repairs)
    .map(
      ([typeId, repair]) => `
        <tr>
          <td>${getTypeName(typeId)}</td>
          <td>${formatPrice(repair[0])}</td>
          <td>${repair[1]}</td>
        </tr>
      `,
    )
    .join("");

  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">Garage page</p>
        <h1>${service.name}</h1>
        <p class="lead">${service.description}</p>
      </div>
      <button class="btn" data-route="search">Back to search</button>
    </section>
    <section class="detail-layout">
      <div class="grid">
        <div class="service-photo" style="${logoStyle(service)}"></div>
        <div class="panel">
          <h2>${service.name} website</h2>
          <p class="muted">Mock public garage page for drivers reviewing terms, advertising photos and the estimate before sending a booking request.</p>
          <a class="website-link" href="#" aria-label="Mock website for ${service.name}">${website}</a>
        </div>
        <div class="panel">
          <h2>Advertising photos</h2>
          <div class="gallery-grid">
            <article class="gallery-card">
              <img src="assets/repaired-car.png" alt="Repaired car promoted by ${service.name}">
              <strong>Repaired vehicles</strong>
              <span>Mock photo for completed repair quality.</span>
            </article>
            <article class="gallery-card">
              <img src="assets/garage-exterior.png" alt="Garage building for ${service.name}">
              <strong>Garage building</strong>
              <span>Mock exterior photo for workshop profile.</span>
            </article>
            <article class="gallery-card">
              <img src="assets/garage-equipment.png" alt="Garage equipment used by ${service.name}">
              <strong>Workshop equipment</strong>
              <span>Mock equipment photo for service advertising.</span>
            </article>
          </div>
        </div>
        <div class="panel">
          <h2>Repair conditions</h2>
          <ul class="condition-list">
            ${getRepairConditions(service).map((condition) => `<li>${condition}</li>`).join("")}
          </ul>
        </div>
        <div class="panel">
          <h2>Services offered</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Repair type</th><th>Average price</th><th>Estimated time</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      </div>
      <aside class="panel">
        <div class="logo" style="${logoStyle(service)}">${service.initials}</div>
        <h2 style="margin-top:14px">Request details</h2>
        <dl class="detail-list">
          <div><dt>Selected repair</dt><dd>${getTypeName(state.selectedType)}</dd></div>
          <div><dt>Price</dt><dd>${formatPrice(price)}</dd></div>
          <div><dt>Estimated time</dt><dd>${term}</dd></div>
          <div><dt>Garage address</dt><dd>${service.address}</dd></div>
          <div><dt>Distance</dt><dd>${service.distance} miles</dd></div>
          <div><dt>Reputation</dt><dd>${service.reputation} / 5</dd></div>
          <div><dt>Driver address</dt><dd>${state.driver.address}</dd></div>
          <div><dt>Vehicle</dt><dd>${state.driver.carModel} - ${state.driver.vehicleReg}</dd></div>
        </dl>
        <div class="estimate-box">
          <h2>Mock estimate</h2>
          <table class="estimate-table">
            <tbody>
              ${estimate.rows
                .map(
                  ([label, value]) => `
                    <tr>
                      <td>${label}</td>
                      <td>${formatPrice(value)}</td>
                    </tr>
                  `,
                )
                .join("")}
              <tr>
                <td>Subtotal</td>
                <td>${formatPrice(estimate.subtotal)}</td>
              </tr>
              <tr>
                <td>VAT estimate</td>
                <td>${formatPrice(estimate.vat)}</td>
              </tr>
              <tr class="estimate-total">
                <td>Total estimate</td>
                <td>${formatPrice(estimate.total)}</td>
              </tr>
            </tbody>
          </table>
          <p class="muted">Estimated completion: ${estimate.term}. This is offline mock pricing, not a real quote.</p>
        </div>
        <button class="btn primary" style="width:100%;margin-top:16px">Request this garage</button>
      </aside>
    </section>
  `);
}

function renderAccount() {
  layout(`
    <section class="topbar">
      <div>
        <p class="eyebrow">My account</p>
        <h1>${state.driver.name}</h1>
        <p class="lead">Driver and vehicle passport details that will be attached to future service requests.</p>
      </div>
    </section>
    <section class="grid two">
      <div class="panel">
        <h2>Driver</h2>
        <dl class="detail-list">
          <div><dt>Email</dt><dd>${state.driver.email}</dd></div>
          <div><dt>Address</dt><dd>${state.driver.address}</dd></div>
          <div><dt>Postcode</dt><dd>${state.driver.postcode}</dd></div>
          <div><dt>UK driving licence number</dt><dd>${state.driver.licenceNumber}</dd></div>
        </dl>
      </div>
      <div class="panel">
        <h2>Vehicle</h2>
        <dl class="detail-list">
          <div><dt>Model</dt><dd>${state.driver.carModel}</dd></div>
          <div><dt>Registration</dt><dd>${state.driver.vehicleReg}</dd></div>
          <div><dt>V5C logbook number</dt><dd>${state.driver.v5cNumber}</dd></div>
          <div><dt>Documents</dt><dd>Mock file upload only</dd></div>
        </dl>
      </div>
    </section>
  `);
}

function render() {
  if (state.route === "login") renderLogin();
  else if (state.route === "register") renderRegistration();
  else if (state.route === "garage-register") renderGarageRegister();
  else if (state.route === "service") renderServiceDetail();
  else if (state.route === "account") renderAccount();
  else renderSearch();
}

render();
