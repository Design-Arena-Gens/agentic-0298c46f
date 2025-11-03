type Dialogue = {
  speaker: string;
  aside?: string;
  line: string;
};

type Scene = {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  dialogues: Dialogue[];
  watchers?: { title: string; quotes: string[] };
  kicker?: string;
};

const scenes: Scene[] = [
  {
    id: "scene-1",
    title: "Scene 1: The Trap Is Sprung",
    subtitle:
      "Hinata weaponizes a casual promise with all the precision of a Hyūga strike.",
    gradient: "from-orange-200 via-amber-100 to-rose-200",
    dialogues: [
      {
        speaker: "Naruto",
        aside: "(panicking internally)",
        line: "Oh no. Oh no. That’s a binding contract in girl language.",
      },
      {
        speaker: "Hinata",
        aside: "(sweet smile that hides danger)",
        line: "So… you’ll do anything, right?",
      },
      {
        speaker: "Naruto",
        line: "Uh— I mean— anything anything? Or like— anything as in… homework-related anything?",
      },
      {
        speaker: "Hinata",
        line: "You didn’t specify.",
      },
      {
        speaker: "Narrator",
        line: "This is the exact moment Naruto Uzumaki invented fight-or-flight-or-fluster.",
      },
    ],
    watchers: {
      title: "Fine Print",
      quotes: [
        "Clause 7a: 'Anything' includes situations of terminal adorableness.",
        "Clause 11: Smiling kunoichi may be harboring edge cases.",
      ],
    },
  },
  {
    id: "scene-2",
    title: "Scene 2: The “Favor”",
    subtitle:
      "The peanut gallery files in like it’s the Chūnin Exams gossip finals.",
    gradient: "from-blue-100 via-indigo-100 to-purple-200",
    dialogues: [
      {
        speaker: "Kiba",
        line: "Yo, she’s finally cashing in that debt. Man’s doomed.",
      },
      {
        speaker: "Shino",
        aside: "Observation",
        line: "Naruto’s social naivety is about to cost him his dignity.",
      },
      {
        speaker: "Kiba",
        line: "You mean his freedom.",
      },
      {
        speaker: "Hinata",
        line: "Okay Naruto, here’s what I want.",
      },
      {
        speaker: "Naruto",
        line: "Oh boy.",
      },
      {
        speaker: "Hinata",
        line: "Pretend to be my boyfriend for a week.",
      },
      {
        speaker: "Naruto",
        line: "Wha—WHAT?! WHY?!",
      },
      {
        speaker: "Hinata",
        line: "Ino won’t stop teasing me about not having a boyfriend.",
      },
      {
        speaker: "Naruto",
        line: "So I’m just— what— your decoy?",
      },
      {
        speaker: "Hinata",
        line: "No. My promise-fulfillment partner.",
      },
      {
        speaker: "Naruto",
        line: "...That sounds legally terrifying.",
      },
    ],
    watchers: {
      title: "Hallway Peanut Gallery",
      quotes: [
        "Sai (whispering): \"We should draft a contract for the contract.\"",
        "Ino (texting): \"Tell her to shoot for two weeks. Always counteroffer.\"",
      ],
    },
    kicker: "Somewhere in the distance, Iruka sneezes—clearly the universe sensing impending paperwork.",
  },
  {
    id: "scene-3",
    title: "Scene 3: The Chaos Multiplier",
    subtitle:
      "Day one of the fauxmance and Konoha treats it like breaking news.",
    gradient: "from-teal-100 via-emerald-100 to-sky-200",
    dialogues: [
      {
        speaker: "Sakura",
        line: "If he survives this, I might finally trust him with a group project.",
      },
      {
        speaker: "Choji",
        line: "I already placed bets on whether he forgets the anniversary in under 24 hours.",
      },
      {
        speaker: "Naruto",
        aside: "(attempting swagger, failing spectacularly)",
        line: "Babe, should we, uh, synchronize our mission calendars or something?",
      },
      {
        speaker: "Hinata",
        line: "First lesson: you don’t call it a mission calendar.",
      },
      {
        speaker: "Shikamaru",
        line: "This is the most troublesome social experiment I’ve ever seen.",
      },
      {
        speaker: "Tenten",
        line: "Relax. Worst-case scenario, we forge a breakup treaty.",
      },
      {
        speaker: "Narrator",
        line: "And thus began a week of decoy dates, synchronized blushing, and Naruto learning the lethal power of Hinata’s gentle threat technique.",
      },
    ],
    watchers: {
      title: "Rumor Mill Log",
      quotes: [
        "Update 1: Kiba spotted them at Ichiraku, rating the hand-hold an 8/10.",
        "Update 2: Neji allegedly called a clan meeting to discuss 'operational security.'",
        "Update 3: Ino ordered matching scarves—because branding matters.",
      ],
    },
    kicker:
      "By week’s end, Naruto wasn’t sure if he’d been pranked or promoted. Hinata knew the answer and kept smiling.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_45%),radial-gradient(circle_at_bottom,_rgba(244,114,182,0.12),_transparent_50%)]" />
      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-24 sm:px-10 lg:px-12">
        <header className="space-y-6 text-center sm:text-left">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
            Classified Gossip Dossier
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Operation Promise-Fulfillment
          </h1>
          <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
            Three escalating scenes, one accidental boyfriend contract, and a
            chorus of teammates who definitely should be on missions but
            absolutely are not.
          </p>
        </header>

        <section className="space-y-16">
          {scenes.map((scene) => (
            <article
              key={scene.id}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.8)] backdrop-blur"
            >
              <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${scene.gradient} opacity-70`}
              />
              <div className="flex flex-col gap-10 p-8 sm:p-12">
                <header className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80">
                    {scene.title}
                  </span>
                  <p className="text-lg text-slate-800/80 drop-shadow-sm sm:text-xl">
                    {scene.subtitle}
                  </p>
                </header>

                <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                  <div className="space-y-6">
                    {scene.dialogues.map((dialogue, idx) => (
                      <div
                        key={`${scene.id}-${idx}`}
                        className="rounded-2xl bg-white/70 p-5 text-slate-900 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.9)]"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                          <span className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                            {dialogue.speaker}
                          </span>
                          {dialogue.aside && (
                            <span className="text-xs font-medium text-slate-500">
                              {dialogue.aside}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-base leading-relaxed text-slate-800">
                          {dialogue.line}
                        </p>
                      </div>
                    ))}
                  </div>

                  {(scene.watchers || scene.kicker) && (
                    <aside className="space-y-6 rounded-2xl border border-white/40 bg-white/40 p-6 text-slate-900 shadow-[0_20px_40px_-35px_rgba(15,23,42,0.8)]">
                      {scene.watchers && (
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                            {scene.watchers.title}
                          </h3>
                          <ul className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                            {scene.watchers.quotes.map((quote, quoteIdx) => (
                              <li key={`${scene.id}-quote-${quoteIdx}`}>
                                “{quote}”
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {scene.kicker && (
                        <p className="rounded-xl bg-white/70 p-4 text-sm font-medium text-slate-700">
                          {scene.kicker}
                        </p>
                      )}
                    </aside>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-300 backdrop-blur">
          <p>
            Terms &amp; conditions apply. Promises may mutate into fauxmances
            without prior notice. Consult your clan elder before entering any
            agreements with Hinata Hyūga.
          </p>
        </footer>
      </div>
    </main>
  );
}
