import { ArrowDownRight } from "lucide-react";
import { OWNER } from "@/content/owner";

export function EngineerChapter() {
  return (
    <section
      id="engineer"
      className="chapter"
      aria-labelledby="engineer-heading"
    >
      <div className="wrap split">
        <div data-engineer-block>
          <p className="kicker">02 / The engineer</p>
          <h2 className="headline" id="engineer-heading">
            What happens <em>after the answer?</em>
          </h2>
        </div>
        <div className="prose-column">
          {OWNER.bioParagraphs.map((p) => (
            <p key={p} data-engineer-block>
              {p}
            </p>
          ))}
          <a className="editorial-link" href="#flagship">
            Inside my document workspace <ArrowDownRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
