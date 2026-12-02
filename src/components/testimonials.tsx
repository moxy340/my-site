import { Quote, Star } from "lucide-react";
import { FloatingBean } from "./coffee-decor";
import { Reveal } from "./reveal";

const stories = [
  {
    quote:
      "The flat white is the reason I cross town. Quiet room, serious coffee, and a scone that still tastes of butter.",
    name: "Aoife Brennan",
    title: "Weekend Regular",
    place: "Navan",
  },
  {
    quote:
      "They roast with a light hand. The pour-over changes with the season, and the staff remember how you take it.",
    name: "Cillian Moore",
    title: "Local Regular",
    place: "Kells",
  },
  {
    quote:
      "Saturday mornings belong here. Almond croissant, a corner seat, and no one rushing you out the door.",
    name: "Niamh Kelly",
    title: "Saturday Regular",
    place: "Trim",
  },
];

// Each clipping gets its own tilt, torn bottom edge and strip of tape.
const clippings = [
  {
    tilt: "md:-rotate-1",
    offset: "",
    tape: "-rotate-3",
    edge: "polygon(0 0,100% 0,100% 97%,95% 99%,90% 96%,84% 99%,78% 97%,71% 100%,65% 97%,58% 99%,52% 96%,45% 99%,39% 97%,32% 100%,25% 97%,19% 99%,12% 96%,6% 99%,0 97%)",
  },
  {
    tilt: "md:rotate-1",
    offset: "md:mt-8",
    tape: "rotate-2",
    edge: "polygon(0 0,100% 0,100% 98%,94% 96%,89% 99%,83% 97%,76% 100%,70% 97%,63% 99%,56% 96%,50% 99%,43% 97%,36% 100%,30% 97%,23% 99%,17% 96%,10% 99%,4% 97%,0 99%)",
  },
  {
    tilt: "md:-rotate-[0.6deg]",
    offset: "md:mt-3",
    tape: "-rotate-2",
    edge: "polygon(0 0,100% 0,100% 96%,96% 99%,91% 97%,85% 100%,79% 97%,72% 99%,66% 96%,59% 99%,53% 97%,46% 100%,40% 97%,33% 99%,27% 96%,20% 99%,14% 97%,7% 100%,0 97%)",
  },
];

export function Testimonials() {
  return (
    <section
      id="stories"
      className="relative isolate overflow-hidden bg-parchment px-5 py-20 sm:px-8 sm:py-28"
    >
      <FloatingBean
        className="absolute -right-6 top-10 size-28 text-espresso opacity-[0.10]"
        rotate={32}
        duration={12}
        delay={-4}
      />
      <FloatingBean
        className="absolute bottom-10 -left-8 size-32 text-terracotta opacity-[0.10]"
        rotate={-40}
        duration={14}
        delay={-8}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-medium text-terracotta">
            <span aria-hidden="true" className="h-px w-8 bg-caramel" />
            From the room
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl tracking-tight text-espresso sm:text-5xl">
            Neighbours, in their own words.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {stories.map((story, index) => {
            const clip = clippings[index % clippings.length];
            return (
              <Reveal key={story.name} delay={index * 90} className={clip.offset}>
                <div
                  className={`relative h-full drop-shadow-[0_10px_10px_rgba(28,18,12,0.2)] transition-transform duration-300 motion-safe:hover:-translate-y-1 ${clip.tilt}`}
                >
                  {/* Strip of tape holding the note up */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 border-x border-dashed border-caramel/60 bg-caramel/35 ${clip.tape}`}
                  />

                  <figure
                    className="relative flex h-full flex-col bg-gradient-to-br from-[#F1E8DB] to-kraft px-6 pt-10 pb-12"
                    style={{ clipPath: clip.edge }}
                  >
                    <Quote
                      className="size-14 fill-current text-caramel/55"
                      aria-hidden="true"
                    />
                    <div
                      className="mt-4 flex gap-1 text-terracotta"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star
                          key={star}
                          className="size-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-espresso italic">
                      “{story.quote}”
                    </blockquote>
                    <figcaption className="mt-7 border-t border-dashed border-espresso/30 pt-4 text-sm">
                      <span className="block font-medium text-espresso">
                        {story.name}
                      </span>
                      <span className="mt-0.5 block text-muted">
                        {story.title}, {story.place}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
