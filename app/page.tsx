import Screen from "@/components/Screen";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { network, subnets, validators, events, people, media, community, fmt, niceDate } from "@/lib/data";

const sections = ["intro","numbers","did-well","timeline","builders","validators","media","community"];

export default function Page() {
  const n = network.numbers;
  const maxCap = Math.max(...subnets.didWell.map((s) => s.cap));
  return (
    <main>
      <nav className="nav">{sections.map((s) => <a key={s} href={`#${s}`} aria-label={s} />)}</nav>

      <Screen id="intro" eyebrow="Bittensor Wrapped">
        <Reveal><h1 className="big">2026,<br /><span className="accent">on-chain.</span></h1></Reveal>
        <Reveal delay={0.2}><p className="sub">The year in Bittensor, one idea per screen. So far, as of {network.asOf}. Scroll.</p></Reveal>
      </Screen>

      <Screen id="numbers" eyebrow="The year in numbers">
        <Reveal><h2 className="h">A network of <span className="accent"><CountUp to={n.subnets} /></span> subnets.</h2></Reveal>
        <div className="grid">
          <Reveal><div className="card"><div className="k">TAO staked</div><div className="v"><CountUp to={n.taoStaked} /></div><p>{n.stakedPct}% of the {fmt(n.taoIssued)} TAO issued.</p></div></Reveal>
          <Reveal delay={0.1}><div className="card"><div className="k">Accounts</div><div className="v"><CountUp to={n.accounts} /></div><p>Wallets on the network.</p></div></Reveal>
          <Reveal delay={0.2}><div className="card"><div className="k">Emitted per day</div><div className="v"><CountUp to={n.emissionPerDay} suffix=" τ" /></div><p>Split across subnets, now up to {n.subnetLimit} of them.</p></div></Reveal>
          <Reveal delay={0.3}><div className="card"><div className="k">TAO price</div><div className="v">${n.taoPriceUsd}</div><p>Down {Math.abs(n.taoPriceChangePct)}% from ${n.taoPriceYearAgoUsd} a year ago.</p></div></Reveal>
        </div>
        <p className="sub">Source: Taostats, {network.asOf}. {network.note}</p>
      </Screen>

      <Screen id="did-well" eyebrow="Subnets that did well">
        <Reveal><h2 className="h">Ten that earned it.</h2></Reveal>
        <Reveal><p className="sub">{subnets.rule}</p></Reveal>
        <div className="grid">
          {subnets.didWell.map((s, i) => (
            <Reveal key={s.netuid} delay={i * 0.04}>
              <div className="card">
                <div className="k">SN{s.netuid} · #{i + 1}</div>
                <div className="v">{s.name}</div>
                <div className="bar" style={{ width: `${Math.max(6, (s.cap / maxCap) * 100)}%` }} />
                <p>{s.why}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Screen>

      <Screen id="timeline" eyebrow="Biggest updates">
        <Reveal><h2 className="h">The year, dated.</h2></Reveal>
        <div className="timeline">
          {events.map((e) => (
            <div className="ev" key={e.title}>
              <div className="d">{niceDate(e.date)}</div>
              <div>
                <b>{e.title}</b>
                <p>{e.summary}</p>
                <span className={`pill ${e.verified ? "ok" : ""}`}>{e.category}</span>
                {!e.verified && <span className="pill">single source</span>}
                <a href={e.source_url} target="_blank" rel="noreferrer">source ↗</a>
              </div>
            </div>
          ))}
        </div>
      </Screen>

      <Screen id="builders" eyebrow="Builders and founders">
        <Reveal><h2 className="h">The people behind the subnets.</h2></Reveal>
        <div className="grid">
          {people.map((p) => (
            <Reveal key={p.id}>
              <div className="card">
                <div className="k">{p.role}{p.netuids.length ? " · SN" + p.netuids.join(", SN") : ""}</div>
                <div className="v" style={{ fontSize: "1.5rem" }}>{p.name}</div>
                <p>{p.knownFor}</p>
                <p>{p.handle && <a href={`https://x.com/${p.handle}`} target="_blank" rel="noreferrer">@{p.handle}</a>} <a href={p.source_url} target="_blank" rel="noreferrer">source ↗</a></p>
              </div>
            </Reveal>
          ))}
        </div>
      </Screen>

      <Screen id="validators" eyebrow="Validators and miners">
        <Reveal><h2 className="h"><span className="accent">{validators.byStake[0].name}</span> leads with {validators.byStake[0].share}% of stake.</h2></Reveal>
        <div style={{ marginTop: "2rem", maxWidth: 640 }}>
          {validators.byStake.map((v) => (
            <div className="row" key={v.name}><span>{v.name}</span><span className="muted">{v.share}% · take {v.take}%</span></div>
          ))}
        </div>
        <p className="sub">Top miner this epoch: SN{validators.miners[0].netuid} UID {validators.miners[0].uid}, {validators.miners[0].taoPerDay} τ/day. {validators.minersNote}</p>
      </Screen>

      <Screen id="media" eyebrow="Interviews and media">
        <Reveal><h2 className="h">Worth your time.</h2></Reveal>
        <div className="grid">
          {media.map((m) => (
            <Reveal key={m.title}>
              <div className="card">
                <div className="k">{m.type} · {m.show}{m.date ? " · " + m.date : ""}</div>
                <div className="v" style={{ fontSize: "1.2rem" }}>{m.title}</div>
                <p>{m.why}</p>
                <p><a href={m.url} target="_blank" rel="noreferrer">open ↗</a></p>
              </div>
            </Reveal>
          ))}
        </div>
      </Screen>

      <Screen id="community" eyebrow="Community moments">
        <Reveal><h2 className="h">Where people met.</h2></Reveal>
        <div className="timeline">
          {community.map((c) => (
            <div className="ev" key={c.title}>
              <div className="d">{niceDate(c.date)}</div>
              <div><b>{c.title}</b><p>{c.location} — {c.summary}</p><a href={c.url} target="_blank" rel="noreferrer">link ↗</a></div>
            </div>
          ))}
        </div>
        <p className="sub">Personal cards come next.</p>
      </Screen>
    </main>
  );
}
