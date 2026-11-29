import { Quote, Star } from "lucide-react";
import { Reveal } from "./reveal";

const stories = [
  {
    quote:
      "The flat white is the reason I cross town. Quiet room, serious coffee, and a scone that still tastes of butter.",
    name: "Aoife Brennan",
    place: "Navan",
  },
  {
    quote:
      "They roast with a light hand. The pour-over changes with the season, and the staff remember how you take it.",
    name: "Cillian Moore",
    place: "Kells",
  },
  {
    quote:
      "Saturday mornings belong here. Almond croissant, a corner seat, and no one rushing you out the door.",
    name: "Niamh Kelly",
    place: "Trim",
  },
];

export function Testimonials() {
  return (
    <section id="stories" className="bg-emerald-deep px-5 py-20 text-cream sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.28em] text-wood uppercase">
            From the room
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl tracking-tight sm:text-5xl">
            Neighbours, in their own words.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {stories.map((story, index) => (
            <Reveal key={story.name} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-cream/10 bg-emerald p-6 transition duration-300 motion-safe:hover:-translate-y-1 hover:border-wood/50">
                <Quote className="size-5 text-wood" aria-hidden="true" />
                <div className="mt-4 flex gap-1 text-wood" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star
                      key={star}
                      className="size-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-xl leading-snug">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-cream/70">
                  <span className="text-cream">{story.name}</span>
                  <span className="mx-2 text-wood">·</span>
                  {story.place}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
