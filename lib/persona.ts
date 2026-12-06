import { people } from "@/lib/data";

export type Person = (typeof people)[number];

export function findPerson(handle: string): Person | undefined {
  const h = handle.replace(/^@/, "").toLowerCase();
  return people.find((p) => p.handle?.toLowerCase() === h || p.id === h);
}

// Personas come only from curated data. Staker and Trader need wallets and are not computed.
export function personaOf(p: Person) {
  if (p.role === "builder") return { persona: "The Builder", line: `Shipped ${p.projects[0]} on Bittensor in 2026.` };
  if (p.role === "validator") return { persona: "The Validator", line: `${p.projects[0]} kept the network honest in 2026.` };
  if (p.role === "miner") return { persona: "The Miner", line: "Showed up every epoch." };
  if (p.role === "foundation") return { persona: "The Steward", line: "Shaped the protocol through its biggest year." };
  return { persona: "The Voice", line: "Told the story of Bittensor in 2026." };
}
