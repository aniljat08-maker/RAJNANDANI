// Saara business data yahin edit karein.
export const company = {
  name: "Rajnandani International",
  city: "Rajkot",
  phone: "+919173307307",
  phoneDisplay: "+91 91733 07307",
  whatsapp: "919173307307",
  email: "jatanil7307@gmail.com",
  address: "BusyBees Logistics Solutions Pvt Ltd (XpressBees), behind Blackstone Hotel, New Jamnagar Bypass, Rajkot 360003",
  hours: "24 hours",
};

export const links = {
  call: `tel:${company.phone}`,
  whatsapp: (text = "Namaste, mujhe loading vehicle book karni hai.") =>
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`,
  mail: (subject: string, body = "") =>
    `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};

export const nav = [
  { to: "/", label: "Home" }, { to: "/fleet", label: "Fleet" }, { to: "/services", label: "Services" },
  { to: "/quote", label: "Get Quote" }, { to: "/book", label: "New Booking" },
  { to: "/track", label: "Track" }, { to: "/contact", label: "Contact" },
];

// Capacity approximate hai, aur rates PLACEHOLDER hain: launch se pehle apne rates daalein.
// modelPath: GLB file /public/models/ mein rakh kar path dein; null = procedural truck.
export const vehicles: {
  id: string; name: string; capacity: string; bestFor: string;
  baseFare: number; perKm: number; modelPath: string | null;
}[] = [
  { id: "chhota-hathi", name: "Chhota Hathi", capacity: "Approx. 750 kg", bestFor: "Shop delivery, chhota ghar shifting", baseFare: 400, perKm: 18, modelPath: null },
  { id: "supercarry", name: "SuperCarry", capacity: "Approx. 740 kg", bestFor: "Parcels aur city delivery", baseFare: 400, perKm: 18, modelPath: null },
  { id: "al-pickup", name: "Ashok Leyland Pickup", capacity: "Approx. 1.5 ton", bestFor: "Furniture, market ka maal", baseFare: 700, perKm: 24, modelPath: null },
  { id: "eicher-19", name: "Eicher 19 FT", capacity: "Approx. 7 to 10 ton", bestFor: "Factory load, outstation", baseFare: 2500, perKm: 45, modelPath: null },
];

export const services = [
  { title: "New booking", text: "Vehicle chunein, pickup aur drop batayein." },
  { title: "Local delivery", text: "Rajkot ke andar parcel aur maal delivery." },
  { title: "Local transport", text: "Ghar, dukaan aur godown ka shifting." },
  { title: "Business logistics", text: "Regular trips ke liye business support." },
];

// Sample text. Asli customer reviews milne par replace karein.
export const testimonials = [
  { name: "Sample customer 1", text: "Gaadi time par aayi, maal safe pahuncha." },
  { name: "Sample customer 2", text: "WhatsApp par booking bahut easy thi." },
];

// Hero GLB, e.g. "/models/hero-truck.glb". null = procedural truck.
export const heroModelPath: string | null = null;

export const goodsTypes = ["Household", "Furniture", "Parcels", "Industrial", "Grocery / FMCG", "Other"];
// PLACEHOLDER rate logic: baseFare + km x perKm
export const estimate = (vehicleId: string, km: number) => {
  const v = vehicles.find((x) => x.id === vehicleId);
  return v ? Math.round(v.baseFare + km * v.perKm) : 0;
};

export const serviceAreas = ["Rajkot"];
// Khaali url = sirf naam dikhega.
export const social = [{ label: "Instagram", url: "" }, { label: "Facebook", url: "" }];
// Google Maps > Share > Embed a map > src URL yahan paste karein.
export const mapEmbedUrl = "";
export const whyUs = [
  { title: "Fast response", text: "Call ya WhatsApp, 24 hour." },
  { title: "Multiple vehicles", text: "Chhota Hathi se Eicher 19 FT tak." },
  { title: "Transparent pricing", text: "Pehle estimate, phir final rate confirm." },
  { title: "Customer support", text: "Booking se delivery tak help." },
];
