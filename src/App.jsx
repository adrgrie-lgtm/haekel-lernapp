import React, { useEffect, useState } from "react";

// ---------- Kursdaten ----------
const LESSONS = [
  {
    id: "material",
    icon: "🧶",
    title: "Lektion 1 · Material & Fadenhaltung",
    duration: "ca. 10 Min",
    video: "hQndowLufD4",
    intro: "Bevor die erste Masche kommt: Das richtige Material und wie du Faden und Nadel hältst.",
    steps: [
      "Häkelnadel: Für den Anfang ideal ist eine 4–5 mm-Nadel (Aluminium oder Bambus).",
      "Garn: Nimm ein glattes, hellfarbenes Baumwoll- oder Acrylgarn in Stärke 4 (für Nadel 4–5 mm). Kein Flauschgarn – da sieht man die Maschen nicht.",
      "Zusätzlich: Schere und eine Wollnadel zum Vernähen.",
      "Fadenhaltung: Der Faden läuft über deine linke Hand (bei Rechtshändern) und wird mit dem Zeigefinger gespannt. Die Nadel hältst du wie einen Stift – nicht zu fest zupacken!",
      "Übe erst mal nur das Halten: Faden umspannen, Nadel locker führen. Es fühlt sich anfangs für jeden komisch an.",
    ],
    tip: "Linkshänder: Alles funktioniert spiegelverkehrt – such bei YouTube einfach zusätzlich nach 'Linkshänder'. Die Maschen sehen am Ende identisch aus.",
    practice: "Faden 5× um die Hand legen und wieder abnehmen, bis es sich bequem anfühlt.",
  },
  {
    id: "luftmasche",
    icon: "⛓️",
    title: "Lektion 2 · Anfangsknoten & Luftmaschen",
    duration: "ca. 15 Min",
    video: "yuvB_9ZgeTg",
    intro: "Die Luftmasche (Abkürzung: LM) ist das Fundament fast jeder Häkelarbeit. Mit ihr startest du jedes Projekt.",
    steps: [
      "Anfangsknoten: Lege eine Schlinge um die Nadel, ziehe den Faden durch und festige sie sanft – nicht zu fest!",
      "Faden mit der Nadel von hinten nach vorn umfassen und durch die Schlinge auf der Nadel ziehen: das ist deine erste Luftmasche.",
      "Wiederhole das: Jedes Umschließen + Durchziehen = 1 LM.",
      "Zähle die Maschen mit! Wichtig: Der Anfangsknoten zählt NICHT als Luftmasche.",
      "Ziel: Eine gleichmäßige Kette aus 20 Luftmaschen. Nichts weiter – nur die Kette, evtl. mehrmals üben.",
    ],
    tip: "Wenn die Kette zu fest wird: bewusst lockerer häkeln, die Hand spannt den Faden, nicht die Nadel.",
    practice: "Häkle 3 Luftmaschenketten à 20 LM. Sie sollten alle gleich locker und gleich groß sein.",
  },
  {
    id: "feste-masche",
    icon: "📌",
    title: "Lektion 3 · Die feste Masche (fM)",
    duration: "ca. 20 Min",
    video: "werv1SJgBvo",
    intro: "Die feste Masche (fM) ist die kompakte Allzweckmasche – der Grundbaustein für Amigurumi und alles Strapazierfähige.",
    steps: [
      "Beginne mit einer Kette aus 11 LM.",
      "Steche mit der Nadel in die 2. Luftmasche von der Nadel aus ein.",
      "Hole den Faden durch diese Masche: jetzt hast du 2 Schlingen auf der Nadel.",
      "Umschlinge den Faden und ziehe ihn durch BEIDE Schlingen. Fertig: 1 feste Masche!",
      "Arbeite so alle Luftmaschen entlang, bis du am Ende der Reihe bist (10 fM).",
      "Reihen wenden: Häkle 1 Wendeluftmasche (WLM), drehe die Arbeit um und steche in die erste feste Masche der letzten Reihe. So gehst du Reihe für Reihe zurück.",
    ],
    tip: "Am Zeilenanfang immer einmal richtig zählen – nichts ist frustrierender, als am Ende der Reihe eine Masche zu verlieren.",
    practice: "Häkle ein kleines Quadrat aus festen Maschen: 10 Reihen à 10 Maschen. Das wird später dein erster Topflappen!",
  },
  {
    id: "staebchen",
    icon: "🪡",
    title: "Lektion 4 · Halbe Stäbchen & Stäbchen (hStb / Stb)",
    duration: "ca. 20 Min",
    video: "Y-r-dQAfWho",
    intro: "Stäbchen sind höher als feste Maschen und lassen dich schnell große Flächen häkeln – ideal für Decken, Tücher und Untersetzer.",
    steps: [
      "Halbes Stäbchen (hStb): Häkle 2 WLM, stich in die Masche ein, hole den Faden: 2 Schlingen auf der Nadel. Umschlinge und ziehe durch beide Schlingen auf einmal.",
      "Ganzes Stäbchen (Stb): Häkle 3 WLM. Umschließe die Nadel einmal VOR dem Einstechen (das nennt man Umschlag).",
      "Stich in die Masche, hole den Faden: 3 Schlingen auf der Nadel.",
      "Ziehe durch die ersten 2 Schlingen: 2 Schlingen übrig.",
      "Umschließe nochmal und ziehe durch die letzten 2 Schlingen: fertig ist das Stäbchen!",
      "Wichtig: Die 3 WLM am Reihenanfang zählen als erstes Stäbchen der Reihe.",
    ],
    tip: "Stäbchen drehen die Arbeit gern – nicht schlimm, das legt sich nach 2–3 Reihen von selbst.",
    practice: "Vergleiche: Häkle 5 Reihen fM und daneben 5 Reihen Stb – du wirst den Höhenunterschied sofort sehen.",
  },
  {
    id: "magic-ring",
    icon: "⭕",
    title: "Lektion 5 · Magischer Ring & in Runden häkeln",
    duration: "ca. 20 Min",
    video: "jy4TDF4A8sg",
    intro: "Mit dem magischen Ring (Magic Ring) häkelst du in Runden – so entstehen Figuren (Amigurumi), Mützen und runde Untersetzer. Es ist der wichtigste Trick für 3D-Häkelwerk.",
    steps: [
      "Lege den Faden zweimal um zwei Finger, so dass eine doppelte Schlinge entsteht.",
      "Stich mit der Nadel durch die Schlinge und hole den Faden: eine kleine Masche, die den Ring schließt.",
      "Häkle jetzt 6 feste Maschen in die Schlinge hinein (nicht in einzelne Maschen, sondern rund um den Ring).",
      "Ziehe den kurzen Faden kräftig an: der Ring schließt sich komplett – keine Lücke in der Mitte!",
      "Danach häkelst du in Spiralrunden weiter: Runde 2 = jede Masche verdoppeln (12 Maschen). Markiere den Rundenanfang mit einem Maschenmarkierer oder einer Büroklammer.",
      "Runde 3: jede 2. Masche verdoppeln (18 Maschen). Je größer die Scheibe werden soll, desto öfter pro Runde zunehmen.",
    ],
    tip: "Wenn du den Magic Ring zu kompliziert findest, gibt es einen einfachen Trick als Alternative: 2 LM häkeln und 6 fM in die 2. LM – ergibt denselben Effekt (zwar mit kleiner Lücke, aber für den Start völlig okay).",
    practice: "Häkle eine kleine flache Scheibe: MR, 6 fM, dann 2 Runden zunehmen. Das ist die Basis für jede Amigurumi-Figur.",
  },
  {
    id: "projekt",
    icon: "🏆",
    title: "Lektion 6 · Dein erstes Projekt: Untersetzer",
    duration: "ca. 45–60 Min",
    video: "bV3cAM81uR0",
    intro: "Zeit für dein erstes echtes Projekt! Ein quadratischer Untersetzer aus Stäbchen – du kannst alles aus Lektion 1–4 direkt anwenden.",
    steps: [
      "Material: 1 Knäuel Baumwollgarn in Stärke 4, Häkelnadel 4–5 mm.",
      "Schlag 21 Luftmaschen an.",
      "Reihe 1: Häkle 3 Wendeluftmaschen (WLM) – diese zählen als dein erstes Stäbchen. Dann häkelst du 1 Stb in die 4. LM von der Nadel aus und in jede weitere LM: insgesamt 18 Stäbchen.",
      "Reihen 2–12: Jede Reihe beginnt mit 3 WLM (wieder das erste Stb), dann wendest du die Arbeit und häkelst 1 Stb in jedes Stäbchen der Reihe darunter.",
      "Nach Reihe 12: Faden abschneiden, ca. 10 cm stehen lassen, mit der Wollnadel durch die letzte Masche fädeln und festziehen.",
      "Fäden vernähen: Mit der Wollnadel die losen Enden quer durch einige Maschen auf der Rückseite arbeiten und abschneiden.",
    ],
    tip: "Läuft der Untersetzer schief? Das heißt meist, dass du am Reihenanfang/-ende eine Masche zu viel oder zu wenig gehäkelt hast. Zähl die Stäbchen in Reihe 1 und vergleiche mit der letzten Reihe.",
    practice: "Fertigstellen, fotografieren und stolz sein – das ist dein erstes selbstgehäkeltes Werk! 🎉",
  },
];

const LEXIKON = [
  ["LM", "Luftmasche", "Die Grundkette – so startet fast jedes Projekt."],
  ["WLM", "Wendeluftmasche", "1–3 LM am Reihenanfang, um die Arbeit zu wenden (Höhe der nächsten Masche)."],
  ["fM", "Feste Masche", "Die kompakte Grundmasche – klein und fest."],
  ["hStb", "Halbes Stäbchen", "Mittelgroße Masche, zwischen fM und Stb."],
  ["Stb", "Ganzes Stäbchen", "Hohe Masche für große Flächen – mit Umschlag vor dem Einstechen."],
  ["Kettm", "Kettmasche", "Die flachste Masche – zum Verbinden, Schließen von Runden oder für Kanten."],
  ["MR", "Magischer Ring / Magic Ring", "Starttechnik für Runden – schließt sich ohne Lücke."],
  ["M", "Masche(n)", "Generische Abkürzung in Anleitungen, z. B. 'in die M einstechen' oder '2 M zus.' für zusammen abhäkeln."],
  ["zun", "Zunahme", "2 Maschen in dieselbe Masche häkeln – so wird die Arbeit größer."],
  ["abn", "Abnahme", "2 Maschen zusammen abhäkeln – so wird die Arbeit kleiner."],
  ["Maschenmarkierer", "Hilfsmittel", "Markiert den Rundenanfang – lifesaver bei Spiralrunden."],
  ["Maschenprobe", "Kontrollstück", "10×10 cm häkeln und messen – ergibt deine persönliche Maschendichte."],
];

const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PL1ktUlxauGnxYSKVoCLZ4DRtc6aXb79hy";

// ---------- Hilfskomponenten ----------
function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm border border-orange-100 ${className}`}>{children}</div>
  );
}

function Pill({ children }) {
  return <span className="px-2 py-1 rounded-full bg-orange-50 text-orange-700 text-[11px] font-medium">{children}</span>;
}

function YouTube({ id }) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-neutral-900 shadow" style={{ aspectRatio: "16 / 9" }}>
      <iframe
        src={`https://www.youtube.com/embed/${id}?rel=0`}
        title="Video-Lektion"
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

// ---------- Haupt-App ----------
export default function App() {
  const [tab, setTab] = useState("kurs");
  const [openLesson, setOpenLesson] = useState(null);
  const [done, setDone] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("haekel-done") || "[]"));
    } catch {
      return new Set();
    }
  });
  const [counters, setCounters] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("haekel-counters") || '{\"reihen\":0,\"maschen\":0,\"projekt\":\"\"}');
    } catch {
      return { reihen: 0, maschen: 0, projekt: "" };
    }
  });

  useEffect(() => {
    try { localStorage.setItem("haekel-done", JSON.stringify([...done])); } catch {}
  }, [done]);
  useEffect(() => {
    try { localStorage.setItem("haekel-counters", JSON.stringify(counters)); } catch {}
  }, [counters]);

  const progress = Math.round((done.size / LESSONS.length) * 100);

  const toggleDone = (id) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  const bump = (key, delta) =>
    setCounters((c) => ({ ...c, [key]: Math.max(0, (c[key] || 0) + delta) }));

  return (
    <div className="min-h-screen bg-orange-50/40 text-neutral-800" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div className="mx-auto w-full max-w-md pb-24">

        {/* Kopf */}
        <header className="px-5 pt-6 pb-4 bg-white/80 backdrop-blur sticky top-0 z-10 border-b border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-neutral-900">🧶 Häkeln lernen</h1>
              <p className="text-xs text-neutral-500">Der Anfängerkurs – Schritt für Schritt zum ersten Projekt</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">{progress}%</div>
              <div className="text-[10px] text-neutral-400">{done.size} von {LESSONS.length} Lektionen</div>
            </div>
          </div>
          <div className="mt-2 h-2 rounded-full bg-orange-100 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-rose-400 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </header>

        {/* Tabs-Inhalt */}
        <main className="px-4 pt-4">
          {tab === "kurs" && (
            <div className="space-y-3">
              {openLesson === null ? (
                LESSONS.map((l) => (
                  <Card key={l.id} className="p-4">
                    <button className="w-full text-left" onClick={() => setOpenLesson(l.id)}>
                      <div className="flex items-start gap-3">
                        <div className={`text-2xl w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${done.has(l.id) ? "bg-emerald-50" : "bg-orange-50"}`}>
                          {done.has(l.id) ? "✅" : l.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-[15px] text-neutral-900">{l.title}</div>
                          <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{l.intro}</p>
                          <div className="mt-1.5 flex gap-2 items-center">
                            <Pill>⏱ {l.duration}</Pill>
                            <Pill>📹 Video</Pill>
                          </div>
                        </div>
                        <span className="text-neutral-300 text-lg mt-2">›</span>
                      </div>
                    </button>
                  </Card>
                ))
              ) : (
                (() => {
                  const l = LESSONS.find((x) => x.id === openLesson);
                  const idx = LESSONS.findIndex((x) => x.id === openLesson);
                  return (
                    <div className="space-y-4">
                      <button onClick={() => setOpenLesson(null)} className="text-sm text-orange-600 font-medium">‹ Alle Lektionen</button>
                      <Card className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="text-3xl">{l.icon}</div>
                          <div>
                            <h2 className="font-bold text-lg text-neutral-900">{l.title}</h2>
                            <Pill>⏱ {l.duration}</Pill>
                          </div>
                        </div>
                        <YouTube id={l.video} />
                        <p className="text-sm text-neutral-600 mt-3">{l.intro}</p>
                      </Card>

                      <Card className="p-4">
                        <h3 className="font-semibold text-sm mb-2 text-neutral-900">Schritt für Schritt</h3>
                        <ol className="space-y-2.5">
                          {l.steps.map((s, i) => (
                            <li key={i} className="flex gap-3 text-sm text-neutral-700">
                              <span className="shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ol>
                      </Card>

                      <Card className="p-4 bg-amber-50 border-amber-100">
                        <div className="text-sm font-semibold text-amber-800 mb-1">💡 Tipp</div>
                        <p className="text-sm text-amber-900/80">{l.tip}</p>
                      </Card>

                      <Card className="p-4">
                        <div className="text-sm font-semibold text-neutral-900 mb-1">🎯 Übung</div>
                        <p className="text-sm text-neutral-700">{l.practice}</p>
                      </Card>

                      <button
                        onClick={() => toggleDone(l.id)}
                        className={`w-full py-3.5 rounded-2xl font-semibold text-[15px] transition-colors ${done.has(l.id) ? "bg-emerald-500 text-white" : "bg-neutral-900 text-white"}`}
                      >
                        {done.has(l.id) ? "✓ Erledigt – weiter zur nächsten Lektion" : "Als erledigt markieren"}
                      </button>

                      {idx < LESSONS.length - 1 && (
                        <button
                          onClick={() => setOpenLesson(LESSONS[idx + 1].id)}
                          className="w-full py-3 rounded-2xl font-medium text-sm text-orange-700 bg-orange-100"
                        >
                          Nächste Lektion: {LESSONS[idx + 1].icon} {LESSONS[idx + 1].title.split("· ")[1]} ›
                        </button>
                      )}
                      {idx === LESSONS.length - 1 && done.has(l.id) && (
                        <div className="text-center py-6 text-4xl">🎉</div>
                      )}
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {tab === "zaehler" && (
            <div className="space-y-4">
              <Card className="p-4">
                <label className="text-xs font-medium text-neutral-500">Projektname</label>
                <input
                  className="w-full mt-1 px-3 py-2.5 rounded-xl border border-orange-100 text-sm"
                  placeholder="z. B. Untersetzer Lektion 6"
                  value={counters.projekt}
                  onChange={(e) => setCounters((c) => ({ ...c, projekt: e.target.value }))}
                />
              </Card>

              {[
                { key: "reihen", label: "Reihen / Runden", emoji: "🧵" },
                { key: "maschen", label: "Maschen", emoji: "✳️" },
              ].map((cfg) => (
                <Card key={cfg.key} className="p-6 text-center">
                  <div className="text-sm font-medium text-neutral-500">{cfg.emoji} {cfg.label}</div>
                  <div className="text-6xl font-bold text-neutral-900 my-4 tabular-nums">{counters[cfg.key]}</div>
                  <div className="flex gap-2">
                    <button onClick={() => bump(cfg.key, -1)} className="flex-1 py-3 rounded-xl bg-neutral-100 text-neutral-600 font-semibold text-lg">–1</button>
                    <button onClick={() => bump(cfg.key, 1)} className="flex-[2] py-3 rounded-xl bg-orange-500 text-white font-semibold text-lg shadow-sm active:bg-orange-600">+1</button>
                  </div>
                  <button onClick={() => bump(cfg.key, -counters[cfg.key])} className="mt-2 text-xs text-neutral-400 underline">zurücksetzen</button>
                </Card>
              ))}

              <Card className="p-4 bg-sky-50 border-sky-100">
                <p className="text-sm text-sky-900/80">
                  💡 Ohne Maschenmarkierer? Nutze eine Büroklammer oder ein Stück Kontrastgarn als Rundenmarkierung – und zähl beim Häkeln laut mit, bis es automatisch geht.</p>
              </Card>
            </div>
          )}

          {tab === "lexikon" && (
            <div className="space-y-3">
              {LEXIKON.map(([abk, name, desc]) => (
                <Card key={abk} className="p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-neutral-900 text-white text-xs font-bold">{abk}</span>
                    <span className="font-semibold text-sm text-neutral-900">{name}</span>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1.5">{desc}</p>
                </Card>
              ))}
              <Card className="p-4">
                <p className="text-sm text-neutral-700">
                  📚 Mehr Lektionen (Granny Squares, Zunehmen, Figuren):
                  <br />
                  <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" className="text-orange-600 font-medium underline">
                    YouTube-Playlist „Häkeln lernen für absolute Anfänger" ↗
                  </a>
                </p>
              </Card>
            </div>
          )}
        </main>

        {/* Untere Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-orange-100 z-20">
          <div className="mx-auto max-w-md grid grid-cols-3">
            {[
              ["kurs", "🧶", "Kurs"],
              ["zaehler", "🔢", "Zähler"],
              ["lexikon", "📖", "Lexikon"],
            ].map(([id, icon, label]) => (
              <button
                key={id}
                onClick={() => { setTab(id); if (id === "kurs") setOpenLesson(null); }}
                className={`py-2.5 text-center ${tab === id ? "text-orange-600" : "text-neutral-400"}`}
              >
                <div className="text-xl leading-none">{icon}</div>
                <div className="text-[11px] font-medium mt-1">{label}</div>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
