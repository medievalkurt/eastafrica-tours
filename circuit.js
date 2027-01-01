// Change this to your business number (no + or spaces)
const PHONE = "254792554088";

const circuits = {
  nairobi: [
    "Nairobi",
    "City sights and wildlife on the capital’s doorstep.",
    [
      "Nairobi National Park",
      "Nairobi National Museum",
      "Nairobi Railway Museum",
      "Nairobi Arboretum",
      "Giraffe Centre",
      "Sheldrick elephant orphanage",
      "Karen Blixen Museum",
      "City tour",
    ],
  ],
  rift: [
    "Rift Valley",
    "Lakes, escarpments and birdlife.",
    ["Lake Nakuru", "Lake Naivasha", "Hell’s Gate", "Lake Bogoria"],
  ],
  southern: [
    "Southern safari",
    "Classic big-game country.",
    ["Maasai Mara", "Amboseli", "Tsavo East and West"],
  ],
  coast: [
    "Coast",
    "Beaches, coral reefs and Swahili heritage.",
    ["Diani", "Mombasa", "Watamu", "Lamu"],
  ],
  central: [
    "Central highlands",
    "Mountain scenery and forests.",
    ["Mount Kenya", "Aberdares", "Ol Pejeta"],
  ],
  northern: [
    "Northern frontier",
    "Remote, dry landscapes and distinct cultures.",
    ["Samburu", "Marsabit", "Lake Turkana"],
  ],
  western: [
    "Western Kenya",
    "Rainforest and Lake Victoria.",
    ["Kakamega Forest", "Kisumu", "Ruma National Park"],
  ],
};

// One short description per destination
const info = {
  "Nairobi National Museum":
    "Exhibits on Kenya’s history, culture, nature and art, with gardens to explore.",
  "Nairobi Railway Museum":
    "Old steam engines and the story of the Kenya–Uganda railway.",
  "Nairobi Arboretum":
    "Shaded nature walks and birdwatching close to the city centre.",
  "Karen Blixen Museum": "The former home of the author of Out of Africa.",

  "Nairobi National Park": "Wildlife with the city skyline behind it.",
  "Giraffe Centre": "Meet and feed endangered Rothschild’s giraffes.",
  "Sheldrick elephant orphanage": "See rescued baby elephants at feeding time.",
  "City tour": "Markets, landmarks and local food in the capital.",
  "Lake Nakuru": "A park known for rhinos and birdlife.",
  "Lake Naivasha": "Boat rides among hippos and water birds.",
  "Hell’s Gate": "Walk or cycle between towering cliffs.",
  "Lake Bogoria": "Hot springs, geysers and flamingos.",
  "Maasai Mara": "Big cats and the seasonal wildebeest migration.",
  Amboseli: "Elephant herds with views of Kilimanjaro.",
  "Tsavo East and West": "Vast parks famous for red-dusted elephants.",
  Diani: "White sand and warm water on the south coast.",
  Mombasa: "Fort Jesus and the lanes of Old Town.",
  Watamu: "Coral reefs, snorkelling and sea turtles.",
  Lamu: "A historic Swahili town with dhow trips.",
  "Mount Kenya": "Forest and alpine hikes on Africa’s second-highest mountain.",
  Aberdares: "Misty forests, waterfalls and wildlife.",
  "Ol Pejeta": "A conservancy known for rhino protection.",
  Samburu: "Dry-country wildlife along the Ewaso Ng’iro river.",
  Marsabit: "A forested mountain rising from the desert.",
  "Lake Turkana": "The vast Jade Sea and its communities.",
  "Kakamega Forest": "Rainforest walks with birds and monkeys.",
  Kisumu: "Lake Victoria sunsets and fresh fish.",
  "Ruma National Park": "Home of the rare roan antelope.",
};

const intro = {
  nairobi:
    "Nairobi is Kenya’s capital and the starting point for many journeys. Wildlife, museums, gardens and markets sit within easy reach of each other, with a national park on the edge of the city.",
  rift: "The Rift Valley circuit follows a string of lakes beneath steep escarpments. Come for birdlife, boat rides, hot springs and walks among cliffs and volcanic scenery.",
  southern:
    "This is classic safari country. Open plains and vast parks offer game drives in search of big cats and elephants, with Kilimanjaro as a backdrop in Amboseli.",
  coast:
    "Kenya’s coast pairs white beaches and coral reefs with centuries of Swahili history. Swim, snorkel, sail on a dhow and wander old stone towns.",
  central:
    "The central highlands offer cool air, forests and mountain views. Hike on Mount Kenya, explore the Aberdares and visit conservation work at Ol Pejeta.",
  northern:
    "The northern frontier is remote and dramatic, with dry plains, desert mountains and the waters of Lake Turkana. It suits travellers who want to go further.",
  western:
    "Western Kenya is green and less crowded. Walk in Kakamega’s rainforest, watch the sun set over Lake Victoria and look for rare antelope in Ruma.",
};

// Retro Tours Nairobi text
const nairobiText = {
  "Nairobi National Park":
    "Kenya’s first national park, opened in 1946, sits just outside the city centre. Look for rhinos, lions, giraffes and buffalo against a skyline of towers. It is fenced on the city side and has no wild elephants, and early mornings are a lovely time to go.",
  "Nairobi National Museum":
    "Start here to understand the country. Galleries on Museum Hill cover Kenya’s history, nature, culture and art, and there is a snake park next door.",
  "Nairobi Railway Museum":
    "Step up close to old steam engines and discover how the railway helped turn a small depot into a capital city.",
  "Nairobi Arboretum":
    "Slow down under tall trees. This green corner near the city centre is made for gentle walks, birdwatching and a quiet picnic.",
  "Giraffe Centre":
    "Meet endangered Rothschild’s giraffes face to face in Lang’ata, feed them from a raised platform and learn how the centre works to protect them.",
  "Sheldrick elephant orphanage":
    "Watch orphaned young elephants enjoy their milk and mud while keepers share their stories. The public visit is usually 11am to noon, must be booked ahead and does not run on 25 December.",
  "Karen Blixen Museum":
    "Visit the farmhouse where the author of Out of Africa once lived, with gardens looking towards the Ngong Hills.",
  "City tour":
    "See the capital on its own terms: landmarks, busy streets, markets and a taste of local food with someone who knows the way.",
};
Object.assign(info, nairobiText);
intro.nairobi =
  "Most Kenyan journeys begin in Nairobi, so why rush through it? Here you can watch for rhinos with the skyline behind you in the morning, meet orphaned elephants before lunch and look a giraffe in the eye in the afternoon.</p><p>There is history and calm too: museums, old steam engines and shady forest paths. Tell us how long you have, whether it is a short layover or a full weekend, and we will shape the days around you.";

const slug = (p) =>
  p
    .toLowerCase()
    .replace(/’/g, "")
    .replace(/[^a-z0-9]+/g, "-");
const key = document.body.dataset.circuit;
const [name, , attractions] = circuits[key];
const title = `${name} Circuit`;
const cover = `images/circuit-${key}.jpg`;
const photo = (file, alt) =>
  `<div class="photo"><span>Photo coming soon</span><img src="${file}" alt="${alt}" onerror="this.remove()"></div>`;
const mapLink = (p) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((p === "City tour" ? "Nairobi city centre" : p) + ", Kenya")}`;

document.body.innerHTML = `
<header class="banner" style="background-image: linear-gradient(#213638bb, #213638bb), url(${cover}), url(images/savannah.jpg)">
  <h1>${title}</h1>
  <nav aria-label="Breadcrumb"><a href="index.html">Home</a> • <a href="index.html#circuits">Circuits</a> • <span>${title}</span></nav>
</header>
<main>
  <section class="intro">
    <div><h2>The ${title}</h2><p>${intro[key]}</p></div>
    ${photo(cover, title)}
  </section>
  <h2 class="centre">Attractions within the ${title}</h2>
  ${attractions
    .map(
      (p) => `<article>
    ${photo(`images/${slug(p)}.jpg`, p)}
    <div class="about"><a class="place" href="${mapLink(p)}" target="_blank" rel="noopener">📍 ${p}, Kenya</a><h3>${p}</h3><p>${info[p] || ""}</p></div>
    <div class="action"><a class="gold" href="destination.html?place=${slug(p)}">View details</a></div>
  </article>`,
    )
    .join("")}
  <p class="centre"><a class="gold" href="https://wa.me/${PHONE}?text=${encodeURIComponent(`Hello, I’m interested in the ${title}.`)}">Ask about this circuit on WhatsApp</a></p>
</main>`;
