// City page content, derived from the two client briefs
// (Bluffdale marketing guide + agency playbook). Keep claims inside those briefs:
// no arrival promises, no pricing, no "network of providers", no branch locations.

export const cityContent = {
  bluffdale: {
    title: "Accident Recovery & Towing in Bluffdale, Utah",
    intro: [
      "Bluffdale is where a large share of our work happens. An accident on I-15 between the Point of the Mountain and Lehi is a run we make constantly, so the approach is familiar before the truck is close: which shoulder leaves room, which exit keeps the car out of traffic and how to load without putting anyone nearer the lanes than necessary.",
      "That matters most in the first minutes after a collision: getting the vehicle off the shoulder before it becomes a second accident, and getting you a clear answer about where it goes next.",
    ],
    photo: "/images/photos/flatbed-job-site.webp",
    photoAlt: "Service Towing Utah flatbed parked at a job site in the south valley",
    relatedServices: [
      "accident-recovery",
      "roadside-assistance",
      "ev",
      "luxury-vintage",
      "commercial",
      "transport",
    ],
    servicesHeading: "What we handle in Bluffdale",
    services: [
      "Accident and emergency towing, including winch-outs and vehicle recovery",
      "Luxury, EV and AWD transport on a flatbed",
      "roadside assistance and jump starts",
      "Commercial fleet and long-distance transport",
    ],
    notes: [
      {
        title: "Debris on I-15 between Bluffdale and Lehi",
        text: "Road debris damaged tires and wheels on several vehicles in one stretch of the interstate. Our driver picked up one of the affected cars and moved it to the shop the owner chose.",
      },
    ],
    faqs: [
      {
        q: "Do you answer calls in Bluffdale at night?",
        a: "Yes. Dispatch answers day and night, and overnight calls are handled by the same drivers who cover the corridor during the day, so you are speaking with someone who knows the road you are stuck on.",
      },
      {
        q: "Can you tow a car that is stuck in Park?",
        a: "Call with the year, make, model and the conditions at the pickup. Dispatch confirms the equipment needed and whether we can complete that pickup.",
      },
      {
        q: "Where will my car go after an accident?",
        a: "Wherever you want it to go. A repair shop, a dealership you trust, or storage until you have decided. We confirm the destination with you before the vehicle moves, and the car is photographed before loading so you have a record of its condition.",
      },
    ],
  },

  draper: {
    title: "Luxury, EV & Accident Towing in Draper, Utah",
    intro: [
      "Draper is our busiest neighbouring market, and most of that work is a specific kind of vehicle: electric, all-wheel drive, lowered, or simply too valuable to drag onto a wheel-lift.",
      "Every one of those goes on a flatbed. We strap at the wheels and photograph the vehicle before it moves, so the condition of a car is documented the same way whether it is headed to a dealership on State Street or a body shop across the valley.",
    ],
    photo: "/images/photos/tesla-flatbed.webp",
    photoAlt: "Red Tesla loaded on a flatbed tow truck with green straps",
    relatedServices: ["luxury-vintage", "ev", "accident-recovery", "roadside-assistance"],
    servicesHeading: "What we handle in Draper",
    services: [
      "Luxury and EV flatbed towing",
      "Dealership transport and vehicle deliveries",
      "Accident recovery on I-15 and local roads",
      "Roadside assistance when the vehicle can be released safely",
    ],
    notes: [
      {
        title: "A 2023 Tesla Model 3 with a tire issue on I-15",
        text: "The owner was at work and could not leave. We arranged remote authorization, picked the car up where it had stopped and delivered it to the address they chose in Draper.",
      },
    ],
    faqs: [
      {
        q: "Can you flatbed tow my Tesla in Draper?",
        a: "Yes. Call with the year, model, pickup location and destination, and tell us whether the vehicle has lost power or will not go into tow mode so dispatch plans the loading correctly.",
      },
      {
        q: "Can you pick up my car while I am at work?",
        a: "Yes, with your authorization and an agreed key handoff. We can collect the vehicle and confirm delivery to the shop or dealership you name.",
      },
      {
        q: "Do you deliver vehicles to dealerships?",
        a: "We do. Dealership transport is a regular part of the Draper work, including after-hours drop-offs where the receiving location has a plan for the keys.",
      },
    ],
  },

  "spanish-fork": {
    title: "Luxury, Classic & Long-Distance Towing in Spanish Fork, Utah",
    intro: [
      "Moving a restored pickup to a new owner, or sending a performance car to a specialist in Salt Lake City? Tell us where it is going, whether it rolls, and what makes loading it different. We will review access, clearance and timing with you before pickup.",
      "Spanish Fork work is planned rather than dispatched in a hurry. These jobs are scheduled around the vehicle, the access at both ends and the destination, so the run is built for the car rather than squeezed into a day.",
    ],
    photo: "/images/photos/vintage-truck-flatbed.webp",
    photoAlt: "Restored vintage truck secured on a Service Towing Utah flatbed",
    relatedServices: ["transport", "luxury-vintage", "ev"],
    servicesHeading: "What we take on in Spanish Fork",
    services: [
      "High-end vehicles: luxury, exotic, performance and premium EV",
      "Classic and collector cars, including restored cars and vintage pickups",
      "Long-distance towing to dealerships and specialty shops",
    ],
    notes: [
      {
        title: "An Audi RS Q8 from Mapleton to a European specialist",
        text: "The car was collected in Mapleton and transported to a European specialist in Pleasant Grove, with the destination and timing agreed before the truck moved.",
      },
    ],
    faqs: [
      {
        q: "What do you need to quote a long-distance tow?",
        a: "Send the year, make, model and both addresses, and say whether the vehicle rolls, steers and brakes, plus any damage or access limits at either end.",
      },
      {
        q: "Do you tow classic cars that do not run?",
        a: "Yes. Tell us whether the car rolls and steers, and whether the brakes hold, so we can plan the winch and the loading angle before we arrive.",
      },
      {
        q: "Can you help with a roadside problem in Spanish Fork?",
        a: "Yes. Call us and we will come out and take care of it, whether the car will not start, a wheel will not hold air, or the vehicle needs winching off a shoulder. If the smarter plan for that car is a planned move to a specialist, we will explain both options and arrange whichever you prefer.",
      },
    ],
  },
};

export function getCityContent(slug) {
  return cityContent[slug] || null;
}
