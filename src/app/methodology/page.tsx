const sections = [
  {
    title: "Greenhouse gases",
    body: "Activities can release carbon dioxide, methane, nitrous oxide, and other gases. CO₂e expresses their warming impact in one comparable unit."
  },
  {
    title: "General formula",
    body: "Most calculators multiply an activity quantity by an emission factor. Example: litres of fuel × kg CO₂e per litre."
  },
  {
    title: "Emission factors",
    body: "A factor connects an activity unit to an estimated amount of greenhouse gas emissions. Each factor stores its source, year, region, uncertainty, and lifecycle boundary."
  },
  {
    title: "Why estimates vary",
    body: "Real-world results change with geography, technology, fuel blend, electricity mix, occupancy, supply chains, and methodology choices."
  },
  {
    title: "Lifecycle boundaries",
    body: "Direct emissions cover activity emissions at the point of use. Lifecycle estimates can also include upstream production, transport, manufacturing, and disposal."
  },
  {
    title: "Known limitations",
    body: "The current build uses placeholder seed factors for development. These are visibly labelled and should be replaced before classroom or public use."
  }
];

export default function MethodologyPage() {
  return (
    <main className="mx-auto grid w-full max-w-5xl gap-8 px-5 pb-16 pt-8 sm:px-8">
      <section className="scribble-panel scribble-paper p-6 sm:p-8">
        <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">Methodology</p>
        <h1 className="hand-title mt-5 text-5xl font-black">How estimates are calculated</h1>
        <p className="mt-4 max-w-3xl text-chalk-dark/80">
          Results are educational estimates. They depend on assumptions, geography, technology,
          and the data source selected for each emission factor.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2" aria-label="Methodology sections">
        {sections.map((section) => (
          <article className="scribble-panel p-5" key={section.title}>
            <h2 className="hand-title text-3xl font-black">{section.title}</h2>
            <p className="mt-3 text-chalk-muted">{section.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
