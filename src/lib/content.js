// Long-form page copy.
//
// Each article is a list of blocks rendered by `src/components/sections/LongForm.js`:
//   { type: "h2", text }                              section heading
//   { type: "h3", text }                              sub heading
//   { type: "p", segments: [ "text", { text, href } ] } paragraph, links inline
//   { type: "steps", items: [{ title, text }] }        numbered process
//   { type: "figure", src, alt, caption, href, label } image with optional link
//   { type: "faq", items: [{ q, a }] }                 question/answer pairs
//
// Segments are plain strings unless the segment is an object, which renders as a link.

const PHONE = { text: "(801) 900-3869", href: "tel:+18019003869" };

export { locationsArticle } from "./locationsContent";

export const servicesArticle = {
  intro: [
    {
      type: "p",
      segments: [
        "",
      ],
    },
    {
      type: "p",
      segments: [
        "Everything we do starts with the same decision: which piece of equipment is right for this vehicle and this location. A flatbed is not always the fastest option, and a wheel-lift wrecker is not always the gentlest. The sections below explain how we choose, so you know what to expect when a truck arrives.",
      ],
    },
  ],
  blocks: [
    {
      type: "figure",
      src: "/images/photos/sedan-street-flatbed.webp",
      alt: "White sedan secured on a Service Towing Utah flatbed in a residential street",
      caption: "A flatbed keeps all four wheels off the ground, which is what most modern vehicles want.",
    },
    { type: "h2", text: "Accident recovery and collision towing" },
    {
      type: "p",
      segments: [
        "A collision call is rarely just a tow. The vehicle may be blocking a lane, leaking fluid, or sitting at an angle that makes a straight pull unsafe. Our operators secure the scene first, then load. That means stabilising the vehicle, checking for hazards underneath, and choosing a loading direction that does not drag damaged suspension across the pavement.",
      ],
    },
    {
      type: "p",
      segments: [
        "We work alongside police, highway patrol and repair shops on these jobs, and we can take the vehicle to a body shop, a dealership, a storage lot or your home. If you are dealing with the aftermath of a crash and are not sure where the vehicle should go, say so on the call and we will talk through the options before we hook up. More on ",
        { text: "accident recovery", href: "/services/accident-recovery" },
        ".",
      ],
    },
    { type: "h2", text: "Flatbed transport for EVs, luxury and all-wheel drive" },
    {
      type: "p",
      segments: [
        "Flatbed is the default for anything that should not have its wheels on the road while it is being moved: electric vehicles, performance cars, AWD and 4WD vehicles, and anything with damaged running gear. All four wheels leave the ground, the deck is strapped at the tyres rather than the frame, and the load is checked before the truck pulls away.",
      ],
    },
    {
      type: "p",
      segments: [
        "EVs deserve a note of their own. They are heavier than their size suggests, their brakes behave differently when the battery is low, and they should never be towed with a wheel on the ground unless the manufacturer says so. We treat every EV as a flatbed job by default. For luxury and classic vehicles we add soft straps and take extra time on approach angles, because a low front lip and a steep driveway are a bad combination. See ",
        { text: "luxury and vintage transport", href: "/services/luxury-vintage" },
        ".",
      ],
    },
    { type: "h2", text: "Roadside assistance" },
    {
      type: "p",
      segments: [
        "Not every call needs a tow. A jump start, a tyre change or a lockout can get you moving again in minutes, and that is almost always the better outcome for you and for the vehicle. We carry the equipment for those jobs on the same trucks, so if the car turns out to be beyond help, we are already there with a flatbed.",
      ],
    },
    {
      type: "p",
      segments: [
        "Roadside work is where the middle of the night shows up most: commuters stranded after a late shift, drivers who hit something on the freeway, families with a car full of children and a flat tyre. We answer at 3 a.m. the same way we answer at 3 p.m. Details are on the ",
        { text: "roadside assistance page", href: "/services/roadside-assistance" },
        ".",
      ],
    },
    { type: "h2", text: "Commercial fleet and long-distance towing" },
    {
      type: "p",
      segments: [
        "Fleets need a different kind of reliability. A van that is late to a job costs money whether or not the tow itself is quick, so fleet work is about scheduling as much as equipment. We move box trucks, sprinters, work vans and pickups, and we can coordinate several vehicles in one window instead of making the dispatcher chase separate calls.",
      ],
    },
    {
      type: "p",
      segments: [
        "Long-distance work covers anything outside the corridor: a vehicle bought at auction in another county, a project truck that has to reach a site, a car moving between family members. Those are quoted by distance and planned in advance where possible. ",
        { text: "Commercial fleet towing", href: "/services/commercial" },
        " has the detail, and ",
        { text: "contact", href: "/contact" },
        " is the place to send a list of vehicles.",
      ],
    },
    {
      type: "figure",
      src: "/images/photos/box-truck-flatbed.webp",
      alt: "White box truck loaded onto a Service Towing Utah flatbed",
      caption: "Commercial vehicles are measured and loaded by weight and wheelbase, not by guesswork.",
    },
    { type: "h2", text: "How we protect the vehicle in transit" },
    {
      type: "p",
      segments: [
        "Every vehicle is strapped at the wheels with ratchet straps, not hooked through a frame rail, and it is photographed before it moves. On flatbeds the deck is checked for debris, the ramps are aligned, and the load is re-checked after the first few hundred metres. On wheel-lift jobs the vehicle is lifted with the tow dolly and secured with safety chains in addition to the primary hold.",
      ],
    },
    {
      type: "p",
      segments: [
        "That routine is not paperwork for its own sake. It is the reason we can tell you, weeks later, exactly what condition a vehicle was in when it left the shoulder, and it is why we ask for permission before moving anything that looks already damaged.",
      ],
    },
    { type: "h2", text: "Which service do you need?" },
    {
      type: "p",
      segments: [
        "If you can drive the vehicle, you probably need roadside help rather than a tow. If it rolls but should not be driven, a flatbed is the safe default. If it is blocking a lane after a collision, say \"accident\" on the call so we send the right truck and the right equipment. And if you are moving several vehicles, or one vehicle a long way, tell us the whole job at once so it can be planned instead of pieced together.",
      ],
    },
    {
      type: "p",
      segments: [
        "Still not sure? Call ",
        PHONE,
        " and describe what happened. We are always ready to help",
      ],
    },
    { type: "h2", text: "Common questions" },
    {
      type: "faq",
      items: [
        {
          q: "Can you tow an AWD or 4WD vehicle with two wheels on the ground?",
          a: "No, unless the manufacturer explicitly allows it. All-wheel-drive systems can be damaged by spinning one axle at speed, so we flatbed AWD and 4WD vehicles by default.",
        },
        {
          q: "Do you handle vehicles that will not roll?",
          a: "Yes. Winching a locked or non-running vehicle onto the deck is routine. It takes longer than a rolling load, so tell us when you call so the arrival window is realistic.",
        },
        {
          q: "Can you pick up a vehicle I bought from an auction?",
          a: "Yes, including long-distance moves. Send the pickup location, the vehicle details and the destination, and we will plan the run and confirm when it can happen.",
        },
        {
          q: "What do you need from me when you arrive?",
          a: "Access to the vehicle, the keys if it is a locked automatic, and a decision on where it is going. If someone else will meet the truck, tell us their name and number before we dispatch.",
        },
      ],
    },
  ],
};
