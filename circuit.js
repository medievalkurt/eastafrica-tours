// Change this to your business number (no + or spaces)
const PHONE = "254700000000";

// Edit names, places and descriptions to match the trips you sell
const circuits = {
  nairobi: ["Nairobi", "City sights and wildlife on the capital’s doorstep.",
    ["Nairobi National Park", "Giraffe Centre", "Sheldrick elephant orphanage", "City tour"]],
  rift: ["Rift Valley", "Lakes, escarpments and birdlife.",
    ["Lake Nakuru", "Lake Naivasha", "Hell’s Gate", "Lake Bogoria"]],
  southern: ["Southern safari", "Classic big-game country.",
    ["Maasai Mara", "Amboseli", "Tsavo East and West"]],
  coast: ["Coast", "Beaches, coral reefs and Swahili heritage.",
    ["Diani", "Mombasa", "Watamu", "Lamu"]],
  central: ["Central highlands", "Mountain scenery and forests.",
    ["Mount Kenya", "Aberdares", "Ol Pejeta"]],
  northern: ["Northern frontier", "Remote, dry landscapes and distinct cultures.",
    ["Samburu", "Marsabit", "Lake Turkana"]],
  western: ["Western Kenya", "Rainforest and Lake Victoria.",
    ["Kakamega Forest", "Kisumu", "Ruma National Park"]]
};

// One short description per destination
const info = {
  "Nairobi National Park": "Wildlife with the city skyline behind it.",
  "Giraffe Centre": "Meet and feed endangered Rothschild’s giraffes.",
  "Sheldrick elephant orphanage": "See rescued baby elephants at feeding time.",
  "City tour": "Markets, landmarks and local food in the capital.",
  "Lake Nakuru": "A park known for rhinos and birdlife.",
  "Lake Naivasha": "Boat rides among hippos and water birds.",
  "Hell’s Gate": "Walk or cycle between towering cliffs.",
  "Lake Bogoria": "Hot springs, geysers and flamingos.",
  "Maasai Mara": "Big cats and the seasonal wildebeest migration.",
  "Amboseli": "Elephant herds with views of Kilimanjaro.",
  "Tsavo East and West": "Vast parks famous for red-dusted elephants.",
  "Diani": "White sand and warm water on the south coast.",
  "Mombasa": "Fort Jesus and the lanes of Old Town.",
  "Watamu": "Coral reefs, snorkelling and sea turtles.",
  "Lamu": "A historic Swahili town with dhow trips.",
  "Mount Kenya": "Forest and alpine hikes on Africa’s second-highest mountain.",
  "Aberdares": "Misty forests, waterfalls and wildlife.",
  "Ol Pejeta": "A conservancy known for rhino protection.",
  "Samburu": "Dry-country wildlife along the Ewaso Ng’iro river.",
  "Marsabit": "A forested mountain rising from the desert.",
  "Lake Turkana": "The vast Jade Sea and its communities.",
  "Kakamega Forest": "Rainforest walks with birds and monkeys.",
  "Kisumu": "Lake Victoria sunsets and fresh fish.",
  "Ruma National Park": "Home of the rare roan antelope."
};

// Photo file name, e.g. "Hell’s Gate" becomes images/hells-gate.jpg
const slug = p => p.toLowerCase().replace(/’/g, "").replace(/[^a-z0-9]+/g, "-");

function card(p) {
  return `<li><div class="photo"><span>Photo coming soon</span>
    <img src="images/${slug(p)}.jpg" alt="${p}" onerror="this.remove()"></div>
    <div class="text"><h3>${p}</h3><p>${info[p] || ""}</p><a href="destination.html?place=${slug(p)}">View details and photos</a>
    <button type="button" data-place="${p}">Show on map</button>
    <a href="https://www.google.com/maps/search/?api=1&query=${query(p)}" target="_blank" rel="noopener">Open in Google Maps</a></div></li>`;
}

// Text that Google Maps searches for
const query = p => encodeURIComponent((p === "City tour" ? "Nairobi city centre" : p) + ", Kenya");

function showPlace(p) {
  const map = detail.querySelector("iframe");
  map.title = "Map of " + p;
  map.src = `https://www.google.com/maps?q=${query(p)}&output=embed`;
}

const detail = document.getElementById("detail");

function show(key) {
  const [name, about, places] = circuits[key];
  const message = encodeURIComponent(`Hello, I’m interested in the ${name} circuit.`);
  detail.innerHTML = `<p>${about}</p>
    <ul>${places.map(card).join("")}</ul>
    <iframe loading="lazy"></iframe>
    <a class="book" href="https://wa.me/${PHONE}?text=${message}">Ask about this circuit on WhatsApp</a>`;
  showPlace(places[0]);
  detail.querySelectorAll("[data-place]").forEach(b => b.onclick = () => {
    showPlace(b.dataset.place);
    detail.querySelector("iframe").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

show(document.body.dataset.circuit);
