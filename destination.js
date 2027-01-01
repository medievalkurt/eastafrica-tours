const PHONE = "254792554088";
const places = {
  "Nairobi National Museum": [
    "nairobi",
    "Exhibits on Kenya’s history, culture, nature and art, with gardens to explore.",
  ],
  "Nairobi Railway Museum": [
    "nairobi",
    "Old steam engines and the story of the Kenya–Uganda railway.",
  ],
  "Nairobi Arboretum": [
    "nairobi",
    "Shaded nature walks and birdwatching close to the city centre.",
  ],
  "Karen Blixen Museum": [
    "nairobi",
    "The former home of the author of Out of Africa.",
  ],
  "Nairobi National Park": [
    "nairobi",
    "A wildlife park on the edge of the city, where you can see giraffes, zebras, rhinos and lions with skyscrapers behind them.",
  ],
  "Giraffe Centre": [
    "nairobi",
    "A conservation centre in Lang’ata where visitors meet endangered Rothschild’s giraffes from a raised platform.",
  ],
  "Sheldrick elephant orphanage": [
    "nairobi",
    "A nursery for orphaned elephants. Visitors can watch the young ones being fed and hear how they are returned to the wild.",
  ],
  "City tour": [
    "nairobi",
    "A guided look at the capital, taking in its landmarks, markets and food.",
  ],
  "Lake Nakuru": [
    "rift",
    "A national park around a Rift Valley lake, known for rhinos, buffalo and rich birdlife.",
  ],
  "Lake Naivasha": [
    "rift",
    "A freshwater lake with boat rides among hippos and water birds.",
  ],
  "Hell’s Gate": [
    "rift",
    "A park of tall cliffs and gorges that you can explore on foot or by bicycle.",
  ],
  "Lake Bogoria": [
    "rift",
    "A soda lake with hot springs and geysers, often visited by flamingos.",
  ],
  "Maasai Mara": [
    "southern",
    "Open grassland known for big cats and for the wildebeest migration, usually from about July to October.",
  ],
  Amboseli: [
    "southern",
    "Known for large elephant herds and, on clear days, views of Mount Kilimanjaro.",
  ],
  "Tsavo East and West": [
    "southern",
    "Two large parks with varied landscapes and elephants coloured by the red soil.",
  ],
  Diani: [
    "coast",
    "A long white beach south of Mombasa, good for swimming and water sports.",
  ],
  Mombasa: [
    "coast",
    "A historic port city with Fort Jesus, the Old Town and Swahili food.",
  ],
  Watamu: [
    "coast",
    "A quiet beach town with coral reefs, snorkelling and sea turtle conservation.",
  ],
  Lamu: [
    "coast",
    "An old Swahili town with narrow lanes, carved doors and dhow sailing.",
  ],
  "Mount Kenya": [
    "central",
    "Africa’s second-highest mountain, with forest walks and multi-day alpine treks.",
  ],
  Aberdares: [
    "central",
    "A mountain range of misty forests, moorland and waterfalls.",
  ],
  "Ol Pejeta": [
    "central",
    "A wildlife conservancy in Laikipia known for rhino protection.",
  ],
  Samburu: [
    "northern",
    "A dry reserve along the Ewaso Ng’iro river, home to species such as the reticulated giraffe and Grevy’s zebra.",
  ],
  Marsabit: [
    "northern",
    "A forested volcanic highland rising out of the surrounding desert.",
  ],
  "Lake Turkana": [
    "northern",
    "A vast desert lake, often called the Jade Sea, with distinctive communities around its shores.",
  ],
  "Kakamega Forest": [
    "western",
    "A surviving patch of rainforest with guided walks, monkeys, butterflies and many birds.",
  ],
  Kisumu: [
    "western",
    "A lakeside city known for Lake Victoria sunsets and fresh fish.",
  ],
  "Ruma National Park": [
    "western",
    "A quiet park near Lake Victoria that protects the rare roan antelope.",
  ],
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
for (const n in nairobiText) places[n] = ["nairobi", nairobiText[n]];

const slug = (p) =>
  p
    .toLowerCase()
    .replace(/’/g, "")
    .replace(/[^a-z0-9]+/g, "-");
const asked = new URLSearchParams(location.search).get("place");
const name =
  Object.keys(places).find((p) => slug(p) === asked) || "Maasai Mara";
const [circuit, about] = places[name];
const file = slug(name);
document.title = name + " | Retro Tours";
document.getElementById("title").textContent = name;
document.getElementById("back").href = `circuit-${circuit}.html`;
const photos = ["", "-2", "-3"]
  .map(
    (n, i) =>
      `<li><div class="photo"><span>Photo coming soon</span><img src="images/${file}${n}.jpg" alt="${name}, photo ${i + 1}" onerror="this.remove()"></div></li>`,
  )
  .join("");
const query = encodeURIComponent(
  (name === "City tour" ? "Nairobi city centre" : name) + ", Kenya",
);
document.getElementById("detail").innerHTML = `<p>${about}</p><ul>${photos}</ul>
  <iframe title="Map of ${name}" loading="lazy" src="https://www.google.com/maps?q=${query}&output=embed"></iframe>
  <a class="book" href="https://wa.me/${PHONE}?text=${encodeURIComponent("Hello, I’m interested in " + name + ".")}">Ask about ${name} on WhatsApp</a>`;
