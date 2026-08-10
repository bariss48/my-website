import Reveal from "./Reveal";

type Props = {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <Reveal>
        <div className="mb-8 flex items-center gap-4">
          <span className="font-mono text-xs tracking-widest text-accent">
            {index}
          </span>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
      </Reveal>
      {children}
    </section>
  );
}
