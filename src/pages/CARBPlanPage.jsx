
import React from "react";
import PageFrame from "../components/SiteChrome.jsx";
import "./ScientificPages.css";

/* Source: U.S. ASPE/HHS CARB 2026–2031 Action Plan, pp. 11–12.
   Titles and boundary notes are IML summaries, NOT verbatim federal definitions.
   This documentary matrix reports no numerical results or operational evaluations. */
const indicators = [
  [
    1,
    "AMR-attributable human deaths",
    "Human mortality",
    "Population burden; no individual specimen-to-outcome trail specified."
  ],
  [
    2,
    "Human AMR infections",
    "Human infection burden",
    "Counts infections; eligibility and longitudinal linkage require separate validation."
  ],
  [
    3,
    "Susceptible animal bacterial isolates",
    "Animal susceptibility",
    "Different sector and denominator from human care."
  ],
  [
    4,
    "Susceptible food bacterial isolates",
    "Food susceptibility",
    "Not a patient-level clinical pathway."
  ],
  [
    5,
    "Human isolates tested for AMR",
    "Laboratory surveillance",
    "An isolate count is not all eligible urine-culture specimens."
  ],
  [
    6,
    "Non-human isolates tested for AMR",
    "One Health surveillance",
    "Surveillance coverage, not human episode reconstruction."
  ],
  [
    7,
    "Healthcare-associated infections",
    "Hospital infection burden",
    "Not a complete outpatient urine-culture-to-outcome pathway."
  ],
  [
    8,
    "Appropriate respiratory antibiotic prescriptions",
    "Stewardship process",
    "Respiratory-condition measure, not urine culture-linked prescribing."
  ],
  [
    9,
    "Antimicrobials sold for food animals",
    "Veterinary distribution",
    "Supply does not establish individual treatment/outcomes."
  ],
  [
    10,
    "Human antimicrobial drug approvals",
    "Regulatory output",
    "Approvals do not equal actual patient use."
  ],
  [
    11,
    "Animal antimicrobial drug approvals",
    "Regulatory output",
    "No human clinical linkage."
  ],
  [
    12,
    "Human biologic approvals",
    "Regulatory output",
    "No outcome follow-up by itself."
  ],
  [
    13,
    "Animal biologic approvals",
    "Regulatory output",
    "Not a human clinical pathway."
  ],
  [
    14,
    "Human infectious diagnostic clearances",
    "Diagnostic regulatory output",
    "Clearances do not measure results reaching clinicians in time."
  ],
  [
    15,
    "Animal infectious diagnostic approvals",
    "Diagnostic regulatory output",
    "Not a human event-linkage measure."
  ],
  [
    16,
    "AMR clinical research studies supported",
    "Research activity",
    "Study count does not equal verified real-world follow-up."
  ],
  [
    17,
    "Countries receiving U.S. AMR assistance",
    "International assistance",
    "Coverage of support, not system-level reconstructibility."
  ],
  [
    18,
    "AMR communication engagement",
    "Awareness and communication",
    "Audience reach is not a clinical outcome."
  ],
  [
    19,
    "Extramural AMR awards and funding",
    "Research investment",
    "Resource levels are not information-continuity measurements."
  ],
  [
    20,
    "Publications from AMR funding",
    "Research output",
    "Publication count does not assess eligible-event loss."
  ],
  [
    21,
    "U.S.-led international AMR engagements",
    "International cooperation",
    "Engagement count does not demonstrate patient-level data linkage."
  ]
];
const pdfUrl = "https://aspe.hhs.gov/sites/default/files/documents/9caabff7b715f4c86c3e85094daf0cad/CARB-National-Action-Plan-2026-2031.pdf";
const reportUrl = "https://aspe.hhs.gov/reports/carb-plan-2026";

export default function CARBPlanPage() {
  return (
    <PageFrame active="/research">
      <main className="sc-shell">
        <div className="sc-intro">
          <p className="sc-kicker">U.S. documentary comparison · December 2026</p>
          <h1>U.S. CARB Action Plan 2026–2031</h1>
          <p className="sc-lede">What do the 21 national antimicrobial-resistance indicators measure, and what would an event-anchored clinical information study need to measure in addition?</p>
        </div>

        <section className="sc-section">
          <h2>Five policy goals. Twenty-one indicators. Different levels of evidence.</h2>
          <p>The U.S. Action Plan covers infection prevention, One Health surveillance, diagnostic testing, therapeutics research and international collaboration. Its indicators include genuine population-level human outcomes, notably AMR infection and death counts, alongside laboratory, regulatory, stewardship, research and cooperation measures. Treating every indicator as merely administrative would misread the plan.</p>
          <p>The federal document explicitly acknowledges that some long-term patient outcomes following resistant infections are <strong>not systematically tracked longitudinally</strong> (original PDF p. 5). It also calls for interoperable AMR repositories, analysis tools and patient-outcome metadata (Goal 2, p. 8).</p>
          <div className="sc-grid">
            <article className="sc-card"><span className="sc-code">21</span><h3>Official priority indicators</h3><p>Documentary mapping of the published indicator definitions, without assuming complete source coverage.</p></article>
            <article className="sc-card"><span className="sc-code">E*</span><h3>Independent event frame</h3><p>Capture all eligible source specimens in a defined catchment, including negative cultures, not only reported resistant isolates.</p></article>
            <article className="sc-card"><span className="sc-code">C</span><h3>Independent reference</h3><p>Assess source-supported links with recorded uncertainty, blinding, overlap and the actual time information became usable.</p></article>
          </div>
          <p className="sc-note"><strong>Research boundary:</strong> this is an analysis of the <em>indicator titles and plan text</em>, not an audit of every U.S. laboratory, electronic health record or surveillance platform. Detailed data sources, definitions and denominators may be provided by the affiliated ASPE dashboard.</p>
        </section>

        <section className="sc-section">
          <h2>Twenty-one indicators: documentary mapping</h2>
          <p>Labels below are concise IML paraphrases, not quotations. The fourth column identifies a measurement boundary relevant to H1–H3, not a proven deficiency of the institutions concerned.</p>
          <div className="sc-table" style={{overflowX:"auto"}}>
            <table>
              <thead><tr><th scope="col">No.</th><th scope="col">Official subject (paraphrased)</th><th scope="col">What it measures</th><th scope="col">What it does not by itself establish</th></tr></thead>
              <tbody>{indicators.map(([n,subject,domain,limit])=>(
                <tr key={n}><th scope="row">{n}</th><td style={{whiteSpace:"normal"}}>{subject}</td><td style={{whiteSpace:"normal"}}>{domain}</td><td style={{whiteSpace:"normal"}}>{limit}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p className="sc-note">Source: CARB National Action Plan, pp. 11–12, indicators 1–21. This page does not claim that the source dashboard has been audited or that any H1–H3 results have been measured.</p>
        </section>

        <section className="sc-section">
          <h2>What H1–H3 would add</h2>
          <div className="sc-grid">
            <article className="sc-card"><span className="sc-code">H1</span><h3>Information loss beyond baseline controls</h3><p>Which verified eligible urine-culture events are missing or incorrectly represented and not already flagged by existing quality checks?</p></article>
            <article className="sc-card"><span className="sc-code">H2</span><h3>Benefit of authorised source reconciliation</h3><p>Does access to additional authorised information improve reconstruction at the same clinical-decision checkpoint using the same non-AI method?</p></article>
            <article className="sc-card"><span className="sc-code">H3</span><h3>Incremental and safe AI benefit</h3><p>On identical sources, does AI outperform a strong non-AI comparator without unacceptable cross-patient, AST or treatment errors?</p></article>
          </div>
          <p>The proposed clinical chain is <strong>eligible specimen → culture → isolate/AST → report availability → clinical review → indicated treatment → dispensing (if known) → follow-up</strong>. Each link requires its own reference and uncertainty. A later-recovered report is not evidence that it informed an earlier decision.</p>
          <p>IML proposes these as <strong>complementary research indicators</strong>, not additional measures approved by the U.S. government.</p>
        </section>

        <section className="sc-section">
          <h2>Sources and scientific limits</h2>
          <p><a href={reportUrl} target="_blank" rel="noopener noreferrer">Official ASPE/HHS report and publication details ↗</a></p>
          <p><a href={pdfUrl} target="_blank" rel="noopener noreferrer">Official CARB 2026–2031 PDF, especially pp. 5, 8, 11–12 and 15 ↗</a></p>
          <p><a href="/IML_US_CARB_2026_2031_21_Indicator_Analysis.md" download>Read the full IML 21-indicator methodological analysis (Markdown) ↓</a></p>
          <p><a href="/publications">Read the Founding and Technical Manuscripts →</a></p>
          <p className="sc-note">The CARB plan is a public U.S. federal policy document. IML is an independent research proposal, without government endorsement, completed clinical validation, verified national system ranking or request for identifiable patient data.</p>
        </section>
      </main>
    </PageFrame>
  );
}
