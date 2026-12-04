import Logo from "./Logo";
import { THESIS } from "../data/results";

const TOOLS = [
  { file: "react", name: "React" },
  { file: "typescript", name: "TypeScript" },
  { file: "vite", name: "Vite" },
  { file: "tailwindcss", name: "Tailwind CSS" },
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-forest bg-ivory">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 md:grid-cols-2 md:px-10">
        <div>
          <div>
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "instant" });
                if (window.location.hash) {
                  window.history.replaceState(
                    null,
                    "",
                    window.location.pathname + window.location.search,
                  );
                }
              }}
              aria-label="DermaAI, back to top"
              className="inline-flex min-h-11 items-center gap-2.5 font-serif text-[1.5rem] font-semibold text-forest"
            >
              <Logo size={26} />
              <span className="link-draw">DermaAI</span>
            </a>
          </div>
          <p className="mt-2 max-w-[48ch] font-serif text-[1.05rem] leading-snug text-ink">
            {THESIS.title}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[14px] text-muted">This prototype is built with</span>
            <ul className="flex items-center gap-3">
              {TOOLS.map((t) => (
                <li key={t.file}>
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${t.file}.png`}
                    alt={t.name}
                    title={t.name}
                    width={22}
                    height={22}
                    loading="lazy"
                    decoding="async"
                    className="h-[22px] w-[22px]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="md:justify-self-end">
          <img
            src={`${import.meta.env.BASE_URL}images/diu-logo.png`}
            alt="Daffodil International University"
            width={640}
            height={179}
            loading="lazy"
            className="h-auto w-[220px]"
          />
          <p className="mt-2 text-[15px] text-muted">
            Department of Computer Science and Engineering
          </p>
          <p className="mt-5 max-w-[48ch] text-[14.5px] leading-relaxed text-muted">
            Demonstration outputs are synthetic and are not produced by the trained models. Nothing
            on this page is a medical diagnosis or a substitute for a qualified healthcare
            professional.
          </p>
        </div>
      </div>
    </footer>
  );
}
