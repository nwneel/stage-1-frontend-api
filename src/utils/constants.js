import katanaImage from "../assets/Products/sword.jpg";
import foamGunImage from "../assets/Products/halo foam gun.jpg";
import knivesImage from "../assets/Products/knives.jpg";
import deadpoolKatanaImage from "../assets/Products/Deadpool Katanas.png";
import lordOfTheRingsHelmetImage from "../assets/Products/lord of the rings helmet.png";

export const SALES_TAX_RATE = 0.0725;

export const DEFAULT_PRODUCT_STOCK = 100;

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
export const baseUrl = (configuredApiUrl || "http://localhost:3001").replace(
  /\/+$/,
  "",
);

// Set a product's stock directly in its record to override this default.
const withProductStock = (products) =>
  products.map((product) => ({
    ...product,
    stock: product.stock ?? DEFAULT_PRODUCT_STOCK,
  }));

export const defaultProductItems = withProductStock([
  {
    _id: "katana-display",
    name: "Katana Display Set",
    description:
      "A visually striking katana display set designed for collectors and fans who want a premium centerpiece for their shelf or wall.",
    image: katanaImage,
  },
  {
    _id: "halo-foam-gun",
    name: "Shotgun",
    description:
      "A lightweight foam blaster inspired by sci-fi action gameplay, crafted for display, cosplay, and playful reenactments.",
    image: foamGunImage,
  },
  {
    _id: "folding-knife",
    name: "Tactical Folding Knife",
    description:
      "A compact folding knife built with a practical tactical design, ideal for utility, collection display, or everyday carry styling.",
    image: knivesImage,
  },
]);

export const defaultNewArrivals = withProductStock([
  {
    _id: "katana",
    name: "Deadpool Katanas",
    description: [
      "The product is a set of dual katana swords inspired by the character Deadpool, complete with a back sheath for storage and transport.",
      "These replica blades are designed to resemble the weapons wielded by Deadpool in various media appearances. Perfect for fans of the anti-hero Deadpool, these swords can be used for display.",
    ],
    category: "Anime, Katana, Marvel",
    image: deadpoolKatanaImage,
    stock: 20,
    price: 158.56,
    dimensions: {
      length: 42,
      height: 7,
      width: 4,
    },
    weight: {
      ounces: 96,
    },
  },
  {
    _id: "red-hood-foam-gun",
    name: "Red Hood Foam Gun",
    description:
      "Embrace the dark side of justice with the Red Hood / Arkham Knight Pistol from Batman: Arkham Knight. Crafted entirely from foam, this replica is perfect for cosplay, display, or collection purposes. The gun’s design mirrors the exact details seen in the game, showcasing Red Hood’s signature style, with sharp lines and a rugged, tactical aesthetic. Its lightweight foam material ensures it’s safe for conventions and easy to handle while still looking game-accurate. Fans of Batman: Arkham Knight will appreciate the authentic look and feel of this iconic weapon, making it a perfect addition for collectors or cosplayers alike..",
    category: "Anime, Foam Gun, Batman",
    image:
      "https://cdn11.bigcommerce.com/s-dd172/images/stencil/1920x1920/products/6284/25443/GH45__91568.1722373972.jpg?c=2&imbypass=on",
    stock: 20,
    price: 37.55,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 5,
    },
  },
  {
    _id: "helmet",
    name: "Lord of the Rings-The Helm of King Elendil United Cutlery",
    description:
      "Replica of of the helmet seen in the New Line Cinema motion picture The Lord of the Rings: The Fellowship of the Ring. Iron construction with embossed brass decorations and a weathered and distressed finish. It is fully wearable and looks great on display. Leather lining. Individually serialized on a solid brass plate mounted on the inside back of the helmet to insure authenticity. Wooden display stand silkscreened with The One Ring inscription. Limited edition run of 5000 individually serialized pieces worldwide. Boxed.",
    category: "Armor, Helmet, fantasy armor",
    image: lordOfTheRingsHelmetImage,
    stock: 3,
    price: 650.0,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 208,
    },
  },
]);

export const defaultProductLists = withProductStock([
  {
    _id: "red-hood-foam-gun",
    name: "Red Hood Foam Gun",
    description:
      "Embrace the dark side of justice with the Red Hood / Arkham Knight Pistol from Batman: Arkham Knight. Crafted entirely from foam, this replica is perfect for cosplay, display, or collection purposes. The gun’s design mirrors the exact details seen in the game, showcasing Red Hood’s signature style, with sharp lines and a rugged, tactical aesthetic. Its lightweight foam material ensures it’s safe for conventions and easy to handle while still looking game-accurate. Fans of Batman: Arkham Knight will appreciate the authentic look and feel of this iconic weapon, making it a perfect addition for collectors or cosplayers alike..",
    category: "Anime and Game Collection, Foam Gun",
    image:
      "https://cdn11.bigcommerce.com/s-dd172/images/stencil/1920x1920/products/6284/25443/GH45__91568.1722373972.jpg?c=2&imbypass=on",
    stock: 20,
    price: 37.55,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 5,
    },
  },
  {
    _id: "vash-the-stampede",
    name: "Vash the Stampede Foam Gun",
    description:
      "A stylized anime-inspired foam gun with a distinctive look that fits fans of iconic series collectibles, cosplay, and display shelves.",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/a7EAAeSwJm1qkdxp/s-l1600.webp",
    stock: 10,
    price: 35.45,
    dimensions: {
      length: 21,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "fallout-10-mm-pistol",
    name: "Fallout 10mm Pistol 9-Inch Foam Replica",
    description:
      "The Fallout 10mm Pistol 9-Inch Foam Replica, manufactured by Neptune Trading, is a gun replica inspired by the popular video game series. This replica, while not functional, is perfect for fans looking to showcase their love for the Fallout universe. The 9-inch size makes it a unique and eye-catching piece of video game merchandise that would be a great addition to any collection..",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/wygAAeSweR5pWL4g/s-l1600.webp",
    stock: 10,
    price: 34.99,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "Gnasher-shotgun",
    name: "Gears Of War Gnasher Foam Shotgun 1:1 Gun Toys Cosplay Full Size",
    description:
      "The 24 in Gears of War Gnasher Foam Shotgun is a 1:1 scale replica toy inspired by the iconic weapon from the popular video game series. This full-size foam shotgun is perfect for fans looking to bring a piece of the game into the real world. Whether for cosplay or display, this unique item allows gamers to engage with their favorite franchise in a playful and safe manner.",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/L34AAeSwm9NpWCKy/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/L34AAeSwm9NpWCKy/s-l1600.webp",
      "https://i.ebayimg.com/images/g/-nUAAeSwyElpWCKx/s-l1600.webp",
    ],
    stock: 10,
    price: 85.99,
    dimensions: {
      length: 24,
      height: 8,
      width: 5,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "batman-grapple-gun",
    name: "8.25” The Batman Grapple Launcher Replica Collectible Foam Gun Cosplay Costume",
    description: "Foam Batman Grapple Launcher",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/brUAAeSw8Ghp9nT2/s-l1600.webp",
    stock: 10,
    price: 30.55,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 5,
    },
  },
  {
    _id: "doom-plasma-rifle",
    name: "Doom Eternal Plasma Rifle Replica Toy Made Of Foam Video Games Full Size 23”",
    description:
      "The Doom Eternal Plasma Rifle Replica Toy is a 23-inch full-size replica gun made of foam, inspired by the popular video game series Doom. Designed as a gun replica for enthusiasts and collectors, this product is a must-have for fans of the franchise. Made in the United States, this unique item allows users to hold and display a replica of the iconic weapon from the game, making it a valuable addition to any video game merchandise collection.",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/VzwAAeSwRNhpYo5C/s-l1600.webp",
    stock: 10,
    price: 30.55,
    dimensions: {
      length: 38,
      height: 26,
      width: 8,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "fallout-laser-pistol",
    name: "Fallout Laser Pistol Replica",
    description:
      "The Fallout Laser Pistol Replica Foam is a unique collectible item inspired by the popular video game series and TV show. This gun replica is a part of the Bethesda brand's product line, specifically designed for fans of the Fallout series. The model, featuring the character of the Courier, is a precise representation of the laser pistol from the game Fallout 4. Made in the China, this replica is a must-have for any video game enthusiast looking to add a piece of their favorite game to their collection..",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/3qYAAeSw-xxpjsn2/s-l1600.webp",
    stock: 10,
    price: 45.55,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 5,
    },
  },
  {
    _id: "rick-deckard-blaster",
    name: "Blade Runner - Rick Deckard's Blaster",
    description:
      "Blade Runner Rick Deckard blaster prop replica with translucent orange grip. Handcrafted sci-fi display piece for cosplay and collectors.",
    category: "Anime, Foam Gun",
    image: "https://i.ebayimg.com/images/g/7xYAAeSwmH9p2AdA/s-l1600.webp",
    stock: 10,
    price: 365.55,
    dimensions: {
      length: 14,
      height: 12,
      width: 5,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "legend-of-zelda-wall-sword",
    name: "Legend of Zelda Master Skyward Sword Full Size Metal Replica with Wall Display",
    description:
      "The Legend of Zelda Master Sword has a glossy metallic blue metal hilt and guard. The hilt has hand painted green accents signature of the Skyward Sword. Golden painted accents adorn the guard to make the piece pop.  The 440 stainless steel blade comes with a factory edge and the Triforce symbol etched on both sides of the blade. Included is a wooden wall plaque so you can proudly display your piece.  The plaque is silkscreened with a golden Triforce symbol and darkened around the outer edges.",
    category: "Anime, Fantasy Swords, Swords, Medieval Swords",
    image: "https://i.ebayimg.com/images/g/xVwAAeSwqGRpXCoF/s-l1600.webp",
    stock: 10,
    price: 111.55,
    dimensions: {
      length: 41,
      height: 30,
      width: 9,
    },
    weight: {
      ounces: 96,
    },
  },
  {
    _id: "joker",
    name: "11.5” Suicide Squad - Joker M1911 Pistol Replica Collectible Cosplay Foam Gun",
    description:
      "Unveil your chaotic side with the Joker M1911 Pistol, a beautifully crafted foam replica from Suicide Squad, designed for cosplay, collection, or display purposes. Measuring 11.5 inches by 7 inches with an 11.5-inch foam barrel and a 4-inch foam grip, this replica captures the Joker's signature flair with striking details. The dark purple body is adorned with intricate golden designs across the barrel, paired with a white and gold grip featuring a devilish engraving, bringing the iconic weapon from the film to life. The gold accents, from the hammer to the magazine base, reflect the Joker’s love for opulence. This collectible foam gun is an ideal addition for fans of Suicide Squad, offering an authentic yet safe prop for cosplay or a must-have piece in any DC collection.",
    category: "Anime, Batman",
    image: "https://i.ebayimg.com/images/g/sqoAAeSwuvJpXsTF/s-l1600.webp",
    stock: 10,
    price: 35.55,
    dimensions: {
      length: 14,
      height: 12,
      width: 5,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "hellsing-pistol",
    name: "15.5” Hellsing Jackal Combat Pistol Replica Collectible Cosplay Foam Gun Prop",
    description:
      "Step into the shadowy world of Hellsing with the Jackal Combat Pistol Replica, Alucard’s devastatingly powerful sidearm forged for obliterating the undead. Designed by Hellsing Arms and inscribed with the ominous “Jesus Christ is in Heaven now,” this oversized foam pistol measures 15.5 inches long and embodies the intimidating presence of its anime counterpart. Crafted entirely from safe, lightweight foam with a black finish and deep brown grip, this replica is perfect for cosplay, conventions, or display setups. Fans of the Hellsing series will recognize this legendary anti-vampire weapon as an essential piece of the collection, making it a standout foam collectible with maximum impact.",
    category: "Anime",
    image: "https://i.ebayimg.com/images/g/wc8AAeSw6fhp1VfJ/s-l1600.webp",
    stock: 10,
    price: 35.55,
    dimensions: {
      length: 14,
      height: 12,
      width: 5,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "destiny-pistol",
    name: "Destiny 2 Duke MK.44 Video Game Replica Prop Gun Foam Cosplay",
    description:
      "The Destiny 2 Duke MK.44 video game replica prop gun is an officially licensed reproduction designed for cosplay or display. This foam gun is a perfect accessory for fans of the popular video game looking to add a touch of authenticity to their cosplay costumes or collections. With its detailed design and high-quality construction, this gun replica from the world of movies will surely be a must-have for any avid collector or fan of the game.",
    category: "Anime",
    image: "https://i.ebayimg.com/images/g/pUkAAeSw~1RplAY2/s-l1600.webp",
    stock: 10,
    price: 45.58,
    dimensions: {
      length: 14,
      height: 12,
      width: 5,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "silent-hill-knife",
    name: "Pyramid Head’s Great Knife Silent Hill 2 Heavy Duty 1:1 Full Size Foam",
    description:
      "46 inch FOAM EXECUTIONER KNIFE PROP Full size 46 inch foam knife designed for horror cosplay, costume events, and display. Features a weathered blade with bloody finish for realistic effect.",
    category: "Anime",
    image: "https://i.ebayimg.com/images/g/6isAAeSwpRtpkS10/s-l1600.webp",
    stock: 11,
    price: 65.58,
    dimensions: {
      length: 38,
      height: 26,
      width: 8,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "jango-fett-blaster",
    name: "Star-Wars-Jango Fett Westar 34 in Blaster Foam Cosplay Replica",
    description:
      "Embrace the iconic bounty hunter aesthetic with the Jango Fett Westar-34 Blaster Foam Replica. This meticulously crafted prop captures the essence of the legendary weapon, offering fans a tangible connection to the Star Wars universe. Whether for cosplay, prop play, or simply as a collector's item, this replica is a must-have for any Star Wars enthusiast.",
    category: "Anime",
    image: "https://i.ebayimg.com/images/g/g28AAeSw3i5pBh3p/s-l1600.webp",
    stock: 3,
    price: 29.99,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "needler-blaster",
    name: "18 in Needler Pistol Halo 3 Hand Foam 1:1 Gun Toys Cosplay Full Size",
    description:
      "The 18 in Needler Pistol Halo 3 Hand Foam1:1 Gun Toys Cosplay Full Size is a replica toy gun inspired by the Halo video game series, specifically Halo 3. With a 1:1 scale, this foam gun is designed to resemble the iconic weapon from the game, allowing fans to engage in imaginative play and cosplay. Perfect for collectors or enthusiasts looking to bring a piece of the virtual world to life, this toy gun is sure to be a unique addition to any gaming merchandise collection.",
    category: "Anime",
    image: "https://i.ebayimg.com/images/g/z6AAAeSweN9pazSr/s-l1600.webp",
    stock: 10,
    price: 65.65,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "halo3-blaster",
    name: "Halo 3 Type 52 Pistol Hand Foam 1:1 Gun Toys Cosplay Full Size Large",
    description: "Halo 3 Type 52 Pistol.",

    category: "Anime",
    image: "https://i.ebayimg.com/images/g/lncAAeSwC1VqTs51/s-l1600.webp",
    stock: 10,
    price: 85.65,
    dimensions: {
      length: 21,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "Lord-of-the-rings-sting",
    name: "Lord of the Rings Movie 28 in Foam Sting Sword with Scabbard",
    description:
      "Step into Middle-earth with the Sting Sword, an iconic foam replica from Lord of the Rings. This 28-inch short sword is crafted for cosplay, collection, or display purposes, featuring a detailed 20-inch silver foam blade engraved with Elvish script and shaped for battle precision. The 8-inch brown foam handle is meticulously designed with golden accents, replicating the sword's intricate craftsmanship from the films. Ideal for cosplayers and fans of Frodo Baggins, this lightweight sword includes a matching foam scabbard with detailed embellishments for added authenticity. Whether you're recreating legendary moments from the films or adding it to your fantasy collection, this Sting Sword brings a perfect balance of safety, design, and craftsmanship for every fan of the series.",

    category: "Anime, fantasy sword, medieval",
    image: "https://i.ebayimg.com/images/g/AE0AAeSwVKVqAUht/s-l1600.webp",
    stock: 10,
    price: 45.65,
    dimensions: {
      length: 38,
      height: 6,
      width: 6,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "mandolorian-foam-gun",
    name: "Mandalorian Din Djarin Foam Cosplay Blaster Replica",
    description:
      "Join the ranks of the galaxy’s finest bounty hunters with this Mandalorian Din Djarin Foam Cosplay Blaster Replica, inspired by the iconic weapon wielded by the Mandalorian himself. Modeled after the blaster used by Din Djarin in the Star Wars universe, this foam replica is the ideal finishing touch for any Mandalorian cosplay. Designed for both safety and style, it provides the authenticity you need to complete your look while being convention-friendly and lightweight. With its impressive detailing and sturdy construction, this blaster is a must-have for cosplayers, collectors, and Star Wars enthusiasts who want to embody the Mandalorian’s spirit..",

    category: "Anime, Star Wars",
    image: "https://i.ebayimg.com/images/g/GuIAAeSwGb1qpuo1/s-l1600.webp",
    stock: 10,
    price: 29.55,
    dimensions: {
      length: 38,
      height: 12,
      width: 6,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "musashi-horse-katana",
    name: "Musashi Horse and Flower Katana",
    description:
      "From the Musashi Silver Shirakawa Series comes this hand crafted “Horse and Flower” (Uma to hana 馬と花) Katana. Maru-kitae hand forged technique using 1060 high carbon steel and clay tempered process, the Horse and Flower katana with its rare color theme will stand out.",

    category: "katana",
    image: "https://i.ebayimg.com/images/g/guwAAeSwM81oF5nL/s-l1600.webp",
    stock: 10,
    price: 500.55,
    dimensions: {
      length: 48,
      height: 6,
      width: 6,
    },
    weight: {
      ounces: 80,
    },
  },
  {
    _id: "Spartan-shield",
    name: "Spartan King Leonidas Lifesize Cosplay Shield - Resin",
    description: "Spartan King Leonidas Lifesize Cosplay Shield - Resin..",

    category: "shield",
    image: "https://i.ebayimg.com/images/g/vR0AAeSwCYho3hxw/s-l1600.webp",
    stock: 10,
    price: 95.55,
    dimensions: {
      length: 18,
      height: 13,
      width: 3,
    },
    weight: {
      ounces: 144,
    },
  },
  {
    _id: "rambo-knife",
    name: "Rambo III 18 inch Knife Sylvester Stallone Officially Licensed Signature Edition",
    description:
      "18 inch (45.72cm) overall 13 inch (33.02cm) stainless bowie blade. Laminated hardwood handles with stainless guard and pommel. Black cord lanyard. Blade features anti-glare sighting slot. Top grain leather sheath with leg tie. Officially licensed reproduction.",

    category: "combat-knives",
    image: "https://i.ebayimg.com/images/g/MLoAAeSwXCxor~iU/s-l1600.webp",
    stock: 3,
    price: 245.55,
    dimensions: {
      length: 25,
      height: 12,
      width: 4,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "dom-pedro",
    name: "Dom Pedro Pistol Fallout 76 Replica Foam Video Games Props TV show",
    description: "Foam Dom Pedro Pistol from Fallout 76.",
    category: "anime",
    image: "https://i.ebayimg.com/images/g/RokAAeSwhLRqAT9C/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/RokAAeSwhLRqAT9C/s-l1600.webp",
      "https://i.ebayimg.com/images/g/0ZUAAeSw-7BqAT9C/s-l1600.webp",
    ],
    stock: 10,
    price: 49.99,
    dimensions: {
      length: 14,
      height: 12,
      width: 6,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "Samwise-Sword",
    name: "United Cutlery Lord of the Rings: Sword Of Samwise",
    description:
      "23.5 inch (59.69cm) overall. 15.5 inch (39.37cm) stainless blade. Leaf-shaped, double-edged blade with a wide fuller down its center. The swords serial number and copyright marks adorn the fuller. Curved crossguard. Licensed replica of the actual Weta Workshop sword prop wielded in the Lord of the Rings films by New Line Cinema. Comes with a wooden display stand and a certificate of authenticity. Boxed.",
    category: "fantasy sword, medieval sword",
    image: "https://i.ebayimg.com/images/g/hEwAAeSwrBFqg4ya/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/hEwAAeSwrBFqg4ya/s-l1600.webp",
      "https://i.ebayimg.com/images/g/NhwAAeSw2rZqg4yZ/s-l1600.webp",
      "https://i.ebayimg.com/images/g/VqkAAeSwZuRqg4ya/s-l1600.webp",
      "https://i.ebayimg.com/images/g/VD0AAeSwPdNqg4ya/s-l1600.webp",
    ],
    stock: 3,
    price: 245.55,
    dimensions: {
      length: 57,
      height: 10,
      width: 9,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "kill-bill-o-ren-ishii",
    name: "Kill Bill O Ren Ishii Handmade Hand Forged Carbon Steel Samurai Katana Sword",
    description:
      "This is Kill Bill O-REN Japanese Samurai HandMade Sword, The blade of the sword is constructed from carbon steel and aesthetic hamon. The sword comes very sharp and full tang. Saya (Scabbard): The saya is wooden with a laquered black finish. The saya has been crafted to contour the shape of the blade. And fits seamlessly into the handle. Tsuka (Handle): The handle is the same laquered black finish as the saya. When the sword is sheathed the handle and saya look like one solid piece. The handle has been crafted to contour to the tang of the sword, and the shape of your hands. There are two pins that secures the tang in the handle of the sword. The handle has silver flowers and leaves that complements the sword very nicely.",

    category: "Kill Bill, Katana",
    image: "https://i.ebayimg.com/images/g/09cAAeSwZU5p2qLO/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/09cAAeSwZU5p2qLO/s-l1600.webp",
      "https://i.ebayimg.com/images/g/W3UAAeSwy6tp2qLN/s-l1600.webp",
      "https://i.ebayimg.com/images/g/agEAAeSwVcBp2qLO/s-l1600.webp",
      "https://i.ebayimg.com/images/g/1ooAAeSwzGVp2qLO/s-l1600.webp",
    ],
    stock: 10,
    price: 145.55,
    dimensions: {
      length: 48,
      height: 4,
      width: 4,
    },
    weight: {
      ounces: 80,
    },
  },
  {
    _id: "deadpool-foam-gun",
    name: "Deadpool Hand Cannon Foam 1:1 Gun Toys Cosplay",
    description:
      "The Deadpool Hand Cannon Foam 1:1 Gun Toys Cosplay is an action figure featuring the popular character Deadpool with a scale of 1:1. This unique toy comes with a foam gun included, perfect for fans of the character looking to engage in cosplay or play pretend. Made from foam material, this hand cannon is safe and comfortable for creative play scenarios. Ideal for collectors and enthusiasts of action figures and accessories, this product offers a fun and imaginative way to bring the beloved Deadpool character to life.",
    category: "Marvel, Anime",
    image: "https://i.ebayimg.com/images/g/XukAAeSwkVZpazVo/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/XukAAeSwkVZpazVo/s-l1600.webp",
      "https://i.ebayimg.com/images/g/ntcAAeSw635pazVn/s-l1600.webp",
    ],
    stock: 20,
    price: 49.99,
    dimensions: {
      length: 10,
      height: 8,
      width: 4,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "cyberpunk-foam-gun",
    name: "10.5” Cyberpunk 2077 - M-10AF Lexington Replica Cosplay Costume Game Prop",
    description:
      "The 10.5” Cyberpunk 2077 M-10AF Lexington Replica is a detailed gun prop designed for cosplay or display. Inspired by the popular video game series, Cyberpunk, this replica features the character of the Courier and is part of the Cyberpunk product line. Made with foam for safety and accuracy, this replica is a must-have for fans of the game looking to add a piece of their favorite virtual world to their collection. The United States-made replica captures the essence of the M-10AF model from the game with precision and authenticity.",
    category: "Cyberpunk, Anime",
    image: "https://i.ebayimg.com/images/g/cqUAAeSwkWxpknvW/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/cqUAAeSwkWxpknvW/s-l1600.webp",
      "https://i.ebayimg.com/images/g/iQ8AAeSwxbJpknvV/s-l1600.webp",
      "https://i.ebayimg.com/images/g/fJoAAeSwR-xpknvV/s-l1600.webp",
    ],
    stock: 20,
    price: 37.95,
    dimensions: {
      length: 14,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "roman-armor",
    name: "Roman Commander Eagle Steel Leg Armor Guard Greaves",
    description:
      "The official greaves from the period movie are handcrafted of solid steel, coated in brass and decorated with sculptural ornaments. Light marks and scratches lend the metal an authentically antiqued look. These detailed leg guards are fit for any officer. An embossed leaf symbol decorates both the lower and upper cuffs. Thick leather lacing allows you to customize the fit.",
    category: "body armor",
    image: "https://i.ebayimg.com/images/g/3wwAAeSw2z9oqqrI/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/3wwAAeSw2z9oqqrI/s-l1600.webp",
      "https://i.ebayimg.com/images/g/JPgAAeSwfm5oqqrL/s-l1600.webp",
    ],
    stock: 10,
    price: 61.95,
    dimensions: {
      length: 14,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 32,
    },
  },
  {
    _id: "Resident-Evil-Claire-Revolver",
    name: "Resident Evil 2 Remake Claire Redfield SLS 60 3D Printed Revolver Prop",
    description:
      "Step into the terrifying streets of Raccoon City with this 3D printed Resident Evil 2 SLS 60 Revolver prop replica. Inspired by Claire Redfield's iconic sidearm, this detailed prop brings one of the most recognizable weapons from Resident Evil 2 Remake into the real world.",
    category: "Resident Evil, Anime",
    image: "https://i.ebayimg.com/images/g/lS4AAeSwGelrCS3I/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/lS4AAeSwGelrCS3I/s-l1600.webp",
      "https://i.ebayimg.com/images/g/jz8AAeSw0-ZrCS3I/s-l1600.webp",
      "https://i.ebayimg.com/images/g/g1EAAeSwBPVrCS3J/s-l1600.webp",
      "https://i.ebayimg.com/images/g/lZsAAeSwaw5rCS3J/s-l1600.webp",
      "https://i.ebayimg.com/images/g/-m0AAeSwSitrCS3K/s-l1600.webp",
      "https://i.ebayimg.com/images/g/lqgAAeSw1FJrCS3K/s-l1600.webp",
    ],
    stock: 20,
    price: 285.95,
    dimensions: {
      length: 14,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "Resident-Evil-Leon-Revolver",
    name: "Resident Evil Requiem Leon Kennedy Foam Revolver Replica",
    description:
      "The Resident Evil Requiem Foam Revolver is a non-firing cosplay prop modeled after Leon S. Kennedy's signature sidearm from Resident Evil Requiem (Resident Evil 9). Built from lightweight foam, it's designed for safe all-day convention wear, costume events, or shelf display.",
    category: "Resident Evil, Anime",
    image: "https://i.ebayimg.com/images/g/lS4AAeSwGelrCS3I/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/pPwAAeSwRtRqTswd/s-l1600.webp",
      "https://i.ebayimg.com/images/g/UTcAAeSw6EJqTswc/s-l1600.webp",
    ],
    stock: 10,
    price: 45.95,
    dimensions: {
      length: 18,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "Resident-Evil-Alligator-Snapper",
    name: "Resident Evil Requiem Alligator Snapper Replica Foam Gun",
    description:
      "The Alligator Snapper Replica - Resident Evil Requiem (High-Density Foam) is a non-firing cosplay prop modeled after Leon S. Kennedy's standard-issue DSO handgun in Resident Evil Requiem. Crafted from lightweight high-density foam, it stays comfortable to carry all day at conventions or display on a gaming shelf.",
    category: "Resident Evil, Anime",
    image: "https://i.ebayimg.com/images/g/33cAAeSwn0ZqTs9k/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/33cAAeSwn0ZqTs9k/s-l1600.webp",
      "https://i.ebayimg.com/images/g/mzIAAeSw94lqTs9l/s-l1600.webp",
    ],
    stock: 10,
    price: 45.95,
    dimensions: {
      length: 18,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "Resident-Evil-Hand-Cannon",
    name: "Resident Evil Redemption Hand Cannon Foam Replica",
    description:
      "The Resident Evil Redemption Hand Cannon Foam Replica is a full-size, lightweight cosplay and display prop modeled after the break-action single-shot hand cannon from Resident Evil Requiem.",
    category: "Resident Evil, Anime",
    image: "https://i.ebayimg.com/images/g/DGMAAeSwsJJq8r-L/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/DGMAAeSwsJJq8r-L/s-l1600.webp",
      "https://i.ebayimg.com/images/g/-gEAAeSwGLRq8r-K/s-l1600.webp",
    ],
    stock: 10,
    price: 45.95,
    dimensions: {
      length: 18,
      height: 12,
      width: 9,
    },
    weight: {
      ounces: 16,
    },
  },
  {
    _id: "kill-bill-3-piece-sword-set",
    name: "Kill Bill O Ren Ishii Handmade Hand Forged Carbon Steel Samurai Katana Sword",
    description:
      "This exquisite set includes three pieces of Katana Samurai Swords, perfect for fans of the Kill Bill movie series. Each sword is meticulously crafted to resemble the iconic weapons used in the films, with a stunning array of intricate designs and symbols that pay homage to the Samurai culture of Japan. Made from high-quality materials, these swords are not only visually stunning but also incredibly durable. They are perfect for collectors and martial arts enthusiasts alike. Whether you're looking to add to your collection or simply want to impress your friends and family, this Complete Selection Bill, Bride, and Budd 3 pieces Katana Samurai Sword Set is sure to exceed your expectations.",
    category: "Kill Bill, Katana",
    image: "https://i.ebayimg.com/images/g/AMwAAOSwnwJnjBZu/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/AMwAAOSwnwJnjBZu/s-l1600.webp",
      "https://i.ebayimg.com/images/g/eUwAAOSwL8RnjBZt/s-l1600.webp",
      "https://i.ebayimg.com/images/g/JQ8AAOSwEz9njBZu/s-l1600.webp",
      "https://i.ebayimg.com/images/g/TxEAAOSwsRBnjBZz/s-l1600.webp",
      "https://i.ebayimg.com/images/g/zhkAAOSwa99njBZv/s-l1600.webp",
      "https://i.ebayimg.com/images/g/XdcAAOSw-aBnjBZw/s-l1600.webp",
      "https://i.ebayimg.com/images/g/bNEAAeSwcztpXWmX/s-l1600.webp",
      "https://i.ebayimg.com/images/g/B6EAAOSwGGlnjBZw/s-l1600.webp",
    ],
    stock: 30,
    price: 350.55,
    dimensions: {
      length: 39,
      height: 12,
      width: 8,
    },
    weight: {
      ounces: 80,
    },
  },
  {
    _id: "musashi-Suikoden-Tachi-Katana",
    name: "Musashi Suikoden Tachi Katana Hand Forged High Carbon Steel Japanese Sword",
    description:
      "Tachi sword featuring a hand-forged high carbon steel blade and ornate copper fittings sculpted with imagery from the Suikoden (Water Margin) stor.",
    category: "katana, sword",
    image: "https://i.ebayimg.com/images/g/db0AAeSwHQBp3eIK/s-l1600.webp",

    images: [
      "https://i.ebayimg.com/images/g/db0AAeSwHQBp3eIK/s-l1600.webp",
      "https://i.ebayimg.com/images/g/iHYAAeSwqBdp3eIK/s-l1600.webp",
      "https://i.ebayimg.com/images/g/DvAAAeSwC1Zp3eIK/s-l1600.webp",
      "https://i.ebayimg.com/images/g/qvYAAeSwILhp3eIL/s-l1600.webp",
      "https://i.ebayimg.com/images/g/kV4AAeSw7ztp3eIL/s-l1600.webp",
      "https://i.ebayimg.com/images/g/iDsAAeSwQOlp3eIN/s-l1600.webp",
      "https://i.ebayimg.com/images/g/SWEAAeSw26hp3eKA/s-l1600.webp",
    ],
    stock: 2,
    price: 27500,
    dimensions: {
      length: 42,
      height: 3,
      width: 3,
    },
    weight: {
      ounces: 64,
    },
  },
]);

export const allProducts = Array.from(
  new Map(
    [...defaultProductItems, ...defaultNewArrivals, ...defaultProductLists].map(
      (item) => [item._id, item],
    ),
  ).values(),
);

// Product records are shared module data, so update every copy with the same id.
export function reduceProductStock(purchasedItems = []) {
  const catalogs = [
    defaultProductItems,
    defaultNewArrivals,
    defaultProductLists,
    allProducts,
  ];
  purchasedItems.forEach(({ _id, quantity }) => {
    const amount = Math.max(0, Math.floor(Number(quantity) || 0));
    const updatedProducts = new Set();
    catalogs.forEach((catalog) =>
      catalog.forEach((product) => {
        if (product._id !== _id || updatedProducts.has(product)) return;
        updatedProducts.add(product);
        product.stock = Math.max(
          0,
          (Number.isInteger(product.stock)
            ? product.stock
            : DEFAULT_PRODUCT_STOCK) - amount,
        );
      }),
    );
  });
}

export function getProductsByCategory(categoryName) {
  if (!categoryName) return [];
  const normalizedCategory = categoryName.toLowerCase().trim();

  const matched = allProducts.filter((product) => {
    if (!product.category) return false;
    const prodCat = product.category.toLowerCase();
    // makes it possible for items to only appear under the categories they are assigned
    if (normalizedCategory === "helmet" || normalizedCategory === "helmets") {
      return prodCat.includes("helmet");
    }

    if (normalizedCategory === "combat knives") {
      return (
        prodCat.includes("combat knives") || prodCat.includes("combat-knives")
      );
    }

    if (normalizedCategory === "shield" || normalizedCategory === "shields") {
      return prodCat.includes("shield");
    }

    if (
      normalizedCategory === "fantasy armor" ||
      normalizedCategory === "fantasy armor"
    ) {
      return prodCat.includes("fantasy armor");
    }

    if (
      normalizedCategory === "fantasy knives" ||
      normalizedCategory === "fantasy knives"
    ) {
      return prodCat.includes("fantasy knives");
    }

    if (
      normalizedCategory === "pocket knives" ||
      normalizedCategory === "pocket knives"
    ) {
      return prodCat.includes("pocket knives");
    }

    if (normalizedCategory === "fantasy swords") {
      return prodCat.includes("fantasy") && prodCat.includes("sword");
    }

    if (
      prodCat.includes(normalizedCategory) ||
      normalizedCategory.includes(prodCat)
    ) {
      return true;
    }

    if (normalizedCategory === "medieval swords") {
      return prodCat.includes("medieval") && prodCat.includes("sword");
    }

    if (normalizedCategory.includes("anime") && prodCat.includes("anime"))
      return true;
    if (
      normalizedCategory.includes("fantasy") &&
      normalizedCategory.includes("sword") &&
      prodCat.includes("fantasy") &&
      prodCat.includes("sword")
    )
      return true;
    if (normalizedCategory.includes("sword") && prodCat.includes("sword"))
      return true;
    if (normalizedCategory.includes("katana") && prodCat.includes("katana"))
      return true;
    if (
      (normalizedCategory.includes("knife") ||
        normalizedCategory.includes("knives")) &&
      (prodCat.includes("knife") || prodCat.includes("knives"))
    )
      return true;
    if (
      (normalizedCategory.includes("gun") ||
        normalizedCategory.includes("pistol") ||
        normalizedCategory.includes("sci fi")) &&
      (prodCat.includes("gun") ||
        prodCat.includes("pistol") ||
        prodCat.includes("sci fi") ||
        prodCat.includes("foam"))
    )
      return true;
    if (
      (normalizedCategory.includes("armor") ||
        normalizedCategory.includes("helmet") ||
        normalizedCategory.includes("shield")) &&
      (prodCat.includes("armor") || prodCat.includes("helmet"))
    )
      return true;

    return false;
  });

  return matched;
}

export function getProductsByFranchise(franchiseName) {
  if (!franchiseName) return [];
  const normalizedFranchise = franchiseName.toLowerCase().trim();

  return allProducts.filter((product) => {
    const searchableText = [product.name, product.category, product.description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedFranchise);
  });
}
