// All site copy in one place so it is easy to update for the client.
// Company contact details and operating authority.

export const contact = {
  phone: "+1 (689) 243-7907",
  phoneHref: "tel:+16892437907",
  dispatchPhone: "+1 (689) 243-7907",
  email: "management@vanguardtruckers.com",
  address: ["24872 Gulf Stream Cir", "Orange Beach, AL 36561", "United States"],
  authority: "MC 1722697 / USDOT 4391307",
  mc: "1722697",
  usdot: "4391307",
};

export const nav = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/#services" },
  { label: "Careers", href: "/careers/" },
  { label: "Pay", href: "/#pay" },
  { label: "Fleet", href: "/#fleet" },
  { label: "Contact", href: "/#contact" },
];

export const heroStats = [
  { icon: "headset", value: 24, suffix: "/7", label: "Live Dispatch", detail: "Real people pick up, day or night" },
  { icon: "home", kicker: "Every", value: 4, prefix: "", suffix: " wks", label: "Home Time", detail: "Home time you can plan around" },
  {
    icon: "wallet",
    value: 0.75,
    prefix: "$",
    decimals: 2,
    label: "Per Mile",
    detail: "Paid every Friday, loaded or empty",
    // shown side by side instead of a single number
    split: [
      { value: 0.75, prefix: "$", decimals: 2, label: "Solo" },
      { value: 0.9, prefix: "$", decimals: 2, label: "Team" },
    ],
  },
  { icon: "repeat", value: 48, label: "States Covered", detail: "Drop & hook, no dock waits" },
];

export const services = [
  {
    icon: "repeat",
    title: "Drop & Hook",
    text: "Preloaded trailers are waiting when you arrive. Drop, hook and go, so your hours go to miles, not waiting rooms.",
  },
  {
    icon: "shield",
    title: "Safety First",
    text: "Inspected trucks, clear rules, experienced drivers. We don't gamble with the load, the schedule, or the people driving it.",
  },
  {
    icon: "headset",
    title: "Dispatch That Answers",
    text: "Thirty-plus dispatchers, day and night. Call at 3 a.m. and a real person who knows your truck picks up.",
  },
  {
    icon: "route",
    title: "Dedicated Lanes",
    text: "Pre-planned freight on dedicated lanes across all 48 states. Shippers get a carrier that shows up, every time.",
  },
  {
    icon: "home",
    title: "Home Time Every 4 Weeks",
    text: "Guaranteed home time on every rotation. We route your last load toward home.",
  },
  {
    icon: "wallet",
    title: "Paid Every Friday",
    text: "Every mile counts, loaded or empty. Direct deposit, no hidden deductions.",
  },
];

export const steps = [
  { n: "01", title: "Apply", text: "Fill out the application in about 3 minutes. All you need is a CDL-A and 2 years on the road." },
  { n: "02", title: "Talk to a Recruiter", text: "A recruiter calls you back within 24 hours with straight answers on pay, lanes and home time." },
  { n: "03", title: "Grab the Keys", text: "Get your truck, hook your first preloaded trailer and roll. First paycheck lands on Friday." },
];

export const faq = [
  { q: "Home time?", a: "Every 4 weeks." },
  { q: "Pay day?", a: "Every Friday." },
  { q: "Empty miles?", a: "Paid at the same rate." },
  { q: "Driving solo?", a: "We'll match you with a co-driver." },
  { q: "What do I need?", a: "A CDL-A and 2 years on the road." },
];

export const plans = [
  {
    tag: "Team",
    price: "$2,200",
    unit: "/week",
    title: "Team, guaranteed.",
    text: "Base pay for your first 6,000 miles, then $0.90 a mile.",
    featured: false,
  },
  {
    tag: "Team",
    price: "$0.90",
    unit: "/mile",
    title: "Team, per mile.",
    text: "Loaded and empty. Most teams clear $2,800 a week.",
    featured: true,
  },
  {
    tag: "Solo",
    price: "$0.75",
    unit: "/mile",
    title: "Solo driver.",
    text: "Your own assigned truck, same home time.",
    featured: false,
  },
  {
    tag: "Bonus",
    price: "$1,000",
    unit: "",
    title: "Referral bonus.",
    text: "For every team you bring in ($500 for a solo driver), paid after 2 weeks.",
    featured: false,
  },
];

export const fleetStats = [
  { value: 48, label: "States covered every week" },
  { value: 30, suffix: "+", label: "Dispatchers, around the clock" },
  { value: 100, suffix: "K+", label: "Loads delivered" },
];

export const join = [
  {
    icon: "users",
    title: "Drive Team",
    text: "Run with a partner, more miles and bigger weekly checks. Solo? We'll match you with a co-driver.",
    cta: "Apply as a Team",
    href: "/apply/",
  },
  {
    icon: "truck",
    title: "Drive Solo",
    text: "Your own assigned truck, steady lanes and home every 4 weeks.",
    cta: "Apply Solo",
    href: "/apply/",
  },
  {
    icon: "package",
    title: "Ship With Us",
    text: "Need freight moved? Get dedicated drop-and-hook capacity that shows up.",
    cta: "Request a Quote",
    href: "/#contact",
  },
];

// Testimonials: real reviews, used with each person's permission.
// Keep their words as written. Add new ones in the same shape.
export const testimonials = [
  {
    name: "John Jackman",
    rating: 5,
    text: "Smooth experience working with Vanguard Truckers. Good communication, straightforward process, and reliable service from start to finish.",
  },
  {
    name: "Elrussi Adamson",
    rating: 5,
    text: "Great experience with Vanguard Truckers! The team was professional, responsive, and easy to work with. I appreciate their support and communication.",
  },
  {
    name: "Martin Oharo",
    rating: 5,
    text: "Vanguard Truckers is a growing company focused on reliable freight transportation and professional service. Wishing them continued success and growth!",
  },
  {
    name: "Robert Williams",
    rating: 5,
    text: "Clear pay ($0.75/mile solo, $0.90/mile team, paid weekly), home time every 4 weeks and 24/7 dispatch. A solid option for experienced CDL-A drivers.",
  },
];
