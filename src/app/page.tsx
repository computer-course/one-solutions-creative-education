import Link from "next/link";
import type { ReactNode } from "react";
import { Faq } from "@/components/Basics";
import { LeadershipProfile } from "@/components/Cards";
import { CourseFinder } from "@/components/CourseFinder";
import { Icon } from "@/components/Icon";
import { Mockup } from "@/components/Mockup";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { guidanceSteps, reasons } from "@/data/company";
import { allCourses, courseGroups } from "@/data/courses";
import { industries } from "@/data/industries";
import { featuredProjects } from "@/data/projects";
import { homeServices, services, workflow } from "@/data/services";
import { site } from "@/data/site";
import { leadersAt } from "@/data/teams";

const faqs = [
  {
    q: "Can you guarantee admission numbers, NAAC grades or NIRF ranks?",
    a: "No. Admissions, grades and ranks depend on students, the market and the accrediting and ranking bodies. We commit to tracked campaigns, well-organised data and clear reports.",
  },
  {
    q: "Who owns our leads and ad accounts?",
    a: "You do. Leads sit in accounts and systems you control, and campaigns run in ad accounts owned by your institution.",
  },
  {
    q: "Do we have to start with every service?",
    a: "No. Most ERP projects begin with admissions and fees and grow in phases. Scope, calendar and deliverables are agreed in writing before work starts.",
  },
  {
    q: "Can our staff update the website ourselves?",
    a: "Yes. We set up content management for notices, events and pages, and train your team to use it.",
  },
  {
    q: "Do you guarantee a seat in a course?",
    a: "No. Admission to regulated courses happens only through the prescribed entrance examinations, counselling and each institution's rules. We provide guidance and support, never a guaranteed seat.",
  },
];

const assurances = [
  "Scope, timeline and deliverables agreed in writing",
  "Your leads and ad accounts stay with you",
  "Support through the year, not only admission season",
];

function Head({ title, text, href, label }: { title: ReactNode; text?: string; href?: string; label?: string }) {
  return (
    <div className="hp-head">
      <h2>{title}</h2>
      {(text || href) && (
        <div className="hp-head-side">
          {text && <p>{text}</p>}
          {href && <Link href={href} className="link-arrow">{label} <Icon name="arrow" size={16} /></Link>}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const courseCount = allCourses().length;
  const leaders = [...leadersAt("founder"), ...leadersAt("patron"), ...leadersAt("co-founder")].slice(0, 4);
  const work = featuredProjects().slice(0, 3);
  const phone = site.phone.replace(/\s/g, "");

  return (
    <div className="hp-page">
      {/* Hero */}
      <section className="hp-hero" aria-labelledby="hp-title">
        <div className="container hp-hero-inner">
          <div className="hp-hero-copy">
            <h1 id="hp-title">Everything a campus needs to reach its students</h1>
            <p className="hp-lead">
              We build websites and campus systems, run admission campaigns and organise NAAC and NIRF data for universities,
              colleges and schools. Students get course guidance from the same team.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary btn-lg">Talk to our team</Link>
              <a href="#services" className="btn btn-secondary btn-lg">See our services</a>
            </div>
            <ul className="hp-assure">
              {assurances.map((t) => (
                <li key={t}><Icon name="check" size={18} />{t}</li>
              ))}
            </ul>
          </div>
          <CourseFinder />
        </div>
      </section>

      {/* Services */}
      <section className="hp-sec" id="services" aria-label="Services for institutions">
        <div className="container">
          <Head
            title="One team for your website, systems and admissions"
            text="Pick a service to see what we deliver. Every project starts with a written scope, so you know what you are getting."
            href="/services"
            label={`All ${services.length} services`}
          />
          <ServiceShowcase items={homeServices} />
          <div className="hp-serve">
            <p>We work with</p>
            <ul>
              {industries.map((ind) => (
                <li key={ind.slug}><Link href={`/institutions#${ind.slug}`} className="chip">{ind.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="hp-sec hp-sec--tint" aria-label="Courses">
        <div className="container">
          <Head
            title={`${courseCount} courses across ${courseGroups.length} fields`}
            text="Each course lists its typical duration and eligibility. Counsellors help you compare options and apply."
            href="/courses"
            label="Browse all courses"
          />
          <ul className="hp-fields" style={{ ["--rows" as string]: Math.ceil(courseGroups.length / 2) }}>
            {courseGroups.map((g, i) => (
              <li key={g.slug}>
                <Link href={`/courses#${g.slug}`} className="hp-field" style={{ ["--tone" as string]: `var(--tone-${(i % 5) + 1})` }}>
                  <span className="hp-field-icon"><Icon name={g.icon} size={22} /></span>
                  <span className="hp-field-main">
                    <strong>{g.name}</strong>
                    <small>{g.courses.slice(0, 4).map((c) => c.name).join(", ")}</small>
                  </span>
                  <span className="hp-field-count"><b>{g.courses.length}</b> courses</span>
                  <Icon name="arrow" size={18} className="hp-field-go" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hp-guide">
            <div className="hp-guide-head">
              <h3>How guidance works</h3>
              <Link href="/contact" className="link-arrow">Talk to a counsellor <Icon name="arrow" size={16} /></Link>
            </div>
            <ol>
              {guidanceSteps.map((s, i) => (
                <li key={s.step}>
                  <span className="hp-n">{i + 1}</span>
                  <h4>{s.step}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="hp-sec" aria-label="Why institutions work with us">
        <div className="container">
          <Head title="Why institutions work with us" text="One team accountable for the whole picture, from the prospectus to the portal." />
          <ul className="hp-why">
            {reasons.map((r) => (
              <li key={r.title}>
                <span className="icon-chip"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="hp-sec hp-sec--night" aria-label="How a project runs">
        <div className="container">
          <Head title="How a project runs" text="Every project moves through the same four stages, so you always know what comes next." />
          <ol className="hp-steps">
            {workflow.map((s, i) => (
              <li key={s.step}>
                <span className="hp-n">{i + 1}</span>
                <h3>{s.step}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work */}
      <section className="hp-sec" aria-label="Selected work">
        <div className="container">
          <Head
            title="Selected concepts"
            text="Illustrative projects that show how we approach each service. Case studies from institutions appear here with their permission."
            href="/work"
            label="View all work"
          />
          <ul className="hp-work">
            {work.map((p) => (
              <li key={p.slug}>
                <Link href="/work" className="hp-work-card">
                  <div className="project-visual">
                    <Mockup kind={p.visual} label={`${p.title} preview`} />
                    {p.concept && <span className="badge">Concept</span>}
                  </div>
                  <div className="hp-work-body">
                    <small>{p.industry}</small>
                    <h3>{p.title}</h3>
                    <p>{p.objective}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      {leaders.length > 0 && (
        <section className="hp-sec hp-sec--tint" aria-label="Leadership">
          <div className="container hp-people">
            <div className="hp-people-intro">
              <h2>Guided by people who care about education</h2>
              <p>Meet the people who set the direction for our teams and our clients&apos; projects.</p>
              <Link href="/leadership" className="link-arrow">Meet our leadership <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="hp-people-cards" style={{ ["--n" as string]: leaders.length }}>
              {leaders.map((p) => <LeadershipProfile key={p.id} person={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="hp-sec" aria-label="Frequently asked questions">
        <div className="container hp-faq">
          <div>
            <h2>Questions we hear often</h2>
            <p>Straight answers, including what we cannot promise.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Contact */}
      <section className="hp-sec hp-sec--last" aria-label="Contact us">
        <div className="container">
          <div className="hp-cta">
            <div>
              <h2>Tell us about your campus, or the course you want</h2>
              <p>Institutions can describe what they want to achieve. Students and parents can ask a counsellor about courses.</p>
              <div className="btn-row">
                <Link href="/contact" className="btn btn-primary btn-lg">Start a conversation</Link>
                <Link href="/courses" className="btn btn-secondary btn-lg">Find a course</Link>
              </div>
            </div>
            <ul className="hp-contact">
              {phone && (
                <li><a href={`tel:${phone}`}><span><Icon name="phone" size={20} /></span><b>Call us</b><small>{site.phone}</small></a></li>
              )}
              {site.whatsapp && (
                <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><span><Icon name="whatsapp" size={20} /></span><b>WhatsApp</b><small>{site.phone}</small></a></li>
              )}
              {site.email && (
                <li><a href={`mailto:${site.email}`}><span><Icon name="mail" size={20} /></span><b>Email</b><small>{site.email}</small></a></li>
              )}
              {site.address && (
                <li><div><span><Icon name="pin" size={20} /></span><b>Visit</b><small>{site.address}</small></div></li>
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
