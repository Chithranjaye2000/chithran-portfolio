import {
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  Download,
  FileText,
  Gauge,
  Globe2,
  Smartphone,
  Workflow,
} from 'lucide-react'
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

const responsibilities = [
  {
    title: 'Functional, Regression and Validation Testing',
    detail:
      'Performed functional, regression, and validation testing across four SLT projects. Designed test cases, executed scenarios, identified defects, and documented results.',
  },
  {
    title: 'Requirements Analysis and Test Case Design',
    detail:
      'Reviewed BRD and SRS documents, analysed requirements, prepared Requirements Traceability Matrices (RTMs), and developed test cases to verify requirement coverage.',
  },
  {
    title: 'API Testing and UI Test Automation',
    detail:
      'Conducted API testing using Postman and REST Assured. Performed UI test automation across all four projects using Playwright, Selenium, Java, Maven, and Cucumber.',
  },
  {
    title: 'Performance, Mobile and Cross-Browser Testing',
    detail:
      'Explored performance, mobile, and cross-browser testing using Apache JMeter, Appium, and BrowserStack. Managed test activities and defects using JIRA and maintained execution evidence using Allure Reports.',
  },
]

const skillGroups = [
  { title: 'API Testing', Icon: Braces, tools: ['Postman', 'REST Assured'] },
  {
    title: 'UI Automation',
    Icon: Workflow,
    tools: ['Playwright', 'Selenium', 'Java', 'Maven', 'Cucumber'],
  },
  { title: 'Performance Testing', Icon: Gauge, tools: ['Apache JMeter'] },
  { title: 'Mobile Testing', Icon: Smartphone, tools: ['Appium'] },
  { title: 'Cross-Browser Testing', Icon: Globe2, tools: ['BrowserStack'] },
  { title: 'Test Management and Reporting', Icon: FileText, tools: ['JIRA', 'Allure Reports'] },
]

const qaActivities = [
  'Functional Testing',
  'Regression Testing',
  'Validation Testing',
  'Test Case Design',
  'Requirements Analysis',
  'RTM Preparation',
  'Defect Reporting',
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

            <section
              className="experience-subsection"
              aria-labelledby="experience-responsibilities-title"
            >
              <h4 id="experience-responsibilities-title">Responsibilities</h4>
              <ol className="experience-responsibilities">
                {responsibilities.map(({ title, detail }) => (
                  <li key={title}>
                    <h5>{title}</h5>
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="experience-subsection" aria-labelledby="experience-tools-title">
              <h4 id="experience-tools-title">Technical Skills and Tools</h4>
              <div className="experience-skill-groups">
                {skillGroups.map(({ title, Icon, tools }) => (
                  <div className="experience-skill-group" key={title}>
                    <h5>
                      <Icon size={13} aria-hidden="true" />
                      {title}
                    </h5>
                    <ul className="experience-tags" aria-label={title}>
                      {tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <h5 className="experience-activities-title">QA Activities</h5>
              <ul className="experience-tags experience-activity-tags">
                {qaActivities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </section>
  )
}
