import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ChatCircleDotsIcon, PathIcon, CalendarCheckIcon } from "@phosphor-icons/react/ssr";
import { focusPortfolioProject, platformFoundation, platformProjects } from "../lib/platform-projects";
import { EngagementLink } from "./EngagementLink";
import clientConnectStyles from "./ClientConnectFeature.module.css";
import focusStyles from "./FocusProject.module.css";

const projectStories = [...platformProjects, focusPortfolioProject];

const proof = {
  lia: "Video, custom forms, payments, site and campaign analytics, and analytics-informed strategy.",
  ejc: "Ask EJC visitor assistant, calendar-backed events, automated gathering updates, booking and giving pathways, analytics and reporting.",
  steam: "Immersive design, motion-led storytelling, responsive development, hosting, analytics and reporting.",
  focus: focusPortfolioProject.summary,
};

function ProjectInquiry({ project }: { project: (typeof projectStories)[number] }) {
  const text = <>Discuss a similar project<span className="sr-only"> to {project.label}</span></>;
  return project.id === "focus"
    ? <Link href="/contact?offer=digital-experience&from=direct" className="wt-project-inquiry">{text}</Link>
    : <EngagementLink entry={project.id} className="wt-project-inquiry">{text}</EngagementLink>;
}

export function ProofShowcase() {
  return <section className="wt-platform" id="platform" aria-labelledby="platform-title">
    <div className="wt-container">
      <Image className="wt-dep-logo" src="/refresh/hbi-dep-logo.png" alt="Powered by HBI Digital Experience Platform" width={1350} height={220} sizes="(max-width: 700px) 88vw, 650px" />
      <h2 id="platform-title">Find the right opportunities. Make the next step easier. Know what to improve.</h2>
      <p className="wt-platform-intro">HBI’s Digital Experience Platform combines practical digital tools with hands-on support, helping small teams pursue opportunities, serve customers and improve without managing every step alone.</p>
      <p className={focusStyles.foundationScope}>Platform foundations delivered for LIA, EJC and HBI STEAM</p>
      <ul className="wt-foundation" aria-label="Platform foundations delivered for LIA, EJC and HBI STEAM">{platformFoundation.map(item => <li key={item}>{item}</li>)}</ul>
      <article className="wt-platform-capability" aria-labelledby="virtual-front-desk-capability-title">
        <div className="wt-platform-capability-copy">
          <p className="wt-kicker">New platform product</p>
          <h3 id="virtual-front-desk-capability-title">Virtual Help Desk</h3>
          <p>Help customers get approved answers, understand the right service, and take a clear next step. Connect your existing experience—or let HBI build the digital home and workflow with you.</p>
          <Link href="/innovation-foundry/virtual-front-desk">Explore Virtual Help Desk examples <ArrowRightIcon size={19} aria-hidden="true" /></Link>
        </div>
        <ul aria-label="Virtual Help Desk workflow">
          <li><ChatCircleDotsIcon size={25} weight="light" aria-hidden="true" /><span><strong>Answer</strong>Approved service, policy, and preparation questions</span></li>
          <li><PathIcon size={25} weight="light" aria-hidden="true" /><span><strong>Route</strong>Guide customers to the right service or person</span></li>
          <li><CalendarCheckIcon size={25} weight="light" aria-hidden="true" /><span><strong>Continue</strong>Follow an existing or newly designed inquiry process</span></li>
        </ul>
        <p className="wt-platform-capability-audience"><strong>Examples:</strong> plumbers, electricians, HVAC and field-service teams; salons and wellness businesses; professional services; venues; and fitness organizations.</p>
      </article>
      <article className={`wt-platform-capability ${clientConnectStyles.feature}`} aria-labelledby="client-connect-capability-title">
        <div className="wt-platform-capability-copy">
          <p className="wt-kicker">Managed Outreach &amp; Introductions</p>
          <h3 id="client-connect-capability-title">Client Connect</h3>
          <p><strong>More room for the work that matters.</strong></p>
          <p>Pursue your next business relationship without managing every outreach step yourself. Explore Essential, Growth and Concierge support, with research-informed outreach, your approval and agreed follow-up.</p>
          <Link href="/innovation-foundry/client-connect">Explore Client Connect</Link>
        </div>
        <ul aria-label="Client Connect managed service">
          <li><PathIcon size={25} weight="light" aria-hidden="true" /><span><strong>Research</strong>A focused audience and source-backed prospect research</span></li>
          <li><ChatCircleDotsIcon size={25} weight="light" aria-hidden="true" /><span><strong>Coordinate</strong>Client-approved outreach and follow-up</span></li>
          <li><CalendarCheckIcon size={25} weight="light" aria-hidden="true" /><span><strong>Connect</strong>Introductions when interested prospects agree</span></li>
        </ul>
      </article>
      <div className="wt-project-grid" id="work">
        {projectStories.map(project => <article className="wt-project" key={project.id}>
          <a className="wt-project-image" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} (opens in new tab)`}>
            <Image className={project.id === "focus" ? focusStyles.storefront : undefined} src={project.image} alt={project.id === "focus" ? project.imageAlt : `${project.name} website`} width={project.width} height={project.height} sizes="(max-width: 700px) 90vw, 30vw" />
          </a>
          <a className="wt-project-title" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.label}: ${project.id === "focus" ? project.storyTitle : project.name} (opens in new tab)`}>
            <h3>{project.label}</h3><p className="wt-project-name">{project.id === "focus" ? project.storyTitle : project.name}</p>
          </a>
          <p className="wt-project-proof">{proof[project.id]}</p>
          <div className={project.id === "focus" ? `wt-project-actions ${focusStyles.actions}` : "wt-project-actions"}>
            <a className="wt-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.id === "steam" ? "Visit hbisteam.org" : project.id === "focus" ? "Visit FOCUS-I-APPAREL" : `Explore ${project.label}`}</a>
            <ProjectInquiry project={project} />
          </div>
          <details className="wt-project-details"><summary>Project story &amp; delivered capabilities</summary>
            <h4>The focus</h4><p>{project.focus}</p>
            <h4>What HBI delivered</h4><ul>{project.capabilities.map(item => <li key={item}>{item}</li>)}</ul>
            <h4>The experience</h4><p>{project.experience}</p><p>{project.detail}</p>
          </details>
        </article>)}
      </div>
    </div>
  </section>;
}
