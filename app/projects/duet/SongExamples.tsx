const songs = [
  {
    title: "Mary Had a Little Lamb",
    tip: "Start on E. Sing the opening phrase, then play it. When the melody settles on D in step 3, switch your left hand to G major.",
    steps: [
      ["C", "E", "D", "C", "D"],
      ["C", "E", "E", "E", "—"],
      ["G", "D", "D", "D", "—"],
      ["C", "E", "G", "G", "—"],
    ],
  },
  {
    title: "Twinkle, Twinkle, Little Star",
    tip: "Play each C for two beats, then reach up to G. Play A over the F major chord. Hold the last note of each phrase for four beats.",
    steps: [
      ["C", "C", "—", "C", "—"],
      ["C", "G", "—", "G", "—"],
      ["F", "A", "—", "A", "—"],
      ["C", "G", "—", "—", "—"],
      ["F", "F", "—", "F", "—"],
      ["C", "E", "—", "E", "—"],
      ["G", "D", "—", "D", "—"],
      ["C", "C", "—", "—", "—"],
    ],
  },
];

export function SongExamples() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <p className="agency-kicker">Try it in C major</p>
      <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
        Play the part you’d sing
      </h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cool-white/90">
        Hum the tune and find it on the white keys from middle C to the next C.
        Duet’s right-hand diagram shows the whole scale. Use the notes below
        to pick out the vocal melody on your piano. Leave playback paused
        while you play, since Duet plays the full scale with each chord.
      </p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-cool-white/90">
        Each row is one four-beat step. Play the left-hand chord on beat one
        and hold it for the row. With your right hand, play each letter where
        it appears. A dash means keep holding the last note.
      </p>
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
        {songs.map(({ title, tip, steps }) => (
          <article key={title} className="agency-panel rounded-2xl p-4 sm:p-8 lg:last-of-type:row-span-2">
            <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3>
            <p className="mt-3 leading-relaxed text-cool-white/85">{tip}</p>
            <table className="mt-6 w-full table-fixed text-center tabular-nums">
              <caption className="sr-only">
                {title} opening in C major, left-hand chords and right-hand melody
              </caption>
              <thead className="text-sm text-cool-white/80">
                <tr>
                  <th scope="col" rowSpan={2} className="w-1/6">Step</th>
                  <th scope="col" rowSpan={2} className="w-1/4 bg-neon-blue/20">
                    Left hand<br />chord
                  </th>
                  <th scope="colgroup" colSpan={4} className="py-1">
                    Right hand
                  </th>
                </tr>
                <tr>
                  {[1, 2, 3, 4].map((beat) => (
                    <th key={beat} scope="col" className="pb-2 font-normal">
                      <span className="sr-only">Beat </span>{beat}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {steps.map(([chord, ...notes], index) => (
                  <tr key={index} className="border-t border-cool-white/15">
                    <th scope="row" className="py-3 text-sm font-normal text-cool-white/70">
                      {index + 1}
                    </th>
                    <td className="bg-neon-blue/20 text-lg font-semibold">
                      {chord}<span className="sr-only"> major</span>
                    </td>
                    {notes.map((note, beat) => (
                      <td key={beat} className="text-lg font-medium">
                        {note === "—" ? (
                          <>
                            <span aria-hidden="true" className="text-cool-white/50">—</span>
                            <span className="sr-only">Hold</span>
                          </>
                        ) : note}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        ))}
        <aside className="px-4 sm:px-8 lg:col-start-1 lg:row-start-2">
          <h3 className="text-xl font-semibold">Left-hand chord guide</h3>
          <p className="mt-2 text-cool-white/85">
            Below middle C, play all three notes together.
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-2">
            {Object.entries({ C: "C E G", F: "F A C", G: "G B D" }).map(([root, notes]) => (
              <div key={root}>
                <dt className="text-sm text-cool-white/75">{root} major</dt>
                <dd className="mt-1 text-lg font-semibold tracking-widest">{notes}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-cool-white/90">
        For your next song, sing one short phrase and find its first note.
        Try C, F and G major underneath it. When you hear the harmony change,
        add a step. Duplicate the session to try a different chord without
        losing your first version.
      </p>
    </section>
  );
}
