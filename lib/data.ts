import network from "@/data/network.json";
import subnets from "@/data/subnets.json";
import validators from "@/data/validators.json";
import events from "@/data/events.json";
import people from "@/data/people.json";
import media from "@/data/media.json";
import community from "@/data/community.json";

export { network, subnets, validators, events, people, media, community };

export const fmt = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));
export const compact = (n: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const niceDate = (d: string) => {
  const [, m, day] = d.split("-");
  return `${MONTHS[+m - 1]}${day ? " " + +day : ""}`;
};
