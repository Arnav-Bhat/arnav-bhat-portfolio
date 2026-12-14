import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { MagneticAction } from "@/components/ui/MagneticButton";
import { OWNER } from "@/content/owner";

export function OriginChapter() {
  return (
    <section id="origin" aria-labelledby="origin-heading">
      <div className="wrap intro">
        <div className="identity">
          <p className="kicker">01 &nbsp; / &nbsp; Intelligence in motion</p>
          <h1 id="origin-heading">
            {OWNER.name}
            <span>.</span>
          </h1>
          <p className="role">
            AI &amp; ML Engineering undergraduate
            <br />
            <span>{OWNER.institutionShort}</span>
          </p>
          <p className="lead">{OWNER.heroStatement}</p>
          <div className="actions">
            <MagneticAction href="#work">
              Explore my work <ArrowDown size={16} />
            </MagneticAction>
            <MagneticAction
              href={OWNER.links.github}
              external
              variant="secondary"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </MagneticAction>
            <MagneticAction
              href={OWNER.links.linkedin}
              external
              variant="secondary"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </MagneticAction>
          </div>
        </div>
        <PortfolioLink href="#engineer" className="scroll-cue">
          <ArrowDown size={16} /> About me
        </PortfolioLink>
        <PortfolioLink href="#future" className="intro-contact editorial-link">
          Get in touch <ArrowUpRight size={15} />
        </PortfolioLink>
      </div>
    </section>
  );
}
