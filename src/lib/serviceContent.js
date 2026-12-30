import { business } from "@/lib/business";
import { accidentContent } from "./accidentContent";

const PHONE = { text: business.phoneDisplay, href: business.phoneHref };

export const serviceContent = {
  "accident-recovery": accidentContent,

  "luxury-vintage": {
    title: "Luxury & Vintage Car Towing in Utah",
    metaTitle: "Luxury & Vintage Car Towing in Bluffdale & Draper, UT",
    metaDescription:
      "Flatbed transport for luxury, classic and collector cars along the I-15 corridor. Call (801) 900-3869 with the year, make and model and we will plan the load with you.",
    heroPhoto: "/images/photos/mustang-flatbed.webp",
    heroAlt: "Classic blue Mustang strapped to a flatbed tow truck",
    bodyPhoto: "/images/photos/vintage-car-flatbed.webp",
    bodyAlt: "Vintage car secured on a flatbed in front of a brick building",
    intro: [
      "A luxury car is not difficult to move because it is heavy. It is difficult because of the details: a front lip that sits four inches off the ground, wide wheels that do not fit a standard ramp, original paint that shows every strap mark, and trim that was never designed to be handled by someone in a hurry.",
      "We transport luxury, classic and collector cars by flatbed, strapped at the wheels and photographed before the truck moves. It is the same approach for a restored pickup and a modern performance car: plan the load, protect the car, and deliver it to the address you name.",
    ],
    servicesHeading: "What we move on the flatbed",
    services: [
      "Luxury and exotic cars, including low-clearance and wide-body models",
      "Classic, vintage and restored vehicles, whether or not they run",
      "European marques and specialist vehicles that need careful loading",
      "Dealership, auction and private-sale transport",
      "Multiple cars moved in one appointment by arrangement",
    ],
    notes: [
      {
        title: "What to tell us about the car",
        text: "Year, make, model, and anything that changes how it loads: ride height, splitters, wheel size, a flat tyre, no keys, or a vehicle that will not roll. For a classic, say whether the paint is single-stage or original, and whether there are parts that must not be used as a tie-down point.",
      },
      {
        title: "Loading without surprises",
        text: "We plan the ramps and the approach around the vehicle rather than forcing it on. If a car is too low for the standard angle, we use boards and a longer approach. We will tell you what we expect before we start, and if we think the safest option is different from what you asked for, we will say so.",
      },
    ],
    faqs: [
      {
        q: "Can you transport a car that does not run?",
        a: "Yes. Tell us whether the wheels turn freely and whether the steering locks. That is enough for us to plan the load and bring the right equipment.",
      },
      {
        q: "Do you move cars for dealerships and auctions?",
        a: "Yes. We regularly move dealer inventory and auction purchases between lots, shops and buyers. Call with the vehicle details and both addresses so the pickup is scheduled around the hours at each end.",
      },
      {
        q: "Will my classic be secure on the flatbed?",
        a: "It is strapped at the wheels, not hooked by a control arm or a bumper, and photographed before it moves. If anything looks different from how you described it, we call you before loading.",
      },
    ],
  },

  ev: {
    title: "EV & Hybrid Towing in Utah",
    metaTitle: "EV Towing in Bluffdale & Draper, UT",
    metaDescription:
      "Flatbed-only transport for electric and hybrid vehicles, including cars that will not enter tow mode or have lost all power. Call (801) 900-3869 with the model.",
    heroPhoto: "/images/photos/hummer-ev-flatbed.webp",
    heroAlt: "Dark GMC Hummer EV pickup secured on a flatbed tow truck at an EVgo charging station",
    bodyPhoto: "/images/photos/flatbed-lake-mountains.webp",
    bodyAlt: "Flatbed tow truck on the road with mountains behind it",
    intro: [
      "An electric car should not be towed with its wheels on the ground. Without power the motors cannot be isolated, the car will not roll freely, and dragging it can damage a drivetrain that costs more than the car is worth. Every EV we move goes on a flatbed, all four wheels off the road.",
      "We transport electric and hybrid vehicles along the I-15 corridor, including cars that have lost power, will not shift into tow mode, or have been damaged at a wheel. If the car is a [luxury or performance model](/services/luxury-vintage) with low clearance or wide wheels, tell us as well so we bring the right ramps. Tell us the model and what the car is doing, and we will tell you how we plan to load it.",
    ],
    servicesHeading: "What EV towing covers",
    services: [
      "Electric and plug-in hybrid vehicles on a flatbed, always",
      "Cars with a dead battery that cannot enter tow mode",
      "Vehicles with damaged wheels, tyres or suspension after debris or a pothole",
      "Pickups from home, a workplace car park or a charging station",
      "Delivery to a dealership, body shop or charging-capable address",
    ],
    notes: [
      {
        title: "What to tell dispatch about an EV",
        text: "Give us the year, make and model, say whether the car still has power, whether it will go into tow mode, and where it is parked. If the battery is flat it cannot be put into tow mode, and that changes how we load it. Do not leave the car in a spot the truck cannot reach.",
      },
      {
        title: "Charging is not a repair",
        text: "We move vehicles; we do not diagnose high-voltage faults. If the car will not charge and you do not know why, the destination should be a dealer or an EV specialist rather than a charger.",
      },
    ],
    faqs: [
      {
        q: "Can you flatbed tow my Tesla in Draper?",
        a: "Yes. Call with the year, model, pickup location and destination, and tell us if the vehicle has lost power or will not go into tow mode.",
      },
      {
        q: "My EV's battery is completely dead. Can it still be towed?",
        a: "Yes, as a non-rolling vehicle. Tow mode is unavailable without power, so tell dispatch up front and describe where the car is sitting so we can plan the approach.",
      },
      {
        q: "Can my EV be towed with the wheels on the ground?",
        a: "Not by us. Electric drivetrains are not designed to spin without power, so every EV we move goes on a flatbed with all four wheels off the road.",
      },
    ],
  },

  commercial: {
    title: "Commercial Fleet & Long-Distance Towing in Utah",
    metaTitle: "Commercial Fleet & Long-Distance Towing in Utah",
    metaDescription:
      "Scheduled fleet moves and long-distance vehicle transport for businesses in northern Utah. Call (801) 900-3869 with the vehicle type and both addresses.",
    heroPhoto: "/images/photos/container-delivery-flatbed.webp",
    heroAlt: "White container delivery truck secured on a flatbed tow truck",
    bodyPhoto: "/images/photos/fleet-yard-flatbeds.webp",
    bodyAlt: "Several vehicles loaded on flatbeds in a commercial lot",
    intro: [
      "When a work vehicle is down, the cost is not just the tow. It is the crew standing around and the jobs that do not get run. Fleets need a dispatcher who answers, a driver who arrives when scheduled, and paperwork that survives an audit.",
      "We move pickups, vans, box trucks and specialty vehicles for businesses along the I-15 corridor and beyond, including scheduled moves between sites, dealerships and service shops, plus long-distance transport to other parts of Utah and neighbouring states.",
    ],
    servicesHeading: "What fleet and long-distance work includes",
    services: [
      "Scheduled transport of work trucks, vans and commercial vehicles between sites",
      "Long-distance vehicle moves to dealerships, upfitters and specialty shops",
      "Recovery of a fleet vehicle that has broken down on the road",
      "Multiple-vehicle moves coordinated as a single appointment",
      "Documentation and invoicing suitable for internal records and accounting",
    ],
    notes: [
      {
        title: "Scheduling around your operation",
        text: "Give us a window rather than a guess. If the vehicle has to be at a shop when it opens, say so and we will plan the pickup around it. If the timing slips, you hear it from us rather than discovering it at the other end.",
      },
      {
        title: "Long distance, one vehicle at a time",
        text: "For a long-distance quote we need the year, make, model and both addresses, plus whether the vehicle rolls, steers and brakes, and any damage or access limits. We will not quote a distance-only price and then change it once the truck is on site.",
      },
    ],
    faqs: [
      {
        q: "Do you tow commercial fleet vehicles?",
        a: "Yes. Call with the vehicle type, pickup location and destination, and tell us whether you need immediate service or ongoing fleet support.",
      },
      {
        q: "What do you need to quote a long-distance tow?",
        a: "Year, make, model and both addresses, plus whether the vehicle rolls, steers and brakes, and any damage or access limits. Send those details and we will come back with the job and the timing.",
      },
      {
        q: "Can you handle several vehicles in one week?",
        a: "Yes. Fleet work is often scheduled as a batch. Give us the list with locations and deadlines and we will coordinate the moves as one plan rather than separate scrambles.",
      },
    ],
  },
  "roadside-assistance": {
    title: "Roadside Assistance Along the I-15 Corridor",
    metaTitle: "Roadside Assistance in Bluffdale, Draper & Spanish Fork, UT",
    metaDescription:
      "Roadside help along the I-15 corridor for cars that will not start, damaged wheels, lockouts and winch-outs. Call (801) 900-3869 day or night.",
    heroPhoto: "/images/photos/pickup-roadside.webp",
    heroAlt: "Pickup truck secured on a flatbed at the roadside",
    bodyPhoto: "/images/photos/winter-loading.webp",
    bodyAlt: "Operator in hi-vis loading a vehicle onto a flatbed",
    intro: [
      "Not every call is a collision. Some are quieter and just as urgent: a car that will not start in a driveway, a wheel that will not hold air, a key locked inside, or a vehicle sitting on a shoulder where it should not stay for long. We come out, look at the situation and move the car safely rather than leaving you to improvise.",
      "Roadside work runs the same corridor as everything else we do, between Draper and Spanish Fork, and the answer on the phone is honest. If a flatbed is the right tool, we send one. If the car can be released, freed or started and driven, we will tell you that too instead of selling a tow you do not need.",
    ],
    servicesHeading: "What roadside calls we take",
    services: [
      "Cars that will not start, including battery and ignition faults",
      "Wheel and tyre damage that makes the car unsafe to drive",
      "Lockouts and key problems at home, work or a car park",
      "Winch-outs from a shoulder, verge or shallow ditch",
      "Vehicles that need moving off a road before a repair can be arranged",
    ],
    notes: [
      {
        title: "What to tell us on the call",
        text: "Where the car is, what it is doing, and whether the wheels turn freely and the steering unlocks. If it is on a shoulder, tell us which side and whether there is room to work. That is usually enough to know what we need to bring.",
      },
      {
        title: "Safety first, always",
        text: "If the car is in a live lane, stay out of it and call us from behind a barrier. We will talk you through what to do while the truck is on its way, and we will tell you if the police or highway patrol need to be involved first.",
      },
    ],
    faqs: [
      {
        q: "My car will not start. Can you help?",
        a: "Yes. Tell us where it is parked, whether the lights come on and whether the wheels and steering are free. We will either get it moving or bring a flatbed, depending on what is actually wrong.",
      },
      {
        q: "Can you get a car out of a ditch or off a shoulder?",
        a: "Yes, in most cases. Tell us how far off the road it is, what the ground is like and whether any bodywork is already damaged. That tells us whether a straight winch-out is safe or the car needs a different approach.",
      },
      {
        q: "Do you come out at night?",
        a: "Yes. Calls are answered day and night, every day of the year. A stranded car after dark is exactly the kind of call we expect, and we will confirm what we can do for the specific job.",
      },
    ],
  },

  transport: {
    title: "Transport, Intercity & Long Distance Towing in Utah",
    metaTitle: "Transport, Intercity & Long Distance Towing in Utah",
    metaDescription:
      "Long-distance, intercity and in-city flatbed transport for vehicles, equipment and specialty loads across Utah. Call (801) 900-3869 or send the transport form.",
    heroPhoto: "/images/photos/flatbed-lake-mountains.webp",
    heroAlt: "White flatbed tow truck on the highway with mountains behind it",
    bodyPhoto: "/images/photos/flatbed-mountains.webp",
    bodyAlt: "Service Towing Utah flatbed truck on a mountain road",
    intro: [
      "Not every transport is an emergency. Sometimes a vehicle needs to get from a dealership in Draper to a buyer two counties away, a [work truck has to move between two yards](/services/commercial), or a piece of equipment needs a flatbed from one end of the valley to the other. That is where our long-distance and intercity transport service comes in.",
      "We plan the load around what is actually moving: weight, dimensions, whether it rolls or runs, and how much room we will have at pickup and delivery. Then we quote the run and schedule it. In-city, across the Wasatch Front, or on a long haul across Utah and into neighbouring states, the approach is the same: one dispatcher, one plan, and a driver who confirms before the truck moves.",
      "If you are not sure whether your load fits a flatbed, send the short form at the top of this page or call. Tell us what it is, roughly how much it weighs and where it is going, and we will tell you plainly whether we can move it.",
    ],
    servicesHeading: "What our transport service covers",
    services: [
      "Cars, trucks, vans and SUVs moving in-city, between cities or out of state",
      "Fleet vehicles between yards, dealerships, upfitters and repair shops",
      "Classic, luxury and electric vehicles on a flatbed, never towed on their wheels",
      "Equipment, machinery and specialty loads that fit safely on a flatbed",
      "Auction and private-sale vehicles with photo documentation before loading",
      "Long-haul runs quoted by distance and planned around pickup and delivery access",
    ],
    notes: [
      {
        title: "What to tell us for a transport quote",
        text: "The more you can tell us up front, the firmer the quote. For a vehicle: year, make, model, whether it runs, rolls, steers and brakes, and any damage or modifications. For equipment or cargo: dimensions, approximate weight, lifting or loading points, and whether it is crated. For any load: pickup and drop-off addresses, access limits such as low branches, steep driveways or tight gates, and when it is ready.",
      },
      {
        title: "How distance and timing work",
        text: "In-city and intercity moves can often be scheduled the same day or next day. Long-haul runs are planned around the route and the hours at both ends. We quote the job as described; if the load is different when we arrive, we call before changing anything. If you only know one address or a rough distance, send that — we can work the rest out on the phone.",
      },
      {
        title: "Vehicle care on long runs",
        text: "Every vehicle is strapped at the wheels, photographed before it leaves and checked at delivery. For long-distance work we plan stops and overnight storage when needed; storage terms, access and handoff requirements are confirmed before the trip is booked.",
      },
    ],
    faqs: [
      {
        q: "Do you transport vehicles long distance in Utah?",
        a: "Yes. We handle in-city, intercity and long-haul vehicle transport across Utah and into neighbouring states. Send the load, pickup and drop-off or the approximate distance, and we will come back with a plan and quote.",
      },
      {
        q: "What can you haul besides vehicles?",
        a: "We can move equipment, machinery and specialty loads that fit safely on a flatbed. Tell us the dimensions, approximate weight and how it is loaded. If it is not a good fit for our trucks, we will say so instead of guessing.",
      },
      {
        q: "How much weight can a flatbed haul?",
        a: "Weight matters, but so do dimensions and how the load is secured. Send the approximate weight and size and we will confirm the right truck and equipment before you book.",
      },
      {
        q: "Can you move a vehicle that does not run?",
        a: "Yes. Tell us whether the wheels roll, whether it steers and whether the brakes hold, plus any damage or access limits. That is usually enough to plan the load.",
      },
      {
        q: "Do you charge by the mile?",
        a: "We quote the job based on the distance, the load, access at both ends and timing. We will not give a distance-only price and then change it once the truck is on site.",
      },
      {
        q: "How far ahead should I book long-distance transport?",
        a: "Local and intercity moves can often be arranged quickly. Long-haul runs are best booked a few days ahead so the route and delivery window can be planned. Call for urgent availability.",
      },
    ],
  },
};

export function getServiceContent(slug) {
  return serviceContent[slug] || null;
}

export const serviceRelated = {
  "accident-recovery": ["roadside-assistance", "luxury-vintage", "commercial"],
  "roadside-assistance": ["accident-recovery", "ev", "commercial"],
  "luxury-vintage": ["ev", "commercial", "transport"],
  ev: ["luxury-vintage", "roadside-assistance", "transport"],
  commercial: ["transport", "roadside-assistance", "accident-recovery"],
  transport: ["commercial", "luxury-vintage", "ev"],
};

// City pages that should be linked from each service page.
export const serviceCities = {
  "accident-recovery": ["bluffdale", "draper"],
  "roadside-assistance": ["bluffdale", "draper", "spanish-fork"],
  "luxury-vintage": ["draper", "bluffdale", "spanish-fork"],
  ev: ["draper", "bluffdale"],
  commercial: ["bluffdale", "spanish-fork"],
  transport: ["spanish-fork", "bluffdale"],
};

export { PHONE };
