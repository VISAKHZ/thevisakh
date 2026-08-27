import { Button } from "./Button";
import { NetworkDiagram } from "./NetworkDiagram";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-grid bg-grid opacity-40" />
      <div className="absolute inset-x-0 top-0 h-[320px] opacity-70">
        <NetworkDiagram />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-base/10 via-base/70 to-base" />

      <div className="relative container-max section-pad pt-28 pb-24 md:pt-36 md:pb-32">
        <p className="eyebrow mb-5">Building Controls · Energy Performance · Smart Buildings</p>
        <h1 className="font-display text-5xl md:text-7xl font-medium leading-[1.02] max-w-3xl text-ink">
          Beyond the System.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-muted leading-relaxed">
          I work at the intersection of building automation, HVAC controls, energy
          performance and intelligent buildings — helping systems move from simply
          operating to actually performing.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/projects" variant="primary">
            Explore My Work
          </Button>
          <Button href="/community" variant="secondary">
            Join the Controls Community
          </Button>
        </div>
      </div>
    </section>
  );
}
