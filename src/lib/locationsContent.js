import { business } from "./business";

const PHONE = { text: business.phoneDisplay, href: business.phoneHref };

/**
 * Long-form copy for /locations.
 * Written as blocks so LongForm can render text, image/text rows and FAQs.
 * Rule for this article: keep the copy about the cars, the corridor and the people,
 * never about premises, and never define the company by what it is not.
 */
export const locationsArticle = {
  intro: [
    {
      type: "p",
      segments: [
        "Service Towing Utah is a flatbed towing service built around high-end cars and the people who own them. We work the I-15 corridor between Draper and Spanish Fork every day, moving performance cars, electric vehicles, classics, family SUVs and the occasional car that simply will not start. Every vehicle rides on a flatbed, strapped at the wheels, photographed before it moves and delivered to the destination you choose. When you need us, call ",
        PHONE,
        " and we will tell you honestly what we can do.",
      ],
    },
    {
      type: "p",
      segments: [
        "Most calls start the same way. Someone is standing beside a car that will not move, and they want to know who is coming, what it takes to move it and where it will end up. We answer that question directly on the phone, then plan the load around the details that matter: clearance, wheels, whether the car rolls and how tight the approach is. If you would rather write it down, our ",
        { text: "contact page", href: "/contact" },
        " has a short form and we will call you back.",
      ],
    },
  ],
  blocks: [
    {
      type: "figure",
      src: "/images/photos/flatbed-job-site.webp",
      alt: "A vehicle secured on a flatbed at a job site",
      caption:
        "One vehicle at a time, strapped at the wheels and checked before it moves.",
    },
    { type: "h2", text: "Care that matches the car" },
    {
      type: "p",
      segments: [
        "Luxury and performance cars are not difficult to tow because of their weight. They are difficult because of the small details. Low front lips, wide tyres, carbon trim, air suspension that settles when the ignition is off and electric cars that will not roll until they are put into a service or tow mode. We plan for those details before the truck arrives, so the first attempt at loading is usually the only attempt.",
      ],
    },
    {
      type: "p",
      segments: [
        "If you are moving a car to a dealership, an auction, a specialist or a new owner, tell us the destination when you call. We will confirm access at both ends, the time you need and anything about the vehicle that changes how it loads. The same care applies to a daily driver: it costs nothing extra to strap a car properly, and it is the part of the job we think about twice. ",
        { text: "How we handle luxury and vintage transport", href: "/services/luxury-vintage" },
        ".",
      ],
    },
    { type: "h2", text: "Bluffdale and the south end of the valley" },
    {
      type: "p",
      segments: [
        "The stretch of I-15 between the Point of the Mountain and Lehi is where a large share of our work happens. Breakdowns on the shoulder, collisions at the merge, cars that catch debris and cannot be driven further. Because we work that road constantly, we know the exits, the shoulders and the places where a truck can stop safely without putting anyone closer to traffic than necessary.",
      ],
    },
    {
      type: "p",
      segments: [
        "Residential calls matter just as much. A car that will not start on a cold morning, a vehicle that has been sitting under a cover for a year, a driveway pickup where the approach is tighter than it looks. Tell us about the gate, the slope or the low garage on the call and we will plan the load around it instead of discovering it on arrival. ",
        { text: "Towing in Bluffdale", href: "/service-areas/bluffdale" },
        ".",
      ],
    },
    { type: "h2", text: "Draper and the Point of the Mountain" },
    {
      type: "p",
      segments: [
        "Draper sits at the top of the grade, where the wind picks up and traffic compresses into fewer lanes. For the cars we see most often here — electric, all-wheel drive, lowered or simply too valuable to drag — a flatbed is the only method we use. Wheels are strapped rather than hooked, and the car is photographed before it moves.",
      ],
    },
    {
      type: "p",
      segments: [
        "Dealership and body shop deliveries are a regular part of the week. If a car needs to be at a specific address by a specific time, say so on the call and we will build the day around it rather than after it. ",
        { text: "Luxury and EV towing in Draper", href: "/service-areas/draper" },
        ".",
      ],
    },
    { type: "h2", text: "Spanish Fork and the south valley" },
    {
      type: "p",
      segments: [
        "Spanish Fork work is planned rather than rushed. Most of it is a classic, a performance car or a premium electric vehicle moving to a specialist, a dealership or a new owner, and the destination is often north of Salt Lake City rather than down the road. We schedule those runs around the vehicle, the access at both ends and the time you need.",
      ],
    },
    {
      type: "p",
      segments: [
        "Tell us where it is going, whether it rolls and what makes loading it different. That is enough for us to plan the run and quote it. If the car does not run, that is normal for this kind of work and we plan for it. ",
        { text: "Specialty and long-distance towing in Spanish Fork", href: "/service-areas/spanish-fork" },
        ".",
      ],
    },
    { type: "h2", text: "What a call actually looks like" },
    {
      type: "steps",
      items: [
        {
          title: "You tell us what happened",
          text: "Where the car is, what it is, and whether it rolls, steers and brakes. A photo of its position helps if it is safe to take one.",
        },
        {
          title: "We plan the load before we move",
          text: "Clearance, wheel type, tow mode, access at both ends. If something does not add up, we ask before the truck is on its way.",
        },
        {
          title: "The vehicle is strapped and photographed",
          text: "Four wheels strapped, nothing hooked to a control arm, and photos taken before it moves so there is a record of its condition.",
        },
        {
          title: "Delivery is confirmed with you",
          text: "You know where the car is going before it leaves, and we confirm when it arrives. If plans change mid-run, we call.",
        },
      ],
    },
    { type: "h2", text: "Winter on the corridor" },
    {
      type: "p",
      segments: [
        "From December through March the corridor changes character. Brine and slush hide wheel damage, the grade at the Point ices first, and a car that looks safe on the shoulder can be in a worse position twenty minutes later. We plan extra time for winter runs rather than promising a number we cannot control, and we will tell you when the safer plan is to move the car somewhere close and finish the job in daylight.",
      ],
    },
    { type: "h2", text: "Beyond the three cities" },
    {
      type: "p",
      segments: [
        "Riverton, Herriman, South Jordan, Sandy, Lehi, Alpine and Highland are all part of the same corridor and we take work in each of them. If you are outside those areas, call anyway. Long-distance runs to other parts of Utah are a normal part of the week, and we will tell you plainly whether the run makes sense for the car you have.",
      ],
    },
    {
      type: "figure",
      src: "/images/photos/flatbed-lake-mountains.webp",
      alt: "A flatbed on the road with mountains behind it",
      caption:
        "Long runs south of the Point are planned around the vehicle and the destination.",
    },
    { type: "h2", text: "Questions we get on the phone" },
    {
      type: "faq",
      items: [
        {
          q: "Can you move a car that will not start?",
          a: "Yes. Tell us where it is parked, whether the wheels turn freely and whether the steering locks. That is usually enough to plan the load.",
        },
        {
          q: "Do you handle luxury and electric vehicles?",
          a: "Yes. Everything we carry rides on a flatbed with the wheels strapped. For an electric car, tell us the model and whether it will go into tow mode. If it will not, we plan the load differently.",
        },
        {
          q: "What happens after an accident?",
          a: "Once the immediate emergency is handled, call us. Where the vehicle goes is your choice: a repair shop, a dealership you trust or storage until you have decided. We confirm the destination before the car moves and photograph it before loading so you have a record of its condition.",
        },
        {
          q: "Do you work at night?",
          a: "Yes. Calls are answered day and night, every day of the year, including holidays. Call and we will confirm what we can do for the specific job.",
        },
      ],
    },
  ],
};
