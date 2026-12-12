import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Download, FileText } from 'lucide-react'
import { SectionHeading } from '../ui/Primitives'
import { TimelineRail } from '../ui/MotionDecor'

const internship = {
  start: '2026-06-09',
  end: '2026-12-09',
  issued: '2026-12-11',
  status: 'Completed QA Internship',
}

const projects = [
  'Hiring Vehicle Management System',
  'sDESK',
  'Digital Customer Onboarding',
  'Sales Incentive Automation',
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="container experience-grid">
        <div>
          <SectionHeading
            eyebrow="02 / Experience"
            title={
              <>
                My QA internship
                <br />
                at SLT.
              </>
            }
            id="experience-title"
            light
          >
            My six-month internship at Sri Lanka Telecom provided hands-on experience in software
            quality assurance across four projects. My work covered functional, regression,
            validation, API testing, test automation, requirements analysis, and defect management.
          </SectionHeading>
          <div className="experience-actions">
            <a className="button experience-connect" href="#contact">
              Let’s connect
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="button button--outline experience-download"
              href="/documents/SLT-Internship-Certificate.pdf"
              download="SLT-Internship-Certificate.pdf"
              aria-label="Download SLT Internship Certificate"
            >
              Download Internship Certificate
              <Download size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="milestone-track" data-timeline>
          <TimelineRail />
          <article className="experience-card" data-reveal data-timeline-entry>
            <div className="experience-card-top">
              <span className="company-mark" aria-hidden="true">
                SLTMOBITEL<span>The Connection</span>
              </span>
              <span className="status-badge" aria-label="Successfully completed QA internship">
                <span />
                {internship.status}
              </span>
            </div>
            <p className="experience-company">Sri Lanka Telecom PLC (SLT)</p>
            <h3>Quality Assurance Intern</h3>
            <p className="experience-team">
              <BriefcaseBusiness size={15} aria-hidden="true" />
              <span>Quality Engineering / Digital Platforms</span>
            </p>
            <div className="experience-facts" aria-label="Internship details">
              <p className="experience-date">
                <CalendarDays size={15} aria-hidden="true" />
                <time dateTime={internship.start}>09 June 2026</time>
                <span aria-hidden="true">–</span>
                <time dateTime={internship.end}>09 December 2026</time>
              </p>
              <p className="experience-duration">6 Months</p>
              <p className="experience-issued">
                Official letter issued <time dateTime={internship.issued}>11 December 2026</time>
              </p>
            </div>

            <section className="experience-subsection" aria-labelledby="experience-projects-title">
              <h4 id="experience-projects-title">
                <FileText size={15} aria-hidden="true" />
                Projects
              </h4>
              <ul className="experience-projects">
                {projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </section>
  )
}
