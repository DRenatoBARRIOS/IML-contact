# INTEROPERABILITY MATURITY LAB (IML)
## Founding Manuscript
### A Scientific Framework for Trusted Health Information Ecosystems

**Scientific working manuscript | 1 January 2027 | Author review**

Dr Renato Barrios  
Editorial and analytical assistance: OpenAI ChatGPT  
https://www.imlhealth.org

*Health is our purpose. Trustworthy information is our foundation. Interoperability is our path.*

**Scientific status:** Foundational research programme for author and external scientific review. The event-anchored H1–H3 methodology is not yet clinically validated or peer reviewed.

## Contents

- Opening Statement · Preface · IML Declaration · IML Commitment
- Part 0 — Why This White Paper Exists
- Part I — Health Before Technology
- Part II — Health Information Ecosystems
- Part III — Understanding Interoperability
- Part IV — The IML Framework
- Part V — Methodology
- Part VI — Antimicrobial Resistance and Multidrug-Resistant Bacteria
- Part VII — From Assessment to Action
- Part VIII — Open Clinical Workspace
- Part IX — Responsible Artificial Intelligence and Scientific Integrity
- Part X — Roadmap and Future Work
- Part XI — Open Source Governance, Licensing and Intellectual Property
- Annexes A–K — Existing glossary, indicators, evidence, datasets, payer and institutional dimensions, review, literature, comparisons and evidence retrieval

## How to Read this Manuscript

## Established evidence

Statements that should eventually be supported by peer-reviewed literature, international recommendations or official documentation.

## IML proposal

Concepts or methodological choices proposed by IML for discussion and refinement.

## Research hypothesis

Ideas that appear plausible and useful but require further validation.

## Technical implementation note

The database architecture, evidence-audit workflow, country-profile lifecycle, publication API and evaluation engine are developed in a separate companion document: IML Database and Country Evaluation Engine: Technical Manuscript for Evidence-Guided, Human- Validated Country Profiles.

The technical document supports implementation and reproducibility but does not replace the scientific definitions, methodological caution or human validation requirements established in this Founding Manuscript.

## Future work

Sections, indicators or case studies that remain to be developed.

## Opening Statement

Health is humanity's common objective. "Health is our purpose. Trustworthy information is our foundation. Interoperability is our path." Progress in health information should not be measured by the sophistication of technology alone, but by its capacity to help people make better decisions, reduce suffering and improve health together. Every day, billions of clinical observations, laboratory analyses, medical images, prescriptions, epidemiological reports and scientific discoveries contribute to our understanding of health.

Yet information alone does not protect health. Information protects health only when it becomes trusted knowledge, available to the right person, at the right time, under the right conditions. This transformation cannot be achieved by technology alone; it requires scientific knowledge, institutions, governance, trust and, above all, collaboration.

The Interoperability Maturity Lab (IML) was created to support this ambition.This manuscript proposes a scientific framework for understanding, assessing and progressively improving Health Information Ecosystems.

It is not intended as a definitive answer, but as an invitation to build, together, a future in which trustworthy information contributes more effectively to protecting health. IML continues to pursue three connected objectives: to contribute to an operational open-source health and care software environment; to establish independent quality-audit methods for both open-source and commercial solutions; and to evaluate the complete chain on which health information depends, from identity, professional roles and social-protection services to operating systems, databases, interfaces, terminologies, cybersecurity, maintenance, export and continuity of service.

### Scientific purpose and continuity of the programme

IML studies health information ecosystems as the unit of analysis and real health events as the primary observation unit for a defined question. Its three original objectives — open and trustworthy health-and-care software; independent, vendor-neutral quality audit; and the quality of the complete clinical, institutional and technical chain — remain inseparable. The scientific programme adds a measurable research question to these objectives: can an event that actually occurred be reconstructed, interpreted, verified, corrected, and converted into useful knowledge and action? This question applies to prevention, diagnosis, continuity, public health, research, financing and institutional accountability, not only to AMR. The clinical workspace is a proposed means of improvement and a test environment, not the whole research object. A territorial profile is a contextual assessment, not an end in itself.

## Preface

## Why this manuscript?

Healthcare has entered an unprecedented digital era. Across the world, hospitals, primary care practices, laboratories, pharmacies, insurers, public health authorities and research institutions generate and exchange vast quantities of health information every day. Yet despite remarkable technological progress, healthcare professionals, patients and decision-makers continue to face a familiar challenge: information often remains fragmented when it is most needed.

The consequences are tangible. Clinical decisions may be made with incomplete information. Diagnostic procedures may be unnecessarily repeated. Prevention opportunities may be missed. Public health surveillance may identify resistant microorganisms without fully understanding the clinical situations in which they occur. Even in highly digitalised health systems, the continuity of information frequently remains more difficult to achieve than the continuity of care itself.

This observation is not a criticism of existing initiatives. On the contrary, the remarkable achievements of the World Health Organization, HL7 International, SNOMED International, openEHR, LOINC, IHE, national health authorities and many other

organisations have transformed healthcare over recent decades. Their work constitutes the essential foundation upon which future progress must continue to build.

## Complementarity with the Global Digital Health Monitor and digital health maturity initiatives

IML is also complementary to the Global Digital Health Monitor (GDHM) and to other digital health maturity initiatives. GDHM provides a valuable country-level view of digital health capacity and progress. IML does not seek to duplicate this work. Its contribution is narrower and more clinically oriented: to examine whether digital health capacity preserves meaning, context, trust and usefulness across Health Information Ecosystems.

A second distinction is important for scientific interpretation. The WHO-hosted GDHM beta platform indicates that it will replace the existing platform once the data on the site have been reviewed and validated by participating Member States. This means that GDHM country information should be read with attention to its validation status. During preparation of this version, publicly visible government-approved country-level validation appeared limited, with Austria identified as the only clearly government-validated country entry in the materials reviewed. This observation should be treated as time-sensitive and rechecked in later versions.

This limitation reinforces the complementarity of IML. GDHM provides a valuable high-level monitoring structure, but IML can go further where validated information is scarce, incomplete or insufficiently clinical: it can document the evidence level, identify uncertainty, invite external review and test interoperability through concrete use cases such as AMR/BMR rather than relying only on national self-description.

## Public website and manuscript alignment

However, an important question remains: how can health information better protect health? This manuscript was written to explore that question.

The Interoperability Maturity Lab (IML) proposes a scientific, operational and public-interest programme for understanding, assessing and progressively improving Health Information Ecosystems. Its ambition now includes contributing to an open-source health software environment that can integrate clinically relevant information across medical, nursing, allied-health, laboratory, pharmacy, public- health, social-protection and payer services, while remaining lawful, secure, auditable and adaptable to different national systems.

The central hypothesis of this work is simple.

Health is the objective. Information is the foundation. Interoperability is the means.

Digital technologies have no intrinsic value unless they contribute to improving health. Likewise, interoperability should never be regarded as an objective in itself. Its purpose is to enable trustworthy information to circulate safely, meaningfully and responsibly wherever it is required to support prevention, diagnosis, treatment, rehabilitation, research and public health.

Throughout this manuscript, health is understood according to the holistic definition adopted by the World Health Organization: a state of physical, mental and social well-being rather than merely the absence of disease. Such a definition naturally extends beyond healthcare institutions and invites us to consider health information as part of a much broader ecosystem involving professionals, patients, laboratories, public authorities, researchers, public and private payers, industry and society as a whole.

For this reason, the concept of a Health Information Ecosystem occupies a central place in this work. The objective is no longer simply to evaluate individual information systems, but to understand how an entire ecosystem contributes to protecting health through trustworthy information.

This manuscript also recognises that many challenges cannot be solved by technology alone. Governance, institutional engagement, professional collaboration, public trust, legal frameworks and education all influence the maturity of health information ecosystems. Technical interoperability, while indispensable, represents only one component of a much broader transformation.

IML therefore adopts an open, collaborative and evidence-informed approach. It seeks neither to replace existing initiatives nor to rank countries. Instead, it proposes a practical roadmap that can support continuous improvement while respecting the diversity of health systems throughout the world.

The first practical application proposed in this manuscript focuses on antimicrobial resistance and multidrug-resistant bacteria. This choice reflects the global importance of antimicrobial resistance as a public health priority and illustrates how meaningful clinical decisions depend upon the integration of microbiological, clinical and epidemiological information rather than isolated datasets.

Finally, this manuscript recognises the emergence of artificial intelligence as a powerful tool capable of assisting health professionals, researchers and policymakers. The preparation of this work benefited from the editorial and analytical support of OpenAI's ChatGPT. In accordance with the aspiration expressed in the OpenAI Charter that advanced artificial intelligence should "benefit all of humanity," the use of AI within IML is understood as an instrument supporting scientific reflection rather than replacing human responsibility. All scientific interpretations, methodological choices and conclusions presented in this manuscript remain the responsibility of the author.

This is not the description of a completed system or the presentation of a finished methodology; it is an invitation to researchers, clinicians, engineers, policymakers, patients and institutions to contribute to the progressive development of trustworthy, interoperable and human-centred Health Information Ecosystems.

The future of healthcare will not be determined solely by the technologies we build.It will be determined by our collective ability to transform health information into knowledge that genuinely protects health.

## The IML Declaration

## A Declaration for Health Information Ecosystems

Health is one of humanity's greatest shared responsibilities. Every healthcare professional, patient, researcher, institution and policymaker contributes, directly or indirectly, to its protection.

Over the past decades, remarkable progress has been achieved through advances in medicine, public health, digital technologies and biomedical research. Yet despite these achievements, health information remains fragmented across organisations, professions and institutional boundaries. Too often, the information required to support prevention, diagnosis, treatment, research or public health is incomplete, delayed or inaccessible when it is most needed.

The Interoperability Maturity Lab (IML) was created in response to this challenge.

IML is an independent scientific initiative dedicated to understanding, assessing and progressively improving Health Information Ecosystems. It does not promote a particular software platform, technical standard, commercial product or national model. Instead, it seeks to provide an open scientific framework capable of supporting continuous improvement through evidence, collaboration and practical implementation.

IML considers interoperability not as an objective in itself but as one of the essential conditions required to protect health. Digital technologies acquire value only when they contribute to better prevention, safer clinical decisions, improved continuity of care, stronger public health and more equitable access to trustworthy information.

The framework recognises that technical interoperability alone is insufficient. Sustainable progress also depends upon governance, institutional engagement, semantic consistency, legal certainty, professional collaboration, public trust and education. Health Information Ecosystems therefore extend beyond software and infrastructures to include the human, organisational and societal dimensions of healthcare.

IML further recognises that health systems differ considerably across countries. Economic resources, institutional structures, legal frameworks and digital maturity vary widely. For this reason, the purpose of IML is not to rank countries or identify a single ideal model. Its objective is to support each health system in progressing from its current situation towards greater interoperability, trust and effectiveness.

Particular attention is given to the continuity of health information. Continuity of care cannot be fully achieved without continuity of trustworthy information across healthcare providers, laboratories, public health authorities, public and private payers, research organisations and patients themselves.

The framework also recognises that health financing organisations are integral components of Health Information Ecosystems. Public health insurance systems, national health services and private insurers all contribute information that may improve prevention, care coordination, chronic disease management and health system performance when appropriate governance and interoperability are achieved.

Artificial intelligence represents another emerging opportunity. IML recognises AI as a powerful instrument capable of assisting professionals, researchers and policymakers while maintaining that scientific judgement, ethical responsibility and clinical decision- making remain fundamentally human responsibilities. The preparation of this manuscript benefited from the editorial and analytical assistance of OpenAI's

ChatGPT. In accordance with the aspiration expressed in the OpenAI Charter that advanced artificial intelligence should "benefit all of humanity," AI is understood within IML as an instrument serving science and society rather than replacing human responsibility.

Finally, IML recognises that no institution, country or organisation can achieve interoperability alone. Progress depends upon openness, cooperation and continuous learning. Every ecosystem can improve. Every country can contribute. Every experience represents an opportunity to strengthen collective knowledge.

## The IML Commitment

The Interoperability Maturity Lab is committed to:

It is committed to putting health before technology, promoting trustworthy health information, supporting prevention through better information continuity, encouraging open standards and scientific collaboration, respecting the diversity of national health systems, evaluating ecosystems rather than isolated technologies, promoting responsible and human-centred artificial intelligence, supporting continuous improvement rather than competition between countries, recognising public and private payers as integral actors of Health Information Ecosystems, and contributing to better health for present and future generations through trustworthy, interoperable and ethically governed health information.

# PART 0

## Why This White Paper Exists

"The purpose of this manuscript is not to introduce another digital health initiative. It is to understand how health information can better protect health."

## 0.1 Why another white paper?

Healthcare is experiencing one of the most profound transformations in its history. Digital technologies have fundamentally changed the production, storage and exchange of health information. Electronic health records, laboratory information systems, medical imaging, genomics, artificial intelligence and national digital health infrastructures have become integral components of modern healthcare.

These developments have been accompanied by extraordinary international efforts. Organizations such as the World Health Organization (WHO), HL7 International, SNOMED International, openEHR, IHE, LOINC, the OECD, the European Commission and many national agencies have established standards, governance models and implementation frameworks that continue to shape digital health worldwide.

This manuscript does not question the importance of these achievements; on the contrary, it is built upon them.

However, despite this remarkable progress, a fundamental observation remains.

Health information often remains fragmented when it is most needed: clinical decisions may still rely on incomplete information, patients may repeat investigations that already exist elsewhere, healthcare professionals may spend valuable time searching for information instead of using it, researchers may struggle to access structured clinical data, and public health authorities may receive microbiological findings without sufficient clinical context.

The problem is therefore no longer simply digitalisation, but transformation: how can information become trusted knowledge that genuinely contributes to protecting health? This question constitutes the starting point of the Interoperability Maturity Lab.

## 0.2 A changing paradigm

For many years, digital health focused primarily on computerising healthcare; later, the emphasis shifted towards interoperability, and today a new transition is emerging, from merely exchanging information to enabling information to improve decisions.

This represents a profound paradigm shift.

Information acquires value not because it exists, but because it contributes to better prevention, safer diagnosis, more appropriate treatment and stronger public health.

Technology therefore becomes an instrument rather than an objective, while health remains the objective.

## 0.3 Why Health Information Ecosystems?

Healthcare is frequently described through individual information systems, including hospital information systems, electronic medical records, laboratory information systems, radiology information systems and pharmacy systems, each of which fulfils an important function.

However, health rarely follows organisational boundaries: patients move, professionals collaborate, samples circulate and knowledge evolves.

Consequently, healthcare should no longer be analysed as a collection of isolated information systems.

It should be understood as a Health Information Ecosystem.

Within such ecosystems, patients, professionals, laboratories, public health authorities, public and private payers, researchers, industry and policymakers all contribute to producing, interpreting and using health information.

This concept forms the conceptual foundation of IML.

## 0.4 Beyond technical interoperability

Interoperability is frequently described as a technical capability. Technical, semantic and organisational interoperability are all essential, yet practical experience demonstrates that these dimensions alone do not guarantee meaningful collaboration.

Successful interoperability also depends upon institutional commitment, governance, legislation, education, professional trust and sustainable cooperation.

IML therefore proposes extending the discussion beyond technology.

The maturity of a Health Information Ecosystem depends upon both technical and institutional readiness.

## 0.5 A practical scientific framework

IML does not seek to replace existing standards.

It seeks to organise them within a coherent framework oriented towards health outcomes.

Its ambition is practical.

Every maturity assessment should answer three practical questions: where are we today, what should improve next, and how will progress be measured?

Assessment therefore becomes an instrument for continuous improvement rather than comparison.

### 0.5.1 A common scientific object and three linked tasks

**IML investigates the capacity of health information ecosystems to preserve and reconstruct the meaningful, trustworthy and actionable history of health events occurring in a defined population, and to transform that history into usable clinical and scientific evidence.**

The primary object is the **information pathway of a historical health event**, not a software product, a document, an institutional announcement or a country ranking. It is an event or bounded clinical episode with a person, eligibility frame, context, sources, provenance and time. An episode may include multiple specimens, records, encounters and decisions. A person may have multiple distinct episodes. Reconstruction is assessed with respect to a prespecified question; completeness is not an unlimited demand for every item about a person.

The original six IML domains, cross-cutting institutional engagement, payer interoperability and AI readiness remain essential. The clinical workspace and independent quality audits are complementary means to test and improve this object; they are not substitutes for empirical evaluation. IML retains health before technology, human accountability, continuity, access rights, corrigibility, privacy, security, proportionality and open scientific collaboration. A legitimate restriction on access is not a technical failure, but may delimit the research estimand.

The programme has three linked tasks: (1) document the structural and institutional conditions for trustworthy information; (2) examine the real information pathway from historical event to correctly reconstructed episode; (3) study whether the reconstructed knowledge is used, corrected and re-used, including whether institutions respond to evidence of a bottleneck. A result may be positive, null, negative or unresolved. Findings may guide the workspace and the audit, but cannot by themselves establish that a chosen implementation caused better health.

## 0.6 The role of public and private payers

One dimension remains surprisingly underrepresented in most digital health maturity frameworks. Health financing organisations, public health insurance systems, national health services, private insurers and mutual organisations possess essential information concerning healthcare utilisation, continuity of care, long-term follow-up and prevention.

Yet information exchange between public and private payers often remains limited or fragmented.

In many countries, public reimbursement systems and complementary private insurance organisations operate independently despite serving the same patients.

IML considers payer interoperability an essential component of Health Information Ecosystems.

Its evaluation should therefore become part of maturity assessment.

## 0.7 Why antimicrobial resistance?

Every scientific framework requires practical validation.

IML proposes antimicrobial resistance, and particularly multidrug-resistant bacteria, as its first demonstrator.

AMR illustrates the limitations of fragmented information particularly well.

Microbiological data alone cannot distinguish colonisation from infection.

Antibiograms alone cannot determine clinical relevance.

Meaningful surveillance requires integration of laboratory results, symptoms, diagnoses, treatments, outcomes and epidemiological context.

AMR therefore represents an ideal use case for demonstrating how interoperability contributes directly to better health.

## 0.8 A framework for every country

Countries differ considerably: some possess highly developed digital infrastructures, others continue to face major resource constraints, some rely predominantly on public financing and others combine public and private systems. IML does not assume that one model fits all.

Instead, it proposes a progressive methodology capable of supporting continuous improvement according to national priorities, available resources and institutional contexts.

The objective is not perfection, but progress.

## 0.9 Complementarity with the Global Digital Health Monitor and digital health maturity initiatives

The Global Digital Health Monitor (GDHM) and other digital health maturity tools help describe national digital health capacity, including leadership, governance, strategy, investment, legislation, services, infrastructure, standards, interoperability and workforce. They provide useful high-level views for planning, comparison and policy dialogue.

The validation status of GDHM data should also be acknowledged. The WHO beta version states that its data are to be reviewed and validated by participating Member States before replacing the existing platform. In the public materials reviewed for this manuscript version, government-approved country-level validation appeared limited, with Austria identified as the only clearly government- validated country entry. This should not be read as a weakness of GDHM, but as a reminder that national maturity monitoring depends on official validation cycles and may therefore remain incomplete or delayed.

IML can add value precisely in this interval. It can provide an evidence-graded complementary layer that records uncertainty, distinguishes documented evidence from hypothesis, and evaluates whether digital health capacity is clinically useful in concrete pathways. In this sense, IML does not copy GDHM; it extends the question from national digital health maturity to the practical usefulness of interoperability for care, public health, research and learning.

IML addresses a different question. It does not primarily ask whether digital health capacity exists. It asks whether this capacity allows trustworthy health information to remain clinically meaningful, contextualised, auditable and actionable across the ecosystem.

This distinction is important. A country may have a national strategy, digital services, infrastructure and standards, while still struggling to preserve clinical context, link laboratory information to diagnosis and treatment, distinguish resistant isolates from clinically meaningful infections, support correction and feedback, or transform information into shared knowledge.

IML therefore proposes a complementary layer of analysis. Existing maturity tools describe digital health capacity. IML examines interoperability usefulness: whether information can support better care, prevention, public health, research, payer coordination and responsible artificial intelligence.

The website should not be interpreted as a production platform, a validated country ranking, an operational identity system, a live clinical database or a commercial software product. It is a public review interface. Its content should remain consistent with the manuscript and should preserve the same editorial safeguards: health before technology, profiles rather than rankings, evidence grading, human responsibility, privacy, open-source orientation and transparency about future work.

### 0.9.1 Public website and communication discipline

## 0.10 Towards a shared future

Health is increasingly global.

Pandemics, antimicrobial resistance, ageing populations, chronic diseases and artificial intelligence all demonstrate that health challenges rarely respect institutional or national boundaries.The future therefore depends not only upon better technologies but also upon stronger cooperation. IML is proposed as a contribution to this collective effort. It does not claim to possess all the answers.

It proposes a framework within which better questions may be asked, better evidence generated and better decisions supported.

## Closing Statement

The future of healthcare will not be determined by the quantity of information we produce, but by our collective ability to transform trustworthy information into knowledge that protects health.

`

`

# PART I

## Health Before Technology

"Technology changes rapidly. Health remains humanity's enduring objective."

## 1.1 Beginning with Health

Most publications on digital health begin by describing technologies, software platforms, interoperability standards or digital infrastructures.This manuscript deliberately adopts a different perspective.The purpose of healthcare is not to build digital systems. Its purpose is to protect and improve health.

Digital technologies therefore represent instruments rather than objectives.

Electronic health records, laboratory information systems, artificial intelligence and interoperability standards acquire value only when they contribute to better prevention, safer diagnosis, more effective treatment, stronger public health and improved health outcomes.

For this reason, the Interoperability Maturity Lab begins not with technology, but with health.

This choice is more than editorial.

It defines the entire conceptual framework presented throughout this manuscript.

## 1.2 The WHO Definition of Health

The Constitution of the World Health Organization defines health as:

"Health is a state of complete physical, mental and social well-being and not merely the absence of

disease or infirmity."

Although formulated in 1946, this definition remains remarkably relevant.

It reminds us that health extends beyond biological disease.

Health includes psychological well-being, social participation, living conditions, environmental influences, education, economic stability and access to healthcare.

Consequently, no single healthcare institution can completely represent an individual's health.

Likewise, no isolated information system can adequately describe it.

Health is inherently multidimensional.

Its information must therefore also be multidimensional.

## 1.3 Health as a Dynamic Continuum

Health is often perceived as a binary distinction between healthy and ill, but reality is considerably more complex.

Individuals continuously move along a dynamic continuum influenced by ageing, behaviour, genetics, environmental exposure, healthcare interventions and social determinants.

This continuum begins long before disease appears, continues throughout life, and makes the objective of healthcare not merely the treatment of disease but the prevention of unnecessary deterioration.

This observation fundamentally changes the role of health information: it should not merely document disease, but help prevent disease.

## 1.4 Prevention and Early Detection

One of the greatest opportunities offered by modern health information ecosystems lies in prevention.

Most serious diseases develop progressively, and before diagnosis weak signals may already exist, including laboratory abnormalities, repeated consultations, medication patterns, hospital admissions, microbiological findings and lifestyle indicators; individually these observations may appear insignificant, but collectively they may represent valuable clinical knowledge.

Unfortunately, they often remain distributed across multiple organisations.

Consequently, prevention frequently fails not because information does not exist, but because information cannot be integrated meaningfully.

## 1.5 Information as a Determinant of Health

Traditional determinants of health include:

This manuscript proposes that trustworthy health information deserves recognition as another enabling determinant.

Information itself does not improve health, but trustworthy information enables better decisions, better decisions improve prevention, and better prevention improves health.

The quality of health information therefore indirectly influences health outcomes.

## 1.6 Continuity of Care and Continuity of Information

Continuity of care has long been recognised as a fundamental principle of high-quality healthcare.

Patients benefit when professionals possess sufficient knowledge of previous diagnoses, treatments, preferences and outcomes.

However, continuity of care depends upon something even more fundamental.

Continuity of trustworthy information.

A patient's journey frequently involves multiple healthcare organisations, including primary care, hospitals, laboratories, pharmacies, home care, public health authorities and public or private payers; each interaction generates valuable information.

If this information cannot accompany the patient appropriately, continuity of care becomes fragmented.

For this reason, IML introduces the concept of Continuity of Health Information.

## 1.7 From Data to Knowledge

Modern healthcare produces extraordinary quantities of data, yet data alone rarely improve health. Data become useful only after interpretation: data become information, information becomes knowledge, knowledge supports clinical decision-making, and clinical decisions influence health outcomes.

The objective of interoperability is therefore not merely exchanging data, but enabling trustworthy knowledge.

### 1.7.1 The historical event is not the record

A vaccination, specimen, prescribing decision, work accident or unresolved insurance entitlement occurs at a time, in a context and for a person. The database row, scanned document, claim, result or alert is a representation of that event, not the event. An episode can span different organisations and records. Missing information must distinguish an observation never made, an observation made but not recorded, an omitted or inaccessible record, a lost link, incompatible meaning, and a known negative value. Historical facts have scientific value even where they were not collected for a research protocol. An all-event frame, where feasible, is a different object from a specifically selected publication cohort. This extends the commitment to prevention and longitudinal continuity; it does not require the collection of everything about every person.

## 1.8 Health Information Ecosystems

Healthcare information is generated by numerous participants, including patients, healthcare professionals, hospitals, primary care, laboratories, pharmacies, public health authorities, universities, research organisations, public and private insurers, industry and artificial intelligence systems.

Together, these actors constitute a Health Information Ecosystem whose performance cannot be understood by evaluating isolated software applications, because its maturity depends upon relationships.

Those relationships involve governance, trust, standards, institutional collaboration, semantic consistency, clinical relevance and human expertise.

## 1.9 Why Technology Alone Is Not Enough

Technological progress remains essential.

However, experience demonstrates that technology alone rarely transforms healthcare.

Successful digital transformation also requires:

Interoperability therefore represents a socio-technical challenge rather than a purely technical one.

## 1.10 Towards Health Information Ecosystems

chapter has deliberately begun with health rather than technology.

Health remains the objective, information provides the foundation, and interoperability constitutes one of the practical conditions required to transform information into trustworthy knowledge capable of supporting better prevention, safer clinical decisions and stronger public health.

The following chapters therefore move beyond individual information systems towards the broader concept of Health Information Ecosystems, which forms the conceptual core of the Interoperability Maturity Lab.

## Key Messages

At the conclusion of this first part, several principles emerge: health precedes technology, prevention requires trustworthy information, continuity of care depends upon continuity of health information, Health Information Ecosystems constitute the appropriate unit of analysis, and interoperability is a means of protecting health rather than an objective in itself.

## 1.11 Health Information and Health Equity

Health information is not distributed equally.

Some individuals benefit from highly integrated healthcare systems in which clinical histories, laboratory results, imaging studies and prescriptions are readily available to healthcare professionals.

Others receive care across fragmented organisations where information remains incomplete, delayed or inaccessible.

This disparity contributes to inequalities in healthcare itself.

Health equity therefore depends not only on access to healthcare services but also on access to trustworthy health information.

Individuals living with chronic diseases, multiple comorbidities, disabilities or complex social situations frequently interact with numerous healthcare providers throughout their lives.

The more fragmented these interactions become, the greater the risk of incomplete clinical understanding.

Consequently, information fragmentation may amplify existing social and health inequalities.

Improving Health Information Ecosystems therefore represents not only a technological objective but also an opportunity to promote greater equity in healthcare.

This perspective aligns closely with the World Health Organization's commitment to universal health coverage and equitable access to quality healthcare.

IML consequently considers equity as an implicit outcome of mature Health Information Ecosystems.

The objective is not simply to connect systems.

It is to reduce inequalities created by fragmented information.

## 1.12 Information Across the Entire Health Journey

Health information does not begin when disease appears and does not end when treatment finishes. It accompanies every stage of life, including health promotion, prevention, screening, primary care, hospital care, rehabilitation, long-term follow-up, palliative care, public health, research and health financing; each stage generates information, contributes knowledge and influences future decisions. For IML, comprehensiveness means that no clinically or socially relevant category of information should be excluded merely because it originates outside a physician-centred record. Medical, nursing, allied-health, laboratory, imaging, pharmacy, rehabilitation, prevention, disability, home-care, public-health and social-protection information may all contribute to an individual's health history. Access remains purpose-limited and role-based, but the information model should be capable of representing the whole health journey.

The challenge therefore extends beyond continuity of care. It concerns the continuity of health information throughout an individual's entire health journey. For this reason, IML introduces the concept of the Health Information Lifecycle.

The lifecycle begins with the generation of information.

It continues through validation, interpretation, sharing, reuse, preservation and responsible governance.

Artificial intelligence increasingly participates in several of these stages, but AI does not replace professional judgement.

Its contribution depends entirely upon the quality, completeness and trustworthiness of the underlying information.

Consequently, trustworthy Health Information Ecosystems become essential not only for healthcare professionals but also for the safe and responsible use of artificial intelligence.

## 1.13 Health Information and Public Trust

No Health Information Ecosystem can function without trust: patients must trust that their information will be handled responsibly, healthcare professionals must trust the information they receive, institutions must trust each other's governance mechanisms, researchers must trust data quality and public authorities must trust surveillance systems.

Trust therefore becomes an invisible infrastructure supporting interoperability.

Technical excellence alone cannot compensate for insufficient trust.

Conversely, trust without reliable information cannot support evidence-based healthcare.

IML therefore considers trust both as a prerequisite and as an outcome of mature Health Information Ecosystems.

## 1.14 Towards a New Vision of Interoperability

The traditional question has often been whether systems can exchange data. IML proposes a different question: can this ecosystem transform trustworthy information into knowledge that better protects health?

This change of perspective has profound consequences.The unit of analysis becomes the ecosystem rather than the application, the objective becomes health rather than technology, and the measure of success becomes improved decision-making rather than the quantity of exchanged data.

Interoperability therefore evolves from a technical capability into a strategic component of healthcare quality, prevention and societal resilience.

## Closing Reflection

Throughout history, medicine has advanced through scientific discovery, professional collaboration and public trust. Digital technologies now provide unprecedented opportunities to strengthen these foundations.

Their true value, however, will never be measured by the number of connected systems, the volume of exchanged data or the sophistication of software platforms.

Their value will be measured by a simpler question: do they help people remain healthier? This question guides every chapter that follows.

# PART II

## Health Information Ecosystems

## 2.1 From Information Systems to Health Information Ecosystems

Healthcare has undergone one of the most significant technological transformations in modern history. Over recent decades, hospitals, primary care practices, laboratories, pharmacies, imaging centres and public health agencies have progressively adopted sophisticated information systems capable of capturing, storing and processing unprecedented quantities of digital information. These developments have transformed clinical practice, facilitated biomedical research and strengthened public health surveillance.

Despite these achievements, an important limitation has progressively become apparent. Healthcare is still frequently organised around institutions, whereas health itself follows people.

Patients move continuously between healthcare providers. A child may receive vaccinations in primary care, emergency treatment in a hospital, laboratory investigations in an independent laboratory, rehabilitation in another institution and long-term follow-up through community services. Older adults living with chronic diseases often receive care simultaneously from general practitioners, specialists, hospitals, home-care teams, pharmacies, social services and multiple financing organisations.

Each interaction generates valuable health information.

Each organisation develops legitimate responsibilities regarding the information it produces.

However, no organisation possesses the complete picture.

The consequence is a paradox. Healthcare has become increasingly digital while clinical knowledge frequently remains fragmented. Information exists, but it often remains distributed across institutional boundaries that reflect administrative structures rather than the patient's actual journey.

This observation requires a profound conceptual change.

Rather than considering healthcare as a collection of independent information systems, IML proposes understanding it as a Health Information Ecosystem.

The ecosystem becomes the fundamental unit of analysis.

## 2.2 Defining the Health Information Ecosystem

The concept of ecosystem has been widely adopted in environmental sciences, economics and innovation studies to describe dynamic systems composed of multiple interacting actors whose collective behaviour cannot be understood by analysing each component independently.

Healthcare presents similar characteristics.

Clinical decisions emerge from interactions between patients, professionals, laboratories, public health authorities, financing organisations, researchers, regulators and increasingly artificial intelligence systems.

For this reason, IML proposes the following definition.

A Health Information Ecosystem is the dynamic network of individuals, organisations, technologies, governance mechanisms and information flows that collectively generate, validate, exchange, interpret and use trustworthy health information in order to protect and improve health.

Several elements distinguish this definition.

First, the ecosystem is dynamic rather than static. Scientific knowledge evolves continuously. Clinical practice changes. Regulations develop. New technologies emerge. The ecosystem therefore represents an adaptive system rather than a fixed architecture.

Second, information alone is insufficient.

Information acquires value only when its quality, provenance, integrity, semantic consistency and clinical relevance permit trustworthy interpretation.

Third, the ecosystem exists for a single purpose.

Its objective is neither technological performance nor institutional optimisation.

Its objective is health.

This distinction fundamentally differentiates IML from technology-centred approaches to interoperability.

## 2.3 The Actors of the Ecosystem

Every Health Information Ecosystem is composed of participants whose responsibilities differ but whose objectives converge.

Patients are not passive recipients of healthcare. They produce information through symptoms, experiences, behaviours, preferences and outcomes. Increasingly, they also generate information through connected devices, patient-reported outcome measures and personal health applications.

Healthcare professionals transform observations into clinical reasoning. General practitioners, specialists, nurses, pharmacists and allied health professionals continuously enrich the ecosystem through diagnosis, treatment decisions and longitudinal follow-up.

Laboratories contribute biological evidence that frequently determines diagnosis, therapeutic choices and epidemiological surveillance. Their information acquires full meaning only when interpreted within the patient's clinical context.

Hospitals integrate multidisciplinary expertise, coordinate complex interventions and generate large volumes of structured and unstructured information.

Public health authorities observe populations rather than individuals. Their role consists of identifying trends, emerging risks and opportunities for prevention while respecting ethical and legal frameworks governing personal information.

Universities and research organisations transform routine clinical information into scientific knowledge capable of improving future healthcare.

Public insurers, national health services and private payers occupy a unique position within the ecosystem. Their information frequently extends over many years and multiple providers, offering longitudinal perspectives that are rarely available within individual healthcare institutions. For this reason, IML recognises payer interoperability as an essential dimension of ecosystem maturity rather than a secondary administrative function.

Industry contributes medicines, diagnostic technologies, medical devices and digital innovations. Within mature ecosystems, industrial innovation should strengthen rather than fragment information continuity.

Artificial intelligence represents the newest participant in the ecosystem. AI neither replaces clinicians nor constitutes an autonomous decision-maker. Instead, it functions as a knowledge amplifier whose usefulness depends entirely upon the quality and trustworthiness of the information available.

No participant alone possesses complete knowledge.

Only the ecosystem can progressively approach a comprehensive understanding of health.

### 2.3.1 Professional roles, qualification and digital transformation

Health Information Ecosystems do not depend only on software, standards or institutional governance. They also depend on the way health professions are trained, authorised, recognised and coordinated.

This dimension deserves explicit attention. In many health systems, the formal structure of health professional education has changed more slowly than the technological, organisational and informational environment in which care is now delivered. Medical education remains long, demanding and socially valued, but much of this training was designed for a model of practice in which clinical authority, diagnosis and decision-making were concentrated around the physician. Contemporary healthcare increasingly requires additional competencies: information stewardship, teamwork, data interpretation, digital literacy, quality improvement, public health reasoning, patient communication, shared decision-making, cybersecurity awareness and responsible use of artificial intelligence.

At the same time, nurses, pharmacists, laboratory professionals, allied health professionals, care coordinators, data managers, public health workers and other health professions have progressively taken a larger role in real healthcare activity. They contribute to prevention, chronic disease follow-up, medication safety, diagnostic pathways, patient education, surveillance, quality improvement and digital workflows. However, in many ecosystems, professional authority, remuneration structures, symbolic hierarchy and legal responsibility continue to reflect older models in which medical dominance remains largely intact.

This mismatch creates a governance problem for interoperability. If the real work of care is distributed across many professions, but decision rights, access rights, data-entry responsibilities, correction mechanisms and accountability remain organised around a narrow professional hierarchy, health information may become distorted. Some actors who produce essential information may lack recognition or digital access. Others may carry formal responsibility without receiving the training, tools or institutional support required for modern information-intensive care.

IML therefore proposes that maturity assessment should include professional role alignment. The question is not whether one profession should replace another. The question is whether each profession’s training, legal scope,

digital access, responsibility, remuneration and contribution to information quality are aligned with the real work required to protect health.

This issue is particularly relevant in digital health. A health system may invest heavily in electronic records, AI tools, dashboards and interoperability standards while leaving professional education and role distribution largely unchanged. Such a system risks creating advanced digital infrastructure around outdated professional boundaries. Digital transformation then becomes an additional burden rather than a genuine improvement.

For IML, the quality of a Health Information Ecosystem depends on whether professionals are prepared and authorised to contribute to trustworthy information. This includes the ability to enter meaningful data, interpret information from other sources, correct errors, participate in shared governance, use digital tools safely, understand the limits of AI and explain information use to patients.

Professional hierarchy should therefore be assessed not as a political accusation, but as an ecosystem maturity question. Mature systems should be able to ask whether medical, nursing, pharmacy, laboratory, public health, administrative and technical roles are appropriately distributed, whether training reflects current practice, whether remuneration and recognition support useful work, and whether all relevant actors can contribute to knowledge continuity.

In this sense, workforce transformation is part of interoperability. Information cannot become trustworthy shared knowledge if the people who generate, interpret, correct and act upon it are trained for one system, governed by another, and working inside a third.

## 2.4 Relationships Rather than Organisations

Traditional health information strategies frequently evaluate organisations independently: hospitals evaluate hospitals, laboratories evaluate laboratories, and primary care evaluates primary care.

Yet patients experience healthcare differently, through transitions between hospital and home, specialist and general practitioner, diagnosis and treatment, acute care and prevention.

Every transition represents an information relationship.

The maturity of a Health Information Ecosystem therefore depends less upon the quality of its individual components than upon the quality of the relationships connecting them.

Relationships become measurable.

They may be evaluated through continuity, trust, semantic consistency, governance, institutional commitment and clinical usefulness.

This perspective represents one of the central conceptual contributions of IML.

## 2.5 Information Flows: From Data Production to Shared Knowledge

Every Health Information Ecosystem is fundamentally sustained by information flows.

Information does not remain static. It is continuously generated, transformed, interpreted, enriched and reused throughout the health journey.

Traditional information systems frequently focus on data storage.

Health Information Ecosystems focus on information movement.

This distinction is fundamental.

A laboratory information system may successfully produce a microbiological result.

However, its contribution to health depends entirely upon the subsequent journey of that information.

Its value depends on whether the clinician receives it promptly, whether it can be interpreted within the patient's clinical context, whether infection control teams can use it, whether surveillance systems can identify emerging outbreaks, and whether researchers can reuse anonymised information to improve future practice.

Information therefore acquires value through circulation rather than accumulation.

### 2.5.1 The Health Information Lifecycle

IML proposes describing information as a continuous lifecycle rather than a static resource.

The lifecycle includes generation, validation, interpretation, sharing, reuse and preservation, each of which contributes to the transformation of isolated data into usable knowledge.

Generation refers to information originating from clinical encounters, laboratory analyses, medical imaging, prescriptions, administrative procedures, patient-reported outcomes, public health surveillance and increasingly connected devices.

Validation makes information trustworthy through clinical validation, laboratory quality assurance, professional accountability and semantic consistency.

Interpretation gives data meaning; a laboratory result, for example, acquires significance only when integrated with symptoms, history, examination findings and epidemiological context.

Sharing means that trustworthy information becomes available to authorised participants through clearly defined governance mechanisms; it does not imply unrestricted access, but appropriate access.

Reuse allows health information to acquire value beyond its original purpose, serving clinical care, public health, research, quality improvement, education, health system planning and responsible artificial intelligence.

Preservation recognises that some information retains value for decades, particularly longitudinal clinical histories, vaccination records, occupational exposures, rare diseases and family history; future generations of professionals may benefit from decisions made today.

### 2.5.2 Information Has Context

One of the greatest limitations of fragmented digital health systems lies in the loss of context.

A laboratory result without symptoms, a diagnosis without microbiology, a prescription without indication or a hospital discharge without follow-up may lose meaning when separated from its clinical environment.

For this reason, IML introduces the concept of Clinical Context Preservation.

Interoperability should preserve not only information but also the context that gives information its meaning.

### 2.5.3 Information Quality

Health Information Ecosystems depend upon trustworthy information.

Trustworthiness results from multiple dimensions.

Trustworthiness depends on accuracy, completeness, timeliness, consistency, traceability, clinical relevance, governance, security and semantic interoperability.

None of these dimensions alone guarantees quality.

Together, however, they determine whether information deserves professional trust.

### 2.5.4 From Information to Shared Knowledge

Healthcare has traditionally measured information exchange, but IML proposes measuring something more demanding: the creation of shared knowledge.

Knowledge emerges when multiple actors contribute complementary perspectives.

A microbiologist contributes laboratory evidence, a general practitioner contributes longitudinal history, a specialist contributes diagnostic expertise, a pharmacist contributes medication safety, a public insurer contributes continuity of care, a researcher contributes scientific interpretation and artificial intelligence contributes pattern recognition.

Together, these perspectives generate knowledge that none of the participants could produce independently.

This collaborative production of knowledge represents one of the defining characteristics of mature Health Information Ecosystems.

### 2.5.5 Knowledge Continuity

Perhaps the most important consequence of interoperability is not data continuity, or even information continuity alone, but Knowledge Continuity.

Knowledge should accompany both patients and healthcare systems throughout time.

Every clinical encounter should enrich future decision-making rather than beginning from zero.

Every generation of professionals should inherit trustworthy knowledge from previous generations.

Every research project should contribute to improving future healthcare.

Knowledge continuity therefore represents one of the highest objectives of mature Health Information Ecosystems.

### 2.5.6 From event to evidence to adoption

Event in a defined population → observation or non-observation → record production → storage with provenance → exchange or non-exchange → retrieval and semantic interpretation → linkage to the same person and episode → professional review → justified decision or non-action → implementation where indicated → subsequent outcome → audit, correction and scientific reuse.

Each arrow is a possible discontinuity. A laboratory result can be present at its source, transmitted as a message, accessible in a viewer, reviewed, acted upon or never demonstrably used. These are different states. A surviving billing record, alert, document or positive culture is not the event itself. An unrecorded event cannot be recovered solely by linking databases; a missing record is not proof that the event did not occur. Time of occurrence, recording, release, receipt, access, decision, implementation and retrospective extraction must not be conflated.

Information quality includes correctness, provenance, interpretability, temporal validity, completeness relative to the question, confidentiality, accessibility for lawful purposes, and the ability to correct mistakes without erasing their history. A complete but erroneous reconstruction fails the reference comparison.

The pathway should include a second loop: a reconstructed finding reaches a competent person or institution; the recipient acknowledges, appraises, accepts, rejects with reasons, requests clarification, implements or does not implement a response; a subsequent observation establishes whether the practice or record changed. Distinguish the availability of knowledge from its receipt, understanding, justified decision, action and verified effect. The absence of a written response is not proof of non-use, rejection, misconduct or absence of internal work.

The learning health system literature [R10] already describes the cycle connecting practice, data and knowledge. IML proposes to examine the discontinuities of that cycle across institutional and vendor boundaries, including the possibility that the facts required for a learning cycle cannot be reconstructed at its beginning. This is a proposed contribution rather than a unique concept established by priority.

## 2.6 Governance of Health Information Ecosystems

A Health Information Ecosystem cannot be reduced to a technical architecture. It is also a governed space in which rights, responsibilities, priorities and limits must be defined. Governance determines who may create information, who may validate it, who may access it, who may correct it and under which conditions it may be reused.

In fragmented systems, governance is often distributed across multiple institutions. A hospital governs its own records. A laboratory governs its own results. A payer governs reimbursement information. A public health authority governs surveillance data. Each governance perimeter may be legitimate, yet the patient journey crosses all of them.

The central governance challenge is therefore not the existence of local responsibility. Local responsibility is necessary. The challenge is the absence of shared mechanisms that allow information to move across boundaries without losing integrity, meaning, accountability or trust.

IML proposes that ecosystem governance should be assessed through several dimensions: clarity of responsibilities, transparency of access rules, mechanisms for correction, patient rights, professional accountability, data provenance, ethical oversight, cybersecurity, auditability and public legitimacy.

A mature ecosystem does not maximise information circulation. It governs it. The objective is not unrestricted sharing, but appropriate access to trustworthy information for legitimate health purposes. This distinction is essential. Interoperability without governance may threaten trust. Governance without interoperability may preserve control while preventing useful care, research and public health action.

The role of governance is therefore to organise responsible circulation. It must protect privacy while enabling care. It must prevent misuse while supporting prevention. It must preserve institutional accountability while allowing collaboration. This balance is one of the defining challenges of modern health information ecosystems.

## 2.7 Trust as Infrastructure

Trust is often treated as an ethical value. In Health Information Ecosystems, it also functions as infrastructure. Without trust, information does not circulate, professionals hesitate to rely on external data, patients resist sharing, institutions protect their silos and public health systems lose legitimacy.

Trust has several layers. Patients must trust that their information will be used responsibly. Clinicians must trust that information received from another system is accurate, complete and clinically relevant. Laboratories must trust that their results will not be detached from necessary interpretive context. Public health authorities must trust data quality. Researchers must trust provenance and reproducibility. Institutions must trust each other's governance mechanisms.

Technical security contributes to trust, but it does not exhaust it. Encryption, authentication and access control are indispensable, yet trust also depends upon transparency, accountability, professional culture,

legal clarity and the possibility of correction. A technically secure system may still be distrusted if its governance is opaque or its purposes are poorly understood.

IML therefore treats trust as both a prerequisite and an outcome of maturity. It is a prerequisite because interoperability requires willingness to rely on information produced elsewhere. It is an outcome because well-governed, transparent and clinically useful information exchange can progressively strengthen confidence among participants.

This approach leads to a practical question for every maturity assessment: not only can information be exchanged, but can it be trusted by those who must use it?

## 2.8 Institutional Engagement

Technical standards are necessary, but they do not implement themselves. Health information ecosystems depend upon institutions that are willing and able to participate in sustained collaboration. This is the domain of Institutional Engagement.

Institutional Engagement refers to the observable capacity of organisations to enter dialogue, share expertise, participate in common projects, respond to external initiatives, contribute to governance and support practical implementation. It does not imply agreement with every proposal. Rather, it reflects a willingness to engage with the collective problem of information continuity.

The development of IML suggests that this dimension deserves explicit attention. Many digital health initiatives possess technical logic, scientific relevance or public health value, yet progress slowly because the institutional conditions for collaboration are weak. Contact points may be unclear. Responsibilities may be dispersed. Incentives may be misaligned. Participation may depend on individual goodwill rather than formal pathways.

This observation should not be interpreted as criticism of specific organisations or countries. It is a research hypothesis: interoperability maturity may depend not only on standards, infrastructure and legal frameworks, but also on the practical responsiveness and collaborative behaviour of institutions.

For this reason, IML proposes that Institutional Engagement be considered a cross-cutting component of ecosystem maturity. It may be assessed through the existence of identified contact points, transparent collaboration procedures, participation in national or

international networks, openness to external review, publication of methodology, involvement of clinicians and researchers, and the ability to support pilot projects.

Institutional Engagement should also include responsiveness to external scientific and operational proposals. In digital health, the absence of a reply, contact pathway or review mechanism is not a neutral administrative detail. It may indicate that the ecosystem lacks the institutional interface required to transform useful ideas into evaluated action.

This is especially important when health information challenges evolve faster than traditional administrative cycles. An ecosystem may have strategies, standards and digital programmes while still lacking the practical capacity to receive, triage, evaluate or redirect external proposals. IML therefore treats institutional responsiveness as a maturity capability: the ability to answer, examine, connect or openly decline proposals through transparent procedures.

### 2.8.1 Institutionalisation, answerability and the limits of evidence uptake

A recognised institution can provide lawful access, resources, peer critique and methodological oversight. Its participation is valuable but neither its presence nor absence establishes truth. The initiating researcher reports previous unsuccessful or incomplete institutional exchanges; those experiences motivate a research question, not a universal conclusion concerning institutions. WHO's 2026 knowledge-translation agenda [R11] provides an independent precedent for studying barriers to evidence use.

The institutional pathway can be observed through a dated and bounded set of requests or findings: confirmed receipt, remit, substantive response, reasoned refusal, referral, clarification, correction, action, follow-up, and unresolved status. Predefine response windows appropriate to the channel; separate acknowledgement from substantive response and legal restrictions from technical incapacity. Do not equate public silence with absence of internal activity. A response rejecting the finding on defensible grounds is a valid form of institutional learning. The object of analysis is a process, not the presumed intention of an individual. Patient privacy, fair representation and correction rights are essential.

## 2.9 Institutional Readiness

Institutional Engagement describes willingness to participate. Institutional Readiness describes the capacity to do so effectively.

An institution may support interoperability in principle while lacking the practical conditions required for implementation. It may lack technical staff, legal procedures, data governance processes, budget, leadership support or operational time. In such situations, collaboration remains aspirational even when the institutional intention is genuine.

Institutional Readiness therefore concerns preparedness. It includes organisational structures, decision-making pathways, data protection expertise, interoperability skills, project management capacity, funding mechanisms and the ability to evaluate outcomes.

IML distinguishes readiness from maturity. A highly mature system may still be unready for a specific collaboration if governance is unclear. A less mature system may be highly ready to progress if leadership, incentives and operational capacity are aligned.

This distinction is important for countries with different resources. Low-resource environments may display strong readiness but limited infrastructure. High-resource environments may possess advanced infrastructure but weak alignment between institutions. Both situations require different recommendations. A constructive maturity framework must recognise these differences rather than reduce them to a single score.

## 2.10 Payer Interoperability

Health financing organisations are often treated as administrative actors. IML proposes a broader view. Public insurers, national health services, private insurers and mutual organisations are integral components of Health Information Ecosystems.

Payers possess information that frequently extends across time, providers and institutions. Reimbursement history, care utilisation, chronic disease pathways, medication coverage and long-term follow-up may reveal continuity patterns that no single healthcare provider can observe alone. When governed responsibly, this information can support prevention, care coordination, quality improvement and health system planning.

However, payer information is often separated from clinical information. Public and private payers may operate independently despite serving the same patient. Complementary insurers may hold information about services not visible to public systems. Public reimbursement databases may provide longitudinal data but lack clinical context. Clinicians may be unaware of administrative information that could support continuity, and payers may lack clinically meaningful feedback about outcomes.

Payer interoperability therefore does not mean that financial actors should access all clinical information. It means that appropriate, governed and purpose-limited information flows should exist where they improve care, prevention, safety or system performance. The principle remains the same: appropriate information, for legitimate purposes, under transparent governance.

IML proposes that payer interoperability be assessed through specific indicators: linkage between reimbursement and care pathways, coordination between public and private payers, availability of longitudinal utilisation information for authorised care coordination, contribution to prevention programmes, mechanisms for patient consent and transparency, and safeguards preventing misuse of health information for discriminatory purposes.

This dimension is particularly relevant for mixed health systems, but it also applies to predominantly public systems. Fragmentation may occur within public agencies, between regional structures, between insurance branches or between clinical and administrative databases. Payer interoperability is therefore not a private-sector issue. It is an ecosystem issue.

## 2.11 Artificial Intelligence as an Ecosystem Actor

Artificial intelligence is increasingly present in healthcare. It supports documentation, image interpretation, risk prediction, administrative workflows, research synthesis and decision support. Within IML, AI is not treated merely as a tool added to existing systems. It is considered an emerging actor within Health Information Ecosystems.

This does not mean that AI possesses clinical authority or ethical responsibility. Human professionals and institutions remain responsible for decisions. AI functions as an analytical and editorial instrument whose

value depends entirely upon the quality, completeness, representativeness and governance of the information on which it operates.

Fragmented information weakens AI. Biased information distorts AI. Poorly governed information undermines trust. Conversely, mature Health Information Ecosystems can make AI safer and more useful by improving data quality, provenance, semantic consistency, clinical context and accountability.

The relationship between interoperability and AI is therefore reciprocal. Interoperability can improve the information environment in which AI operates. AI can help identify patterns, inconsistencies and opportunities for improvement within that environment. Both must remain governed by human responsibility, scientific evaluation and ethical oversight.

IML's approach to AI is inspired by a human-centred principle: advanced technologies should serve people and society. In this manuscript, the aspiration expressed in the OpenAI Charter that advanced artificial intelligence should benefit all of humanity is treated as an ethical inspiration, not as a claim of endorsement or partnership. The responsibility for IML's scientific content remains human.

## 2.12 Research Perspectives

Part II has introduced Health Information Ecosystems as the central unit of analysis for IML. This concept is both descriptive and programmatic. It describes the reality of modern healthcare, where information is produced and used by many actors. It also proposes a new way to assess maturity: not by examining isolated systems alone, but by evaluating the relationships, flows, governance and trust that connect them.

Several propositions emerge from this part. First, ecosystem maturity depends on relationships rather than organisations alone. Second, information flows should be assessed across their lifecycle: generation, validation, interpretation, sharing, reuse, preservation and transformation into knowledge. Third, clinical context preservation is essential for meaningful interoperability. Fourth, public and private payers should be recognised as integral ecosystem actors. Fifth, artificial intelligence should be evaluated according to the trustworthiness of the information environment in which it operates.

These propositions require further scientific validation. Future research should examine how Health Information Ecosystems can be measured, how institutional engagement can be operationalised, how payer interoperability can be assessed without compromising privacy, and how knowledge continuity can be linked to measurable health outcomes.

The following part will therefore move from ecosystem description to interoperability itself. If Part II defines the terrain, Part III defines the layers through which information must travel to become trustworthy knowledge.

## Key Messages - Part II

A Health Information Ecosystem is the appropriate unit of analysis for IML. • The maturity of an ecosystem depends on relationships, not only on the quality of individual organisations or software applications. • Information acquires value through circulation, interpretation, contextualisation and responsible reuse. • Governance and trust are not secondary conditions; they are infrastructure. • Institutional Engagement and Institutional Readiness should be treated as measurable dimensions of interoperability maturity. • Payer Interoperability is a necessary but under-recognised component of health information ecosystems. • Artificial intelligence depends on trustworthy, contextualised and governed information. • Professional role alignment and workforce transformation should be treated as part of Health Information Ecosystem maturity.

# PART III

## Understanding Interoperability

Interoperability is not the movement of data alone. It is the capacity of an ecosystem to preserve

meaning, trust and clinical usefulness across boundaries.

Part III begins the conceptual transition from ecosystem description to interoperability assessment. Part II defined the Health Information Ecosystem as the unit of analysis. Part III examines the capabilities that allow such an ecosystem to transform fragmented information into shared knowledge. Its purpose is not to replace existing interoperability standards, but to clarify what must be assessed when interoperability is understood as a condition for better health rather than as a technical feature.

## 3.1 The question interoperability should answer

Interoperability is often introduced through technical language: interfaces, standards, message formats, APIs, terminologies and data models. These elements are indispensable. However, they do not fully answer the central question of this manuscript.

For IML, the relevant question is not simply: can two systems exchange data?

The relevant question is: can this ecosystem preserve meaning, trust, clinical context and responsibility while information moves across organisational boundaries?

This distinction matters. A laboratory result may be transmitted successfully from one system to another and still fail to improve care if it arrives too late, lacks clinical context, uses ambiguous terminology, is not trusted by the receiving professional or cannot be acted upon within the workflow. Interoperability is therefore not merely the existence of exchange. It is the usefulness of exchange for health.

## 3.2 From exchange to meaningful use

The simplest form of interoperability enables transport. It allows information to move from one technical environment to another. This is necessary, but insufficient.

Meaningful interoperability requires that the receiving actor can understand the information, trust it, integrate it into a decision process and use it responsibly. It also requires that the rights, expectations and safety of the patient remain protected throughout the exchange.

IML therefore understands interoperability as a socio-technical capability. Technical exchange, semantic consistency, organisational coordination, institutional cooperation and clinical usefulness must work together. When one layer fails, the whole ecosystem may remain fragmented even if several technical standards are present.

## 3.3 The five layers of interoperability

IML proposes five complementary layers of interoperability: technical, semantic, organisational, institutional, and clinical/public health interoperability. These layers are not isolated levels arranged in a rigid hierarchy. They are interacting dimensions. Progress in one layer may be limited by weakness in another.

Technical interoperability concerns the ability of systems to exchange information through secure and reliable mechanisms. Semantic interoperability concerns the preservation of meaning through shared terminologies, data models and contextual interpretation. Organisational interoperability concerns workflows, roles and operational coordination. Institutional interoperability concerns governance, incentives, accountability and the willingness of institutions to collaborate. Clinical and public health interoperability concerns the capacity of exchanged information to support diagnosis, treatment, prevention, surveillance and learning.

## 3.4 Technical interoperability

Technical interoperability is the foundation upon which information exchange becomes possible. It includes secure connectivity, messaging, APIs, authentication, system availability, logging, performance and resilience. Without technical interoperability, information remains trapped inside local systems.

Technical interoperability is often the most visible dimension of digital health. It is also the dimension most easily confused with interoperability as a whole. A technically connected ecosystem may still fail to generate meaningful knowledge if semantic, organisational or institutional conditions are weak.

IML therefore evaluates technical interoperability as necessary but never sufficient. The question is not only whether systems can connect, but whether connections are reliable, secure, maintainable, documented and aligned with clinical use.

## 3.5 Semantic interoperability

Semantic interoperability concerns meaning. It ensures that information retains its interpretation when it moves between systems, organisations and professional communities.

A diagnosis, a laboratory value, a medication, an allergy or a microbiological result may appear simple. In practice, each may depend on terminology, units, reference ranges, coding systems, timestamps, specimen type, clinical indication and local conventions. Without semantic consistency, information can travel while meaning is lost.

For IML, semantic interoperability includes not only coded vocabularies and standard terminologies, but also the preservation of clinical context. In antimicrobial resistance, for example, a resistant isolate becomes clinically meaningful only when associated with symptoms, diagnostic interpretation, treatment and outcome. Semantic interoperability must therefore serve clinical reasoning, not merely data harmonisation.

## 3.6 Organisational interoperability

Organisational interoperability concerns the alignment of workflows, responsibilities and operational processes. Even when systems can exchange information and use compatible terminology, information may still fail to support care if organisations are not prepared to act upon it.

For example, a hospital discharge summary may be technically available to primary care, but if it arrives after the follow-up consultation, or if responsibility for medication reconciliation is unclear, the practical value of the information is reduced. Organisational interoperability therefore asks whether the right information reaches the right actor within the right workflow.

This layer is particularly important for continuity of care, chronic disease management, transitions between hospital and community care, laboratory reporting and public health surveillance.

## 3.7 Institutional interoperability

Institutional interoperability is one of the central proposals of IML. It refers to the capacity and willingness of institutions to cooperate, respond, share expertise, participate in governance and sustain collaboration over time.

Many ecosystems possess advanced technical capabilities but remain limited by institutional fragmentation. Organisations may have different mandates, legal interpretations, funding models, risk cultures or strategic priorities. These factors influence whether interoperability initiatives become practical reality.

Institutional interoperability should not be interpreted as a criticism of any specific country or organisation. It is a research hypothesis and a proposed assessment dimension. IML suggests that institutional engagement, responsiveness, transparency and participation in collaborative initiatives may be measurable determinants of interoperability maturity.

## 3.8 Clinical and public health interoperability

Clinical and public health interoperability represents the final test of ecosystem maturity. Information exchange is valuable only when it supports better care, prevention, surveillance, research or health system learning.

Clinical interoperability asks whether exchanged information improves diagnostic reasoning, treatment decisions, patient safety and continuity of care. Public health interoperability asks whether information can support surveillance, outbreak detection, policy evaluation and population-level prevention.

This layer connects the technical and institutional dimensions of interoperability to the core purpose of IML: protecting health. It prevents maturity assessment from becoming an inventory of technologies and redirects it towards measurable health usefulness.

## 3.9 The limits of interoperability

Interoperability does not mean that all information should circulate everywhere. Mature ecosystems are defined not only by their capacity to share, but also by their capacity to limit, protect and govern sharing.

Some information is sensitive. Some uses are inappropriate. Some actors do not need access. Some information should be anonymised, aggregated, delayed, restricted or not shared at all. The maturity of an ecosystem therefore depends upon its capacity to define legitimate purposes, authorisations, safeguards and accountability mechanisms.

This principle is essential for public trust. Interoperability without limits may become surveillance. Limits without interoperability may produce fragmentation. Mature ecosystems must find the ethical and operational balance between access and protection.

### 3.9.1 Interoperability as the capacity to reconstruct questions
Connection and document transport are necessary but not sufficient. For a prespecified question the record must be complete enough, correctly linked, interpretable and temporally aligned. A common data model can facilitate comparison without guaranteeing that source observations have been generated or transferred. Dixon and Apathy [R06] compared two exchange sources for randomly selected patients and found source-specific coverage and discordance. PCORnet's ADAPTABLE phenotype study [R08] also documents the distinction between a harmonised schema and the actual quality of its contents. These are precedents for distinguishing metadata and transport from the clinical usefulness of a reconstructed fact. They do not prove IML's specific hypotheses.

The five interoperability layers already defined in Part III remain. Each can be examined on the same event: technical delivery, semantic preservation, organisational workflow, institutional authority and effective clinical/public-health use. Privacy and authorised access delimit what may be observed; they must never be treated as obstacles to evade.

## 3.10 Transition to the IML Framework

Part III has reframed interoperability as a multidimensional ecosystem capability. Technical exchange remains essential, but it becomes only one component of a broader maturity model that also includes meaning, workflow, institutional engagement, clinical context, public health value and trust.

The following part will translate this understanding into the IML Framework. It will define the domains through which ecosystem maturity can be assessed, documented and progressively improved.

| Layer | Core question |
| --- | --- |
| Clinical and public health | Does information improve care, prevention, surveillance or learning? |
| Institutional | Are institutions ready and willing to collaborate? |
| Organisational | Do workflows, roles and responsibilities support action? |
| Semantic | Is meaning preserved across systems and contexts? |
| Technical | Can systems exchange information securely and reliably? |

## Key Messages - Part III draft

Interoperability is not only data exchange; it is the preservation of meaning, trust, context and usefulness across boundaries. • Technical interoperability is necessary but insufficient. • IML proposes five interacting layers: technical, semantic, organisational, institutional, and clinical/public health interoperability. • Institutional interoperability is proposed as a measurable dimension of ecosystem maturity. • Mature interoperability includes limits, authorisations and safeguards; unrestricted sharing is not the objective.

## 3.11 Relationship to established health-information maturity models (formerly second 3.9)

IML is complementary to pre-existing approaches, including the WHO–ITU National eHealth Strategy Toolkit (2012), MEASURE Evaluation HIS Interoperability Maturity Toolkit (2019), and the WHO Global Digital Health Monitor. These frameworks address governance, human resources, strategy, infrastructure, legal arrangements, standards and implementation capacity.

IML proposes a complementary emphasis on preservation of clinical context, pathway-level evidence, institutional documentary reliability, substantive answerability and traceable correction. These are hypotheses for comparative validation, not evidence of methodological superiority. Annex J documents the conceptual crosswalk and its limitations.

# PART IV

## The IML Framework

"A maturity framework should not decide who is best. It should help each ecosystem understand what to improve next."

## 4.1 Why a maturity framework?

The preceding parts established the conceptual foundations of IML. Health is the objective. Trustworthy information is the foundation. Interoperability is the path through which information can become shared knowledge and support better decisions.

A conceptual framework alone, however, is not sufficient. Health Information Ecosystems require instruments that make progress visible, comparable over time and actionable. A maturity framework provides such an instrument when it is designed not as a ranking device, but as a structured method for understanding strengths, weaknesses and realistic next steps.

IML therefore uses maturity assessment as a means of continuous improvement. Its purpose is to help ecosystems identify where information loses meaning, where governance is incomplete, where trust is fragile, where technical exchange is insufficient and where institutional collaboration remains underdeveloped. The maturity score is not the objective. The improvement pathway is.

## 4.2 From ranking to continuous improvement

Many maturity models create an implicit hierarchy. Countries, organisations or programmes are compared according to scores that may be attractive for communication but insufficient for transformation. Such comparisons can be useful when they stimulate learning, but they become counterproductive when they obscure context.

IML adopts a different philosophy. Its purpose is not to classify countries as successful or unsuccessful. Every ecosystem is historically, legally, economically and institutionally specific. A high-income country may possess sophisticated infrastructure while remaining fragmented. A lower-resource country may lack advanced systems while demonstrating strong institutional alignment and pragmatic interoperability.

For this reason, IML assessment should always lead to three practical questions: Where are we today? What should improve next? How can progress be measured over time? This approach transforms maturity assessment into a cycle of learning rather than a competition.

## 4.3 The six IML domains

The IML Framework is organised around six core domains. These domains provide the main structure for assessing the maturity of Health Information Ecosystems.

Domain 1: Governance and Standards. Domain 2: Technical Interoperability. Domain 3: Identity, Consent and Trust. Domain 4: Adoption and Use. Domain 5: Security and Resilience. Domain 6: Feedback, Correction and Learning.

These domains should not be interpreted as isolated compartments. They interact continuously. Governance influences technical choices. Identity and consent influence trust. Adoption determines whether standards become useful in practice. Security protects continuity. Feedback and correction allow ecosystems to learn. Together, the six domains form a practical architecture for improvement.

## 4.4 Domain 1 - Governance and Standards

Governance determines how decisions are made, who is responsible, how conflicts are resolved and how standards are selected, maintained and implemented. Without governance, interoperability may remain a technical aspiration without institutional authority.

This domain examines national or regional strategies, standards governance, terminology policies, implementation guides, public accountability mechanisms and transparent decision-making. It also considers whether governance includes clinicians, patients, laboratories, payers, researchers, software developers and public authorities.

A mature ecosystem does not merely publish standards. It defines how standards are chosen, updated, implemented, monitored and corrected. Governance gives interoperability a memory, a direction and a method of accountability.

### 4.4.1 GOV-TRN-01 — Governance of continuing professional education

Governance and Standards encompasses standards, responsibilities, oversight, institutional coordination, and continuing professional education for healthcare personnel. Training is an institutional responsibility, not merely an individual obligation.

GOV-TRN-01 assesses whether responsible public authorities and healthcare organisations establish, finance, maintain and evaluate role-appropriate training for clinical and non-clinical personnel in the safe and clinically meaningful use of health information systems and interoperable workflows.

Assessment questions include: Is an accountable body designated? Are role-specific skills and training requirements defined? Are protected time, funding and equitable access available? Are curricula revised in response to standards, incidents and clinical changes? Is programme performance independently reviewed and corrected?

Potential evidence includes published policies and role assignments; budgets and training plans; dated curriculum versions; delivery and access records across professional groups; and independent programme reviews. Governance documents demonstrate organisational capacity, but do not by themselves prove professional competence or improved patient outcomes.

## 4.5 Domain 2 - Technical Interoperability

Technical interoperability concerns the capacity of systems to exchange information through reliable, documented and secure mechanisms. It includes APIs, messaging standards, data transport, identifiers, infrastructure, network availability and system integration.

This domain does not evaluate technology for its own sake. A technically sophisticated system may still fail when exchanged information is incomplete, poorly governed or clinically meaningless. Conversely, simple technical solutions may create significant value when they support real workflows and are embedded in strong governance.

IML therefore evaluates technical interoperability according to its contribution to meaningful information movement across the ecosystem.

## 4.6 Domain 3 - Identity, Consent and Trust

Health information cannot circulate responsibly without reliable mechanisms for identity, consent, authorisation and trust. Identity associates information with the correct person, professional or organisation. Consent and authorisation define the permitted purpose and scope of access. Trust determines whether these mechanisms are accepted as legitimate, correctable and accountable.

### 4.6.1 From national identification to continuity across studies

IML does not propose replacing national identity systems. It explores how recognised national identifiers could contribute to a future universal health and research number for authorised multicentre, longitudinal and epidemiological studies, while national authorities retain control over their own identity systems.

This direction complements the World Bank Group Identification for Development (ID4D) initiative. ID4D provides principles for inclusive, secure, interoperable and accountable identification. IML applies those principles to the narrower problem of health information continuity, research linkage, correction and clinical context.

### 4.6.2 National systems already follow different models

A universal model cannot assume that every country uses the same kind of identifier. In France, the Identite Nationale de Sante (INS) is constituted by an INS matricule based on the NIR or NIA and authoritative identity traits. Sweden uses the personnummer, which visibly represents date of birth and legal sex. Germany uses the lifelong Krankenversichertennummer (KVNR) for healthcare purposes, alongside other administrative identifiers.

These examples show that the future IML number should not copy one national syntax. It should provide a governed international namespace capable of recognising the authorised source and jurisdiction while preserving the authority and legal meaning of the national identifier.

### 4.6.3 Conceptual structure of a future universal number

An illustrative IML structure could combine: (1) the country or jurisdiction namespace, (2) the type of authorised national identifier, (3) a governed geographic or jurisdictional reference, and (4) a protected keyed cryptographic digest. The visible identifier should not contain an IML software-version prefix. Algorithm version, key version, issuing service and status should be recorded in protected metadata so that technical evolution does not silently change the

person-level reference. The geographic element requires particular caution. Issuing geography, place of birth, residence, care site and study site are different concepts. The technical specification must select a stable and legitimate reference and keep more precise location data outside the visible number when they would increase re-identification risk.

The resulting number would remain regulated personal data. A cryptographic digest or pseudonym does not create anonymity when authorised reconciliation, correction or linkage remains possible. Personal identity data may be used or retained only where lawful, necessary, proportionate and governed.

### 4.6.4 Number, token, certificate and carrier are not the same

IML distinguishes five elements: the verified identity; the national or local identifier; the future universal health and research number; the access token or verifiable certificate; and the carrier mechanism. A QR code, digital wallet or mobile application is only a carrier. It should present a temporary, signed, auditable and revocable token or certificate, never sensitive identity or health information in clear text.

The WHO Global Digital Health Certification Network (GDHCN) is relevant as a trust infrastructure for verifying health documents and certificates across participating institutions and borders. It is not a global identity registry. IML should study compatibility with GDHCN trust and public-key mechanisms while preserving the distinction between document verification, person identification and authorisation.

### 4.6.5 Uses, safeguards and research status

Potential uses include longitudinal record linkage, prevention of duplicate enrolment, connection of clinical, laboratory, imaging and biobank records, AMR/BMR case review, public-health studies and multicentre epidemiological research. The number should support correction and reconciliation rather than create irreversible matches.

Any implementation would require a clear legal basis, ethics review, privacy and cybersecurity assessment, governance of issuing authorities and cryptographic keys, transparent correction and grievance procedures, safeguards against exclusion or surveillance, and accountable human oversight. Study-specific aliases may remain appropriate where investigators do not need access to the stable universal number.

At this stage, the universal health and research number is an IML research proposal, not an operational international standard. Its algorithms, database representation, FHIR and CDISC mapping, key governance, token workflow and pilot pathway are developed in the companion Technical Manuscript.

## 4.7 Domain 4 - Adoption and Use

Interoperability is only meaningful when it is used. Many systems are technically capable of exchanging information but remain underused because workflows, incentives, training or professional trust are insufficient.

This domain evaluates whether interoperable services are adopted by clinicians, patients, laboratories, payers and public health authorities. It examines usability, workflow integration, training, incentives, professional acceptance and perceived usefulness.

A mature ecosystem reduces the burden on professionals rather than adding new administrative complexity. Adoption should therefore be assessed not merely by connection rates, but by whether information exchange improves decisions, saves time and supports safer care.

Adoption should also include professional role alignment. Digital tools are used by professions whose training, legal responsibilities, access rights, remuneration and status may not correspond to the real distribution of work. IML should assess whether doctors, nurses, pharmacists, laboratory professionals, allied health professionals, public health workers, data professionals and administrative actors are trained and authorised to contribute appropriately to information quality, correction, interpretation and reuse.

### 4.7.1 ADP-TRN-01 — Demonstrated professional competence

The companion indicator ADP-TRN-01 tests whether professionals can actually retrieve, interpret, communicate and correct health information in representative workflows. Suitable evidence includes competency assessments, observed workflow exercises, documented support needs, refresher training and improvements after incidents.

Attendance, enrolment and certificates alone cannot establish competence. GOV-TRN-01 and ADP-TRN-01 should be assessed separately and tested with independent reviewers; both remain non-scored pending methodological validation.

## 4.8 Domain 5 - Security and Resilience

Health Information Ecosystems require security because health information is sensitive. They also require resilience because health services must continue during disruptions, cyberattacks, disasters or institutional failures.

This domain examines cybersecurity, continuity planning, incident response, data backup, service availability, audit trails and recovery mechanisms. Security should enable responsible information use rather than merely prevent exchange.

## 4.9 Domain 6 - Feedback, Correction and Learning

No Health Information Ecosystem is perfect. Errors occur. Data become outdated. Standards evolve. Clinical knowledge changes. A mature ecosystem must therefore be able to detect, correct and learn from its own limitations.

This domain evaluates mechanisms for data correction, patient feedback, professional feedback, incident reporting, quality monitoring, outcome measurement and continuous improvement. It also includes the capacity to revise indicators, update implementation guides and document lessons learned.

Feedback transforms interoperability from a static infrastructure into a learning system. Without correction, errors circulate. With correction, information becomes more trustworthy over time.

### 4.9.1 Operational criteria for correction and institutional learning

| Code | Criterion | Operational meaning |
| --- | --- | --- |
| LRN-1 | Error detection and reporting | Mechanisms for detecting, reporting and investigating data, workflow or interoperability errors. |
| LRN-2 | Continuous improvement | Use of incidents, audits, outcomes, user feedback and interoperability indicators to change practice or systems. |
| LRN-3 | Traceable correction and reuse | Correction, versioning and traceable reuse of information already held in databases and reused across systems. |
| LRN-4 | Institutional documentary reliability | Whether official references remain accessible, precise, current, attributable, coherent and correctable over time. |
| LRN-5 | Institutional responsiveness and answerability | Demonstrated capacity to receive, examine and substantively answer relevant documented inquiries, and to act on authoritative findings, warnings and recommendations. |

LRN-5 assesses substantive institutional response and corrective follow-through rather than the mere existence of an address or acknowledgement. Courts of audit, parliamentary bodies, regulators, ombuds institutions and comparable independent bodies may provide primary evidence when their findings document repeated deficits in review, enforcement, correction or follow-through.

Persistent silence or inaction may be described by its observable consequences only when the evidence supports that interpretation; a lack of published response does not, by itself, establish misconduct, motive or the absence of internal work.

## 4.10 Cross-cutting dimension - Institutional Engagement

The six domains describe core components of maturity, but IML also recognises cross-cutting dimensions that influence all domains. Institutional Engagement is the first of these dimensions.

Institutional Engagement refers to the willingness and capacity of organisations to participate in dialogue, share expertise, respond to collaboration requests, contribute to shared governance and engage in practical implementation. Technical readiness without institutional engagement may produce formal interoperability with limited real-world effect.

IML proposes that Institutional Engagement should be studied as an independent determinant of interoperability maturity. It should not be used to criticise specific institutions. Rather, it should help understand why some ecosystems transform available standards into practice while others remain fragmented despite technical resources.

## 4.11 Cross-cutting dimension - Payer Interoperability

Public insurers, national health services, private insurers and mutual organisations are not peripheral actors. They possess longitudinal information about care pathways, reimbursement, chronic disease management, prevention programmes and health system utilisation.

Payer interoperability therefore deserves explicit attention. In many ecosystems, clinical data and financing data remain separated even when both concern the same patient journey. This separation may limit prevention, continuity of care, evaluation of outcomes and understanding of system performance.

IML does not propose unrestricted exchange between payers and clinical care. On the contrary, it emphasises governance, proportionality, patient rights and purpose limitation. The question is not whether all payer information should circulate. The question is which information, under which conditions, can responsibly support better health.

## 4.12 Cross-cutting dimension - AI Readiness

Artificial intelligence increasingly depends on the quality of Health Information Ecosystems. AI systems trained or deployed on fragmented, biased or poorly contextualised information may amplify existing weaknesses. Conversely, trustworthy, interoperable and well-governed information can support safer and more useful AI.

AI Readiness therefore should not be limited to the presence of algorithms. It should evaluate data quality, context preservation, governance, transparency, human oversight, auditability, bias monitoring and clinical responsibility.

Within IML, AI is considered an ecosystem actor and an analytical instrument. It does not replace scientific judgment, clinical responsibility or ethical governance.

## 4.13 The IML maturity logic

The IML Framework does not assume a single path to maturity. Different ecosystems may progress in different sequences. Some may begin with governance. Others may begin with basic technical exchange. Others may prioritise identity, cybersecurity or specific clinical use cases.

The maturity logic is therefore progressive. Each assessment should identify the current profile of the ecosystem, the most relevant next step and the evidence required to measure progress. This approach allows IML to support both low-resource settings and highly digitalised but fragmented systems.

Maturity should be understood as the capacity to learn, adapt and improve, not as the possession of a fixed technological architecture.

### 4.13.1 Operationalise the existing six domains without replacing them

| Domain | Reconstructibility question |
| --- | --- |
| Governance and Standards | Can the relevant population and sources be enumerated, responsibilities identified, and information lawfully obtained under consistent definitions? |
| Technical Interoperability | Can original clinical meaning, temporal sequence and provenance be correctly retrieved and reconciled across systems? |
| Identity, Consent and Trust | Can the same person and episode be linked accurately without unjustified disclosure, false merges or missed links? |
| Adoption and Use | Can actual review, interpretation, decision, justified non-action and indicated execution be distinguished? |
| Security and Resilience | Can data integrity, access restrictions, failures, recovery, and continuity over time be observed and audited? |
| Feedback, Correction and Learning | Can independent reviewers repeat the reconstruction, identify errors, request and verify corrections, and reanalyse outcomes? |

Institutional responsiveness, professional education, payer information, equity, patient participation and AI readiness remain cross-cutting. Log volumes, attestations and clinical outcomes are not interchangeable. AI may help retrieve, code and compare evidence, but independent human adjudication remains essential. Public data must not include identifiable patients.

The professional education constructs GOV-TRN-01 and ADP-TRN-01 remain distinct: provision of education does not establish competence, and recorded attendance does not prove a change in patient care. The institutional answerability and harm/redress workstreams remain within learning. Security, legitimacy, patient rights and resource diversity continue to limit which comparisons are meaningful. The new event-level measures are attached to the domain structure and do not replace it.

## 4.14 Transition to the methodology

Part IV has introduced the conceptual structure of the IML Framework. The next part translates this structure into methodology. It will address indicators, evidence grading, data sources, scoring philosophy, weighting, validation and the role of expert review.

The transition from framework to methodology is essential. Without methodology, concepts remain inspirational. With methodology, they become discussable, testable and improvable.

The purpose of the next part is therefore to transform the IML vision into an assessment process capable of supporting continuous improvement.

A six-domain hexagon should be created for this section. The central concept should be Health Information Ecosystem. Around it: Governance and Standards; Technical Interoperability; Identity, Consent and Trust; Adoption and Use; Security and Resilience; Feedback, Correction and Learning. Three cross-cutting bands should surround the hexagon: Institutional Engagement, Payer Interoperability and AI Readiness.

## Key Messages - Part IV

The IML Framework is designed for continuous improvement rather than country ranking. • The six IML domains provide a practical structure for assessing Health Information Ecosystem maturity. • Governance, standards, technology, identity, adoption, security and feedback must be evaluated together. • Institutional Engagement, Payer Interoperability and AI Readiness are cross- cutting dimensions that influence all domains. • Maturity should be understood as the capacity of an ecosystem to learn, adapt and improve over time. • Adoption and use require alignment between digital tools and the real distribution of professional roles, responsibilities, access rights and training.

# PART V

## Methodology

A maturity framework is useful only if it helps institutions understand where they are, what

should improve next and how progress can be demonstrated over time.

## 5.1 Why methodology matters

The previous parts established the conceptual foundations of IML. Health comes before technology. Health information should be understood as part of an ecosystem. Interoperability should be assessed not only as a technical capacity, but as a practical condition for transforming fragmented information into trusted knowledge that can protect health.

These principles require a methodology. Without methodology, IML would remain a vision. With methodology, it becomes a tool for structured assessment, discussion, comparison over time and continuous improvement.

The purpose of the IML methodology is not to produce a political ranking of countries or institutions. Its purpose is to support learning. A maturity assessment should help an ecosystem understand its strengths, identify its bottlenecks and define realistic next steps. For this reason, IML treats measurement as the beginning of improvement, not as its conclusion.

## 5.2 From concepts to indicators

Every maturity framework depends on the quality of its indicators. Indicators should not merely count the existence of digital tools. They should assess whether the ecosystem is capable of producing, validating, exchanging, interpreting and reusing trustworthy information in ways that improve health.

IML therefore proposes that each indicator should be designed according to five criteria.

1. Relevance: the indicator should be clearly linked to the protection or improvement of health. 2. Measurability: the indicator should be assessable through documented evidence rather than general impressions. 3. Comparability: the indicator should allow comparison over time and across contexts without ignoring national diversity. 4. Actionability: the indicator should point towards a possible improvement pathway. 5. Transparency: the rationale, evidence and scoring logic should be understandable to external reviewers.

The indicator is therefore not a bureaucratic unit. It is a bridge between a concept and an action. If an indicator cannot guide improvement, it should not be retained.

Performance and documentary confidence. IML distinguishes the proposed performance of a Health Information Ecosystem from the confidence of the evidence supporting that proposal. Strong evidence may document weak performance, while a high provisional score may remain unreliable when it is supported only by policy statements or generic sources. Documentary confidence must therefore never be used as a positive component of the country performance score.

### 5.2.1 Four complementary instruments of the IML framework

The historical six-domain framework and four operational protocols serve different levels of the same question.

| Component | Unit of analysis | Function | Output and boundary |
| --- | --- | --- | --- |
| IAF-1.0, Institutional Auditability Framework | Documentary source and its evaluation | Reliability, access, precision, attribution, maintenance, disclosed limitations and adverse findings, reproducibility | Audit of evidence; not clinical performance or a national rating |
| CPRI-0.1, Clinical Pathway Reconstructibility Index | Trial-derived information requirement, study and territorial finding | Extract and define the information a clinical question requires; audit documentary support | Requirement catalogue, source mappings and evidence statuses; no patient completeness percentage |
| EVP-1.0, Empirical Validation Protocol | Indicator in a precisely specified population, period and setting | Record measured numerators/denominators, provenance, method and validation | Individual observed indicators with uncertainty; contextual figures separate |
| RIR-0.1, Randomisation and Information Reconstructibility | Same eligible episodes across A/B/C plus six-domain evidence profile | Test reconstruction with routine fragmented and reconciled sources; compare bounded sites | Paired reconstruction estimates and error profile; documentary levels remain separate |

Proposed working revision: a shared measurement vocabulary and crosswalk, not a new fifth score. Existing identifiers and versions remain immutable. IAF qualifies evidence used by all components; CPRI specifies requirements before a sample is drawn; EVP records measurements and validation; RIR supplies the common comparative design. IAF does not inflate CPRI, nor can a CPRI documentary finding be counted as an EVP observation. A RIR measurement may operationalise a CPRI requirement; it is recorded once and linked to both, with existing EVP definitions maintained only where the estimand matches.

IAF qualifies evidence, CPRI specifies the information functions required by clinical questions, EVP records measured functioning of information pathways, and RIR tests paired reconstruction of the same historical cases. None is a substitute for the full IML assessment framework, nor for the independent software and chain audit. The operational companion report of 19 December contains the full crosswalk for the 23 EVP, 12 CPRI (11 common and one supplementary) and 11 RIR indicators. Retain the legacy identifiers, version changes and incompatible time windows; do not silently overwrite prior assessments.

## 5.3 Evidence before opinion

IML should avoid relying exclusively on self-declaration. Expert opinion is valuable, especially when evaluating institutional engagement, clinical workflows or emerging practices, but it should be distinguished from documented evidence.

For this reason, each assessment should record the type of evidence supporting every indicator. Possible evidence categories include policy documents, legislation, technical documentation, implementation reports, scientific publications, audit results, interviews, public datasets and direct demonstration of operational capability.

The same score may have different credibility depending on the strength of the supporting evidence. A documented national implementation should not be treated in the same way as an aspirational policy statement. Conversely, the absence of published documentation does not necessarily mean the absence of capability. It means that the level of evidence is uncertain and should be explicitly recorded.

## 5.4 Proposed evidence grading

IML proposes a simple evidence grading system for early versions of the framework. This system can be refined during external review.

| Grade | Evidence level | Interpretation |
| --- | --- | --- |
| E0 | No evidence identified | No public or provided evidence supports the indicator. |

| Grade | Evidence level | Interpretation |
| --- | --- | --- |
| E1 | Statement or intention | A policy statement, strategy or declaration exists, but implementation is not documented. |
| E2 | Partial implementation evidence | Pilot projects, local implementation or limited operational evidence exist. |
| E3 | Documented operational implementation | The capability is implemented and documented in routine practice. |
| E4 | Evaluated implementation | The implementation has been evaluated, audited or described in scientific or institutional reporting. |
| E5 | Mature and reusable evidence | Evidence demonstrates sustained use, governance, monitoring and capacity for reuse or replication. |

This grading system should not be confused with scientific certainty. It is a practical method for distinguishing between absence of evidence, evidence of intention, evidence of implementation and evidence of mature use.

## 5.5 Scoring philosophy

IML scoring should reflect progressive maturity rather than binary compliance. An ecosystem should not be described as simply interoperable or non-interoperable. Most systems are partially mature. They may be advanced in technical infrastructure while weaker in institutional engagement. They may possess strong governance but limited semantic interoperability. They may support hospital exchange while neglecting primary care, public health or payer interoperability.

For this reason, IML proposes a maturity scale that recognises progression.

| Maturity level | Name | Description |
| --- | --- | --- |
| Level 0 (revised) | Documented absence | Evidence establishes absence in the defined scope. Unknown/undocumented is ND, outside this scale. |
| Level 1 | Initial | The capability exists in intention or design. |
| Level 2 | Emerging | Pilot implementations or limited operating capability. |
| Level 3 | Operational | The capability is routinely used within the defined scope. |
| Level 4 | Integrated | The capability is coordinated across relevant ecosystem boundaries. |
| Level 5 | Learning ecosystem | The capability supports monitoring, feedback, reuse and continuous improvement. |

The highest level is deliberately not named perfect. It is named learning ecosystem. This reflects the IML philosophy: maturity is not the end of change, but the capacity to keep improving.

### 5.5.1 Separate maturity, evidence, audit confidence and performance

The original E0–E5 evidence codes remain documentary descriptors; E0 means no evidence identified, not loss or zero capability. The original capability scale 0–5 is retained with zero reserved for documented absence within a stated scope and ND for not determined. The RIR contextual L0–L4 levels are a separate provisional evidentiary maturity rubric: L0 documented absence, L1 design, L2 demonstrated bounded capability/monitoring, L3 paired episode audit, L4 independently reproduced audit. ND is not a numeric level. A grade is an ordinal descriptor, not a performance percentage.

Historical 0–100 scores are retained in a labelled archive, with the original versions and sources. The public headline should show six domains and their evidence status, measured indicators and scope, and unresolved requirements rather than a single number for territorial performance. Do not convert L0–L4 to /100 or rank territories by an unvalidated /24 subtotal. IAF documentary reliability may be excellent even when documented performance is poor. Quantitative empirical rates require a real denominator; no mean based on missing values or non-applicable measures. Distinguish no review, internal review, accessible reproducibility package, and actual independent reproduction. No automatic score promotion follows from publication.

## 5.6 Country profiles rather than country rankings

Country rankings can attract attention, but they often simplify complex realities. IML should avoid reducing health information ecosystems to a single competitive score. A country may be strong in microbiology surveillance but weak in payer interoperability. Another may have advanced digital identity but limited clinical context preservation. A third may have modest resources but strong institutional engagement and rapid learning capacity.

IML therefore proposes country profiles rather than simple rankings. A profile describes maturity across multiple domains and identifies priority pathways for improvement. This approach is more respectful of national diversity and more useful for policy action.

The purpose is not to decide which country is best. The purpose is to understand what each ecosystem can improve next.

### 5.6.1 Complementarity with the Global Digital Health Monitor and maturity dashboards

IML country profiles should not duplicate the Global Digital Health Monitor (GDHM) or other high-level digital health maturity dashboards. Their purpose is not to replace instruments that monitor national digital health capacity, but to add a clinically oriented and ecosystem-oriented layer of interpretation. Where existing tools describe whether digital health capacity exists, IML examines how that capacity performs in concrete information pathways, such as the AMR/BMR demonstrator.

This distinction should remain explicit in every IML assessment: existing maturity dashboards describe digital health capacity, while IML examines interoperability usefulness, clinical context preservation, feedback, correction, payer interoperability and learning in concrete health information pathways.

### 5.6.2 Comparative positioning: GDHM and IML

A reviewer may ask why IML should not simply copy the Global Digital Health Monitor. The answer is that GDHM and IML do not answer the same question. GDHM monitors the enabling environment and maturity of digital health at country, regional and global levels. IML examines whether that capacity preserves clinical meaning, context, trust, auditability and usefulness in concrete health information pathways.

| Comparison point | Global Digital Health Monitor (GDHM) | Interoperability Maturity Lab (IML) |
| --- | --- | --- |
| Primary purpose | Monitors digital health maturity and the enabling environment at country, regional and global levels. | Assesses whether health information ecosystems transform fragmented information into trustworthy, contextualised and actionable knowledge. |
| Unit of analysis | Countries, regions and year-on-year progress. | Health Information Ecosystems, actors, relationships, information flows and clinical or |
| Core question | How mature is the digital health enabling environment? | bli h lth th Does digital health capacity preserve meaning, context, trust and usefulness across boundaries? |
| Indicator logic | Standardised indicators for governance, strategy, policy, workforce, standards and interoperability, infrastructure, services and applications, with cross-cutting issues such as equity and emerging technology. | Domains and cross-cutting dimensions focused on interoperability usefulness, clinical context, correction, institutional engagement, payer interoperability, AI readiness and technical |
| Role of interoperability | One component of a broader digital health maturity landscape. | lit The central object of analysis: preservation of meaning, context, responsibility and usefulness. |
| Clinical test | Clinical usefulness may be implied, but it is not the main level of analysis. | Use cases such as UTI / MDR E. coli test whether the pathway remains coherent from symptoms to surveillance and learning. |
| Expected output | Dashboards, visualisations and country-level comparisons. | Maturity profiles, bottleneck analysis, improvement pathways, demonstrators and |
| Why not copy GDHM? | GDHM already provides high-level monitoring of national digital health capacity. | i l t ti g id Copying GDHM would duplicate an established instrument. IML adds a complementary clinical and ecosystem layer focused on interoperability |
| Validation status | Country information depends on survey submission | f l Uses evidence grading to distinguish |

| Comparison point | Global Digital Health Monitor (GDHM) | Interoperability Maturity Lab (IML) |
| --- | --- | --- |
| and evidence transparency | official validation processes. The WHO beta platform notes that data are pending review and validation by participating Member States before replacing the existing platform; during this review, visibly government-approved country-level validation appeared limited, with Austria identified as the only | validation, documented implementation, expert-informed evidence, exploratory evidence and research hypotheses. IML can go further where dashboard data are incomplete, pending validation or too high-level for clinical |

This distinction should be maintained in IML communications: existing maturity dashboards describe digital health capacity; IML examines interoperability usefulness in health information ecosystems.

### 5.6.3 Validation status of GDHM data and the added role of IML

The WHO-hosted GDHM beta explicitly signals that data require review and validation by participating Member States before replacement of the existing platform. In the materials reviewed for this manuscript version, government-approved country-level validation appeared limited, with Austria identified as the only clearly government-validated country entry. This observation should be updated as the GDHM validation process evolves.

A reviewer may therefore ask whether IML should simply copy GDHM once more countries are validated. The answer is no. GDHM validation strengthens the global maturity map, but it does not by itself answer whether interoperability preserves clinical context, links laboratory information to diagnosis and treatment, supports correction, or transforms information into usable knowledge in a defined care pathway. IML is designed to examine these deeper questions.

This is the practical niche for IML. Instead of waiting for every national dataset to be officially validated, IML can work with clearly graded evidence: documented facts, government-validated information, expert-informed observations, public documentation, implementation reports and research hypotheses. The result is not a substitute for official validation, but a transparent analytical layer that can reveal what remains unknown and what should be examined next.

This distinction protects IML from premature comparison. A visual map or country note may be useful for orientation, but the scientific value of IML depends on documented evidence, local expertise, versioning, external review and explicit acknowledgement of uncertainty.

Each public country profile should therefore be interpreted through four safeguards: evidence, context, profile and pathway. Evidence means documenting sources, dates, scope and confidence. Context means interpreting maturity within the legal, institutional, economic and clinical environment. Profile means showing strengths and weaknesses across the six domains without reducing the ecosystem to a league table. Pathway means identifying the next realistic improvement and the evidence needed to measure progress.

The public website may present exploratory country notes in order to illustrate how the IML profile logic could be applied. These notes should not be read as formal IML assessments. They are working material intended to organise questions, identify possible strengths and weaknesses, and prepare future evidence review.

### 5.6.4 Public website country notes and assessment status

## 5.7 Weighting and transparency

A maturity framework must decide whether all indicators have equal weight or whether some should contribute more strongly to the overall interpretation. IML should treat weighting cautiously. Premature weighting can create an illusion of mathematical precision. Equal weighting, however, may also be misleading if some dimensions are more important for patient safety, public health or clinical usefulness.

In early versions, IML may use transparent unweighted domain scores while testing alternative weighting models. Future weighting should be justified by expert consultation, empirical validation, clinical relevance and sensitivity analysis. No weighting model should be hidden. Readers should be able to understand how any score was produced.

In IML, transparency is more important than numerical elegance.

## 5.8 Data sources

IML assessments should combine multiple sources. No single source can adequately describe a Health Information Ecosystem. Public documentation may reveal policy and governance. Technical specifications may reveal interoperability capacity. Scientific publications may describe implemented infrastructures. Interviews may reveal institutional readiness. Demonstrations may confirm operational capability. Routine data may show actual use.

A mature assessment should therefore triangulate evidence rather than rely on a single channel. When evidence is missing, uncertain or inaccessible, the assessment should say so explicitly. Lack of transparency is itself relevant to maturity, but it should be interpreted carefully and without assuming institutional failure.

## 5.9 Expert review

Because health information ecosystems are socio-technical systems, multidisciplinary critique is important. Expert review is desirable and independent validation is necessary for claims of independence; neither is a prerequisite for transparently labelled exploratory research. Technical experts may evaluate standards and architecture. Clinicians may assess usefulness and workflow integration. Public health specialists may assess surveillance value. Legal experts may evaluate governance. Patients and civil society may evaluate trust, consent and equity.

IML should therefore encourage multidisciplinary review, without making institutional participation a condition for conducting or reporting appropriately scoped exploratory work. A methodology that excludes clinicians risks becoming technically elegant but clinically weak. A methodology that excludes technical expertise risks becoming aspirational. A methodology that excludes patients risks losing legitimacy.

## 5.10 Validation strategy

The IML methodology should be validated progressively. Initial validation may begin with expert review and comparison with existing frameworks. Subsequent validation should test whether IML assessments identify real bottlenecks and whether recommended actions lead to measurable improvement.

The antimicrobial resistance demonstrator provides an appropriate first validation pathway. AMR requires integration of microbiology, clinical context, treatment, outcomes and public health surveillance. If IML can help clarify the difference between resistant isolates and clinically meaningful infections, it will demonstrate practical value beyond abstract assessment.

Technical implementation of country profiles. IML country profiles may be supported by a structured database and evaluation engine that registers sources, links evidence to indicators, records evidence level, direction, scope and implementation status, and calculates reproducible quality warnings. The engine is intended to provide a documented starting point for research. It does not independently validate a country profile. Interpretation, scoring, correction and publication remain human responsibilities and should be recorded through a versioned review process.

### 5.10.1 Comparative validation and workforce training safeguards

Comparisons of IML with existing instruments should use bounded, clearly specified tracer cases and preserve the original unit of analysis of each instrument. A national maturity criterion cannot be inferred from one isolated dispute or clinical event. Where evidence is inadequate, the criterion should be recorded as not assessable rather than scored negatively.

The protocol should preregister its questions, use dated and attributable evidence, distinguish documentary commitments from operational follow-through, seek independent adjudication of uncertain assessments where feasible, otherwise report single-review status, and evaluate feasibility, missing information and agreement between reviewers.

For professional education, compare GOV-TRN-01 (institutional training capacity) with ADP-TRN-01 (observed competence) in comparable care settings, taking account of professional role, organisational resources and clinical workflow. Do not infer clinical effect from an educational policy or attendance record alone.

### 5.10.2 Randomised research, retrospective research and the reconstructibility audit

#### Distinguish allocation, sampling and information

| Question | Randomised clinical trial | Retrospective routine-data study | IML reconstruction audit |
| --- | --- | --- | --- |
| Starting point | Protocol before enrolment | Recorded events and a prespecified analytic question | Pre-enumerated events and prespecified information requirements |
| Population | Eligible, consenting participants; recruitment may be selective | Target population and observable routine-data frame | Eligibility frame independent of success of retrieval |
| Treatment | Random allocation when feasible and appropriate | Clinically chosen or observed exposure | No treatment allocation or treatment recommendation |
| Measurement | Protocol-defined visits, endpoints and ascertainment | Existing data generated for heterogeneous purposes | Paired ordinary versus reconciled reconstruction, independent reference |
| Main validity | Internal causal validity, adherence and outcome ascertainment; transportability separately | Measurement, selection, confounding, time alignment, positivity | Coverage of frame, verification, uncertainty, reproducibility |
| Output | Treatment effect under the trial design | Descriptive estimates or causal estimates under justified assumptions | Degree and failure modes of clinical information reconstruction |

Randomised trials remain indispensable for many effectiveness and safety questions. Randomisation is not a claim that the participants form a probability sample of all people with a condition. Pragmatic trials may use routine data; retrospective studies may require additional adjudication; observational data are not intrinsically exhaustive or unbiased. A probability sample of episodes improves inference to the enumerated frame, not causal exchangeability between treatment groups. The two forms of randomisation solve distinct problems.

A trial protocol provides a specification of eligibility, treatments and comparators, baseline covariates, outcomes, time zero and follow-up (PICOT and, when relevant, the estimand and analysis plan). It is not a complete record of all people with the condition, not necessarily a complete protocol or data dictionary, and not an independent reference for what happened in routine care.

#### Evidence informing this distinction

Hernán and Robins [R04] formalised target-trial emulation: observational causal analyses must make the hypothetical trial explicit. RCT-DUPLICATE [R05] compared 32 selected drug-trial emulations; overall estimate agreement was 66%. In exploratory post hoc subsets of 16 each, estimate agreement was 88% with closer emulation and 50% when important design elements could not be closely reproduced. This selected sample is not a universal success rate, and the association does not identify fragmentation as the cause. It supports measuring data suitability before attempting causal inference.

Dixon and Apathy [R06] sampled 1,054 patients: 778 had a C-CDA from at least one of two networks; about two-thirds of these had information in only one. The unit was patients, not urinary episodes. Complementarity and discordance motivate a same-patient paired test, not a territorial performance estimate. FDA guidance [R17] highlights suitability of electronic records and claims for particular research purposes. RECORD [R18] provides reporting principles for research using routinely collected data.

IML's contribution is not the invention of target-trial emulation, record linkage, probability sampling or health-information exchange. Its proposed contribution is a structured comparative audit of **the reconstructibility of actual events relative to explicit research-information requirements**, including denominators, transitions, data loss, correction and independent verification. Its incremental validity remains to be demonstrated.

#### Gate before causal research

An authorised and independently verified reconstruction may support a descriptive population study or a separately registered target-trial emulation. It does not by itself establish exchangeability, consistency, positivity, correct time zero, freedom from informative censoring, absence of unmeasured confounding or transportability. If necessary covariates or outcomes cannot be reconstructed, state which question remains unanswerable rather than manufacturing estimates. If a target-trial emulation proceeds, separately specify eligibility, strategies, assignment analogue, follow-up, outcomes, causal contrast, analysis, uncertainty and sensitivity analyses. IML reconstruction is a prerequisite test, not a treatment-effect estimate.

### 5.10.3 The proposed RIR paired audit

#### Enumeration and sampling

Choose a bounded geographical catchment, calendar window and care settings. Start from an independently auditable frame of **all performed eligible examinations or other events**, including negative, mixed, repeated and missing results, and people outside the main exchange network where ascertainable. Count examinations, unique patients and episodes separately. For a urinary tracer, establish residence, laboratory inclusion and exclusions, ascertain hospital and ambulatory sources, separate residents tested outside the area, estimate coverage against independent order/accession/administrative sources where feasible; avoid claiming all clinical UTIs from a culture frame. A population-resident denominator and number tested describe different estimands.

After enumerating the frame, apply an episode rule and randomly sample or conduct a census. Stratify by provider/source, setting, age, coverage/access, relevant phenotype and other justified strata, with known inclusion probabilities and design weights. Retain all sampled cases even if they fail linkage. Oversampling resistant positives is permitted only with explicit weights for the target frame and separate reporting. Do not select only people whose records can be recovered. Establish clinical eligibility from the reference independently of A and B. Report unresolved frame eligibility and limits on coverage; do not disguise an incomplete frame as a census.

#### Three information configurations

- **A — ordinary routine access:** standard lawful retrieval available to a specified professional or authorised researcher at a defined cutoff, using the existing fragmented pathways. Define tools, credentials/permitted purposes, time budget, queries and source list before audit. A is not intentionally handicapped.
- **B — reconciled routine information:** the same episodes and cutoff, using pre-existing records with authorised cross-source linkage, harmonised terminology, deduplication, longitudinal sequencing and provenance. No new patient interview or research-directed examination may be introduced into B. Define cost/time and permitted access. Record ambiguous matches and conflicts; reconciliation can worsen correctness.
- **C — independent adjudication:** reviewers use authorised original sources, laboratory accession records, care records and permitted supporting records with a prespecified evidence hierarchy. C is a reference standard with its own missingness, not omniscient clinical truth. Any new clarification must be labelled and never silently added to A/B; distinguish reference-only clarification from historical record reconstruction. Blind reviewers to A/B outputs and each other's assessments where feasible; adjudicate conflicts. Separate verification of historical information from contemporaneous patient outcome.

A and B use identical prespecified requirements, eligible sampled episodes and temporal windows. The audit measures reconstruction at the fixed study cutoff, not necessarily what was available to the treating professional at the time. For the latter, reconstruct historical release and access times separately. Budget and authorisation differences must be reported; a difference is not automatically attributable solely to technology.

#### Primary quantities

For N confirmed eligible pre-enumerated sampled episodes, define C_A(i) and C_B(i) as 1 if every applicable prespecified requirement is verified correct and interpretable against C, otherwise 0 for the **verified success indicator**. Non-success includes unresolved reference or unavailable records; classify explicitly rather than calling all of them clinical failure. Report verified complete, verified incomplete/incorrect, and unresolved separately, and per-requirement results. Structural N/A is allowed only by a frozen rule (e.g. repeat test not indicated), never because the record is missing.

R_A = 100 × sum(C_A) / N. R_B = 100 × sum(C_B) / N.

Paired fragmentation difference Δ = R_B − R_A, in percentage points. Preserve the existing RIR-EMP-04 code; use the neutral term paired fragmentation difference (formerly penalty) because Δ may be negative. With unequal sampling probabilities, estimate weighted proportions using the same weights and denominator for both. Publish a paired two-by-two table: complete in both, A only, B only, neither; also report unresolved counts and missingness by configuration. For paired design-weighted estimates use design-consistent bootstrap or variance estimation respecting clusters; for simple independent episode sampling use a paired confidence interval, not two independent binomial tests. Cluster repeated episodes within person/laboratory when appropriate.

If u_A and u_B episodes have unresolved reconstruction status (not verified complete or verified incomplete), report lower/upper success bounds [verified complete/N, (verified complete + unresolved)/N] in each configuration and the conservative difference interval from opposing bounds. If the eligibility of U sampled screened episodes remains unresolved, report it separately and show denominator sensitivity over N+U (worst/best case conditional on their eligibility); exclude only confirmed ineligible episodes with reasons. Frame coverage uncertainty is additional and cannot be solved by interval calculation within the sample.

A positive Δ is evidence of a reconstruction difference under the audited information/access conditions, not of avoided clinical harm or a treatment effect. Do not multiply by costs or infer causality without a separate design. Report actual resource/time costs as distinct descriptive outputs.

#### Required subsidiary indicators

Frame coverage (RIR-EMP-01), A/B verified completeness (02/03), paired difference (04), independently validated link precision and recall (05/06), result-to-review/decision reconstruction (07), verification of indicated change execution (08), integrity/continuity (09), independent agreement including disagreements (10), and unresolved eligibility/reference (11). These are not additive or equal in units. CPRI-07 expands to chronological anchors: collection, AST release, receipt/review, initial therapy, result-informed decision and execution if indicated; preserve the distinction between the CPRI relationship and RIR's narrower actionable decision denominator. Record justified no-change and unknown action separately. Prescription, dispensing, administration and ingestion are distinct.

### 5.10.4 Open reproducibility, independence and validation status

The scientific programme must not wait for institutional endorsement that may never arrive. Open scientific reproducibility is an operational objective on which IML can act: preregister questions and estimands; preserve source versions and extraction dates; provide algorithms, mappings, synthetic test cases, exclusion rules, aggregate numerators and denominators, uncertainty analysis and a correction register; record AI use, manual review and conflicts of interest. For public-source work, a single analyst can publish a bounded preliminary result and invite correction. Where legally permissible, provide enough material for others to rerun the analysis. Protected data remain inside authorised environments; publicly release code and checked aggregates only.

Internal reproducibility (rerunning the same workflow) and methodological transparency are not independent validation. Where a second reviewer or independent reference is unavailable, state the limitation, use a transparent provisional adjudication and sensitivity analyses, and do not label it independent agreement or L4. If there is no defensible reference C, the paired reconstruction comparison remains an exploratory feasibility analysis, not a validated RIR performance estimate. No participation, institutional collaboration, ethics permission or dataset access is implied. Research involving identifiable clinical data still requires the appropriate authorisations, safeguards and scientific governance. No self-assessment can waive clinical safety, regulatory or legal obligations.

## 5.11 Versioning and reproducibility

The IML framework should evolve through versioned releases. Each version should document changes in definitions, indicators, scoring logic and evidence requirements. This is essential for reproducibility. If a country assessment changes over time, reviewers should be able to determine whether the change reflects real progress or a modification of the methodology.

Version control also supports scientific humility. IML should not claim to be complete at its first release. It should be designed to learn from critique, implementation and empirical testing.

### 5.11.1 Institutional answerability as observable evidence

LRN-5 can be interpreted on a provisional 0–100 continuum: substantial and timely answers with demonstrable corrective follow- through at the upper end; delayed or incomplete but usable responses at intermediate levels; acknowledgement without a substantive answer at the lower end; and persistent non-response after verifiable receipt and reasonable opportunity at zero.

Cases beyond an institution’s remit, without sufficient evidence or without verified receipt should be marked not assessed. Automated acknowledgements are not equivalent to substantive institutional answers. Comparisons must account for legal constraints, confidentiality and differences between internal and publicly visible action.

### 5.11.2 Patient harm, redress and learning

IML will examine a comparative patient-safety question at the intersection of rights, accountability and learning: when a patient experiences harm associated with care, what happens next? The workstream will describe how health systems enable

explanation and review of the event, access to remedies or compensation, and the conversion of individual incidents into organisational learning. The initial comparison will examine the following dimensions without presuming that one national model is superior:

- Accessibility of the remedy or redress pathway, including cost, procedural complexity and whether legal representation

is required.

- Burden of proof and causal standards, including the distinction between fault-based, avoidability-based and no-fault

approaches.

- Timeliness from notification or claim to investigation, decision and payment or other resolution. • Scope of redress, including financial compensation, rehabilitation, support, explanation and other forms of repair. • Disclosure, candour and practical access to the clinical record and investigation findings. • Independence of assessment, expert review and availability of appeal or reconsideration. • Equity of access, including whether socioeconomic position materially affects the ability to obtain review or redress. • Learning loop, including whether incidents, complaints or claims are systematically converted into patient-safety

improvement and recurrence prevention. Evidence policy. The first phase will privilege official legal and administrative documentation, patient-safety authorities and peer-reviewed literature. Legal entitlement will be distinguished from operational accessibility. High reporting or compensation volumes will not automatically be interpreted as poor quality because they may also reflect transparency, detection or easier access to redress. Where evidence is incomplete or incomparable, the limitation will be stated explicitly. The WHO Patient Safety Rights Charter provides an initial international rights frame for the study. National compensation, complaint, regulatory and patient-safety systems will be mapped as source classes, but inclusion in the map does not imply a maturity judgement. Comparative interpretation will remain descriptive until the protocol has undergone review.

## 5.12 Methodological limitations

Every maturity framework has limitations. Some indicators may be easier to measure in high-resource countries than in low-resource settings. Publicly available information may be incomplete. Institutional engagement may be difficult to quantify. Legal frameworks may differ substantially across countries.

Implementation may exist locally without national documentation. Conversely, national strategies may exist without meaningful operational use.

IML should make these limitations visible rather than conceal them. A transparent limitation strengthens a methodology more than an unjustified claim of certainty.

## 5.13 Transition to the demonstrator

The methodology described in this part provides the bridge between concept and implementation. It transforms the IML vision into a structured assessment process. The next step is to test this process against a concrete health problem where interoperability matters directly.

Antimicrobial resistance provides that test. It is global, clinically meaningful, scientifically documented and highly dependent on the integration of information across laboratories, clinicians, public health authorities and health systems. For this reason, the next part applies the IML perspective to AMR and multidrug-resistant bacteria as the first demonstrator of the framework.

Measure -> Understand -> Recommend -> Implement -> Evaluate -> Learn

## Key Messages - Part V

The purpose of IML methodology is continuous improvement, not ranking. • Indicators should be relevant, measurable, comparable, actionable and transparent. • Evidence grading should distinguish intention, implementation and evaluated routine use. • Country profiles are more useful than league tables. • Weighting should remain transparent and subject to validation. • Methodological humility is essential for scientific credibility. • AMR provides the first practical validation pathway for the IML framework.

## 5.13 Measuring Health Information Loss, Clinical Reconstructibility and the Value of AI

IML Health proposes the empirical measurement of health information loss rather than assuming that a data repository's internal quality establishes complete coverage of the clinical events that occurred. An eligible real-world event may be absent from an EHR, and a correct source document may be attached to the wrong patient, episode or treatment. The proposed H1–H3 framework is falsifiable, not a report of demonstrated empirical effects. It integrates established methods in EHR data-quality assessment and record linkage without claiming to have invented them.

### 5.13.1 Independent event frame E*

E* is a pre-specified, versioned inventory of eligible source events with explicit unit, coverage, dates, source-register completeness, inclusion criteria, deduplication and provenance. E* must not be constructed solely from records already present in the evaluated receiving system. Unknown coverage limits inference to the verified source catchment. For the urinary-culture demonstration, all eligible urine cultures, including negative cultures, enter the specimen frame; this is not a census of all urinary infections in the population.

### 5.13.2 Blinded adjudicative reference C

C is a frozen, versioned adjudication of source-supported event and relation claims, not a fifth algorithm, an AI-generated truth, or an automatically complete record. Reviewers are blinded to evaluated algorithm outputs before label lock and preserve source authority, overlap with tested inputs, timestamps, conflict and uncertainty. Reference states distinguish CONFIRMED, REFUTED_WITH_EVIDENCE, UNKNOWN, CONFLICTING and NOT_APPLICABLE. A missing record never automatically proves a medical non-event. Source overlap and any breach of blinding must be registered before interpreting accuracy.

### 5.13.3 Three hypotheses

**H1, detection:** a prespecified within-system quality-control process fails to flag some externally verified eligible-event losses. Its meaningful estimand is the incremental detection of verified losses over baseline checks, not a tautological difference between two denominators.

**H2, recoverability:** additional authorised source access increases exact reconstruction on the same adjudicable pathways while holding a strong non-AI method constant. The access effect is distinct from changing the algorithm.

**H3, incremental value of AI:** with identical information sources, observation cutoff and human-review budget, a locked AI-assisted reconstruction method provides a clinically meaningful increase in exact reconstruction relative to a strong non-AI comparator, without breaching prospectively approved safety constraints. Null or negative results remain reportable.

The proposed factorial design crosses ordinary sources A and additional authorised sources B with non-AI D and AI-assisted M, yielding A-D, A-M, B-D and B-M. C remains withheld during method development. The primary endpoint is exact reconstruction at a predefined clinical-decision checkpoint; follow-up at J0–J28, when relevant, is secondary. Report C evaluability as a fraction of all E*, link precision and recall, abstention, review burden, error severity and uncertainty. Verification must include proposed links and sampled nonlinks, including pairs missed by ordinary blocking. Historical evidence found later must not be portrayed as information available to clinicians at the time of care.

### 5.13.4 Clinical safety and scientific limits

S0 denotes a material false or invented person, episode, specimen, isolate/AST, treatment, timestamp or outcome accepted or transmitted as verified, or unauthorised disclosure. S1 requires review or abstention; S2 is a documentary discrepancy. Count intercepted proposals separately from accepted S0. Protocol registration must set nonlink sampling, adjudication, comparison algorithms, statistical uncertainty and safety margins. Synthetic cases establish implementation behaviour, not clinical safety, real-world performance or efficacy. No identifying patient data may enter the public IML research database, and no scientific conclusion automatically writes into IMLCare clinical records.

The accompanying methods paper, *Measuring Health Information Loss and Clinical Reconstructibility: An Event-Anchored Framework for Evaluating the Incremental Value of Artificial Intelligence*, specifies the prospective validation protocol. Independent external peer review and empirical hypothesis confirmation remain outstanding.


## 5.14 A Documentary Comparison: U.S. CARB Action Plan 2026–2031 and Event-Level Information Continuity

The **National Action Plan for Combating the Antimicrobial Resistance Burden, 2026–2031**, prepared by the U.S. federal CARB Task Force and published by the Office of the Assistant Secretary for Planning and Evaluation (ASPE/HHS) in December 2026, provides a pertinent source for testing IML's distinction between **policy priorities, observed surveillance outputs, documented information pathways and validated clinical outcomes**. The plan is explicitly organised around five One Health strategic goals. Its list of **21 indicators** (original report, pp. 11–12) should not be confused with a registry of 21 patient-level clinical pathways.

### 5.14.1 What the 21 indicators measure

The indicator set is heterogeneous and legitimately includes **human population health burden**, not merely counts of administrative activity: indicators 1–2 concern human AMR-attributable deaths and infections, and indicator 7 concerns healthcare-associated infections, including those without in-vitro resistance. The plan also measures surveillance and susceptibility outputs (3–6); the appropriateness of **antibiotic prescriptions for respiratory conditions** (8); veterinary antimicrobial sales/distribution (9); regulatory approvals for human/animal therapeutics, biologics and diagnostics (10–15); supported clinical research (16); and international assistance, communication, awards, publications and diplomatic engagements (17–21).

Four examples illustrate why **unit of observation** must be preserved:

- **Indicator 5** counts numbers and types of human bacterial and fungal isolates tested for resistance by government-supported networks. An isolate count does not, by itself, enumerate all eligible urine-culture specimens, including negative cultures, in a defined outpatient catchment.
- **Indicator 8** reports the percentage of clinically appropriate antibiotic prescriptions for *respiratory conditions*. It does not claim a laboratory-linked appropriateness denominator for urinary *E. coli* infections or demonstrate dispensing, adherence or outcome.
- **Indicator 14** counts 510(k) clearances of novel infectious-disease diagnostic devices for human care; it does not directly measure the availability, timeliness, review or patient-level impact of the resulting diagnostic reports.
- **Indicator 16** counts supported research studies, including clinical trials, designed to improve AMR patient outcomes. A study being supported is not equivalent to verified longitudinal outcomes in routine care.

The official plan itself recognises the boundary: it explains that its indicators do not cover all relevant outcomes and specifically observes that **long-term patient health outcomes following resistant infection are not systematically tracked in a longitudinal manner** (p. 5). This is a declared **national measurement priority and limitation**, not proof that no American hospital, laboratory or research network can link individual records. Its Goal 2, objectives 3–5, calls for timely interoperable repositories, computational standards and patient-outcome metadata. Goal 3, objective 3, supports research on the influence of diagnostics on outcomes and antimicrobial prescribing (p. 8). These are prospective commitments, not independent evidence that a source-to-decision pathway is already reconstructible.

### 5.14.2 The precise research gap

**Documentary assessment:** none of the 21 indicators, *as currently worded in the plan*, specifies a rate of correct, temporally valid reconstruction across the complete chain of **eligible specimen → culture → organism/isolate → susceptibility testing → release and availability → clinical review → prescription → dispensing, where known → follow-up and outcome**, measured against a reference independent of the receiving information system. The proposed ASPE dashboard may later supply definitions and underlying sources that are not established by the indicator list alone.

It follows that the question is **not** whether national surveillance is valuable: it demonstrably addresses critical burden and infrastructure questions. Rather, a missing denominator, an uncertain association or a result received after a decision cannot be distinguished solely by counting published isolates, approved devices or funded trials. In the first urinary-culture case study, IML must additionally distinguish symptomatic UTI from asymptomatic bacteriuria and prespecified pregnancy strata, with clinically applicable treatment and outcomes.

### 5.14.3 H1–H3 as complementary, falsifiable measures

**H1 (unflagged event losses):** use an independently documented E* source frame of all eligible urine cultures, including negative cultures, and ask which verified missing or misrepresented events were **not** already flagged by prespecified internal controls. Indicator 5 may provide surveillance context, but cannot be treated as the E* denominator without source-level coverage evidence.

**H2 (incremental source-access benefit):** assess the paired improvement in exact clinical-pathway reconstruction under additional **authorised** source access (B-D vs A-D) using identical conventional reconstruction logic, a frozen C reference and the same decision checkpoint. The goals of the national plan provide policy relevance, not the result of this experiment.

**H3 (incremental AI benefit subject to safety):** compare AI-assisted and strong conventional methods under identical source access (B-M vs B-D); register false matches, missed pairs beyond blocking, abstentions, reviewer burden and accepted clinically consequential S0 errors. No federal CARB indicator is itself a measured AI-vs-non-AI event-reconstruction trial.

For all hypotheses, disclose **the proportion of E* eligible events for which C is adjudicable**, provenance overlap, unknowns, temporal availability and clinical-error uncertainty. No country score or scientific inference should be based on the existence of a policy instrument alone.

### 5.14.4 Reproducible interpretation and institutional correspondence

The **full source-by-source mapping of indicators 1–21**, including what each principally counts, limitations and a proposed supplementary measurement grid, is published with this manuscript as **IML U.S. CARB 2026–2031: 21-Indicator Documentary Mapping** (`/IML_US_CARB_2026_2031_21_Indicator_Analysis.md`). It is a source-grounded **IML methodological interpretation**, not an official HHS indicator specification, a population-level estimate, an approved partnership or an assessment of an operational dashboard.

The plan's own correspondence address is **carbplan@hhs.gov** (p. 15). Scientific correspondence may seek clarification of future indicator data-source definitions, urine-culture source-frame denominators, missingness, temporal laboratory-to-treatment linkage and the feasibility of longitudinal clinical outcomes; no identifiable patient data are required for an initial enquiry.


# PART VI

## Demonstrator: Antimicrobial Resistance and Multidrug-

## Resistant Bacteria

A scientific framework becomes stronger when it is tested against a problem where clinical care, microbiology,

public health, governance and information systems all meet.

## 6.1 Why a demonstrator matters

Every scientific and operational framework needs a thread. Without a concrete case study, even the most coherent conceptual model risks remaining abstract. A demonstrator provides a common object around which definitions, indicators, data flows, governance questions and implementation choices can be tested.

IML therefore considers that its first practical development should be anchored in a clinical and public health use case. The purpose of such a use case is not to reduce the scope of IML. It is to give the framework an initial point of departure, a shared reference and a way to evaluate whether the proposed concepts can actually help solve a recognised problem.

A case study should fulfil several conditions. It should address an important health issue. It should require several actors to collaborate. It should depend on both clinical and non-clinical information. It should reveal the limits of fragmented data. It should also be sufficiently concrete to support pilot implementation. Antimicrobial resistance, and particularly multidrug-resistant bacteria, fulfils these conditions with unusual strength.

For this reason, IML proposes antimicrobial resistance and multidrug-resistant bacteria as the first demonstrator of the framework. In French-speaking contexts, the expression BMR is commonly used for bacteries multiresistantes. In this manuscript, AMR and MDRO/BMR will be used together when useful, because the clinical problem is both global and immediately recognisable to clinicians.

## 6.2 Why antimicrobial resistance is an appropriate starting point

Antimicrobial resistance is not only a microbiological phenomenon. It is a clinical, epidemiological, organisational and societal challenge. It affects individual patients, healthcare teams, laboratories, hospitals, primary care, pharmacies, infection control services, public health agencies, payers and policymakers.

This multidimensional character makes AMR particularly suitable for IML. A resistant isolate may be identified in a laboratory, but its meaning depends on clinical context. Is the patient symptomatic? Is the result compatible with infection, colonisation, contamination or asymptomatic bacteriuria? Was an antibiotic prescribed? Was the treatment appropriate? Did the patient improve? Was there a recurrence? Did the case represent a public health signal?

None of these questions can be answered by microbiology alone. Conversely, clinical care without microbiological information may lead to inappropriate treatment. AMR therefore exposes the limits of fragmented information in a particularly visible way.

This is precisely why it can serve as a starting point. It requires the ecosystem to work.

## 6.3 From resistant isolate to clinically meaningful infection

A central difficulty in AMR surveillance is the distinction between microbiological detection and clinically meaningful disease. A resistant bacterium identified in a sample does not automatically represent symptomatic infection. It may reflect colonisation. It may reflect contamination. In urinary samples, it may represent asymptomatic bacteriuria rather than a urinary tract infection requiring treatment.

This distinction is not academic. It has direct consequences for clinical decision-making, antibiotic stewardship, surveillance, research and policy. Counting resistant isolates is not equivalent to measuring the incidence of infections caused by resistant organisms.

IML therefore proposes that the first AMR demonstrator should focus on the transformation of isolated laboratory data into clinically meaningful information. This requires connecting microbiological results with symptoms, diagnosis, treatment and outcomes.

The goal is not simply to ask whether a bacterium is resistant. The goal is to ask whether the patient has a clinically relevant infection caused by a resistant organism, whether the treatment was appropriate, and whether the outcome was favourable.

## 6.4 The urinary tract infection use case

Urinary tract infections provide a strong initial use case for several reasons. They are frequent. They occur in primary care, emergency departments, hospitals, nursing homes and community settings. They involve laboratory testing, clinical interpretation, prescribing decisions and recurrent care pathways. They also raise persistent questions regarding asymptomatic bacteriuria, overdiagnosis and antimicrobial stewardship.

Escherichia coli is particularly relevant as an initial focus because it is one of the most common bacterial causes of urinary tract infection and frequently appears in antimicrobial resistance surveillance. Multidrug-resistant E. coli urinary isolates therefore create a practical setting in which IML can test its core hypothesis: meaningful health information requires the preservation of clinical context.

The urinary tract infection use case is also understandable to clinicians, laboratories, public health authorities and payers. It is neither rare nor exotic. It belongs to everyday medicine. This ordinariness is an advantage. If interoperability cannot improve the management and measurement of a common condition, it is unlikely to transform more complex areas of care.

## 6.5 Minimum clinical dataset for the AMR demonstrator

A practical demonstrator requires a minimum dataset. The objective is not to collect every possible variable, but to identify the smallest set of information required to distinguish clinically meaningful infection from other situations.

For multidrug-resistant E. coli urinary tract infections, IML proposes the following minimum clinical dataset as a starting point for discussion and validation.

## 6.6 Proposed minimum dataset elements

The proposed dataset should include symptoms, fever, urinary signs, context of complicated infection, pregnancy when relevant, catheter use when relevant, immunosuppression when relevant, recent hospitalisation, leucocyturia, culture result, bacterial count, species identification, antimicrobial susceptibility testing, clinical diagnosis retained by the clinician, treatment prescribed, treatment modification after results, clinical evolution and recurrence when available.

This dataset should not be interpreted as a final standard. It is an IML proposal designed to stimulate discussion. Its purpose is to demonstrate that the value of microbiology increases when it is connected to clinical information.

### 6.6.1 A clinical requirements catalogue informed by ClinicalTrials.gov

#### ClinicalTrials.gov is a requirements source, not a performance benchmark

The 18 December 2026 candidate retrieval (120 snapshots; 123 catalogue entries including 3 pre-existing outside that run) is retained unchanged. The original screening yielded 3 pilot inclusions (1 confirmed for the mixed transition pathway, 2 conditional), 117 exclusions and 32 associations with 12 requirements. No independent review has been recorded. The registry fields do not contain individual-level histories, full case report forms, all protocol versions or verified execution. An excluded trial is excluded from that earlier resistant-UTI tracer, not necessarily from future generic requirements discovery.

A new metadata inventory on the 120 frozen snapshots found 98 labelled RANDOMIZED, 8 NON_RANDOMIZED, and 14 NA in the allocation field. All 120 contain eligibility text and at least one primary outcome; 119 contain arm groups, 105 secondary outcomes. All 176 primary and 1,033 secondary outcome entries contain a timeframe; descriptions occur in 159 and 960 respectively. These are **presence checks of archived registry metadata**, not proof of accurate or sufficient scientific specifications. Design classification is registry-reported; NA is not recoded as non-randomised. The candidate query was deliberately broad, not a representative sample of all research.

The future library is organised by study question, design and requirement, not simply inclusion/exclusion under one disease. Extract each eligibility/exclusion criterion, treatment/comparator, measurement, outcome and temporal constraint with its source location, version, granularity, definitions, allowed window, dependency, applicability, provenance and distinction between protocol-specific research measurement and routinely expected observation. Record which elements require additional protocol/CRF/SAP material. Separate universal information functions (identity, context, time, provenance) from tracer-specific content and treatment-specific exclusions. Review observational protocols as a separately selected and versioned comparator corpus; do not mix it into the original 120 or infer clinical data availability from registry presence.

The common tracer denominator remains CPRI-01–10 and 12; CPRI-11 is supplementary and decomposed per study. The 28-day pilot convention is not a general clinical recommendation, and cannot be pooled with EVP's legacy 30/90-day endpoints without new measurements. All three included trials are registry-labelled randomised. PACUTI supports transition-of-care information; ELIMINATE and the pediatric fosfomycin trial contribute conditional, setting-specific requirements. A trial-defined follow-up culture is not mandatory for routine care when not indicated. Reassess sensitivity with conditional trials removed. Do not assign absence of a requirement based on empty registry text.

### 6.6.2 The entire examination frame, not only published or positive cases

For the initial UTI tracer, enumerate all urine microbiological examinations (including negative, contaminated, mixed and repeated results) for a defined population and period before selecting resistant isolates or symptomatic episodes. Registration coverage must distinguish residents' tests outside the area, participating laboratory coverage, the identity of person and specimen, repeat tests, and whether symptoms or follow-up are available. An incidence denominator of residents, number of tests, number of unique people tested, positive cultures, susceptible/resistant isolates, eligible episodes and clinically actionable episodes are distinct.

The purpose of this frame is to characterise actual observations and selection processes rather than only cohorts designed to produce publishable results. It cannot remove clinical selection for testing or make untested cases observable. Preserve separate denominators for tested populations and population incidence; do not claim all infections are observed.

CPRI-07 distinguishes the collection date, culture confirmation, AST release, receipt and review, treatment initiation, decision, indication, execution and follow-up. Some treatment precedes the final result. No change can be appropriate; documented recommendation is not proof of actual execution, and absence of documentation is not proof of inaction. The 28-day CPRI follow-up and 30/90-day historical EVP windows are not interchangeable. This clinical question complements, rather than reduces, the original surveillance, semantic standards, clinical minimum dataset, and stewardship work.

## 6.7 Microbiology, terminology and semantic consistency

A demonstrator cannot rely only on free text. Microbiology data require consistent terminology for organism identification, sample type, bacterial count, resistance mechanisms, susceptibility results and interpretation categories. Clinical data require comparable consistency for symptoms, diagnosis, treatment and outcomes.

The AMR demonstrator should therefore become a test bed for semantic interoperability. It should examine whether existing terminologies and coding systems can adequately represent the information required for clinically meaningful AMR measurement.

A key question is whether the ecosystem can preserve meaning across systems. A urine culture result entered in a laboratory system should remain interpretable when reused by a general practitioner, an infection control team, a public health agency, a payer or a research group.

## 6.8 Information flows in the AMR demonstrator

The AMR demonstrator should map information flows rather than databases alone. A patient presents with symptoms. A clinician orders a urine test. A sample is collected. The laboratory produces a result. The clinician interprets the result. Treatment may be started, changed or stopped. The information may be reused for surveillance, stewardship, reimbursement, research and quality improvement.

Each step represents a potential rupture. The clinical indication may not reach the laboratory. The laboratory result may not be available in time. The diagnosis may not be linked to the culture. The prescription may not be connected to susceptibility data. The outcome may disappear from the record. Public health surveillance may receive the isolate but lose the clinical story.

The demonstrator should therefore ask not only whether data exist, but whether the complete informational pathway remains coherent.

## 6.9 Payers and AMR

Public and private payers are often overlooked in AMR interoperability. Yet they may contribute important longitudinal information regarding consultations, antibiotic prescriptions, hospitalisations, repeated testing and care pathways. In some systems, reimbursement data may help identify repeated antibiotic exposure, recurrence, transitions between providers or fragmented follow-up.

The inclusion of payers does not mean that reimbursement data should replace clinical data. It means that mature Health Information Ecosystems should define how payer information can support prevention, stewardship and continuity of care under appropriate governance.

This is particularly relevant for AMR because resistant infections often reflect cumulative exposure, repeated care contacts and system- level patterns. Payer interoperability may therefore contribute to understanding the pathway that precedes infection, not only the episode itself.

## 6.10 Artificial intelligence and AMR

Artificial intelligence may support AMR work through pattern recognition, risk prediction, decision support, surveillance and research. However, AI cannot compensate for poor data quality, missing clinical context or weak governance. An algorithm trained on isolated microbiology results may reproduce the same limitations as the fragmented systems that generated them.

The AMR demonstrator should therefore treat AI readiness as dependent on ecosystem maturity. Before asking whether AI can predict resistant infection, the ecosystem must ask whether the information used by AI is accurate, contextualised, timely, representative and ethically governed.

In this sense, AMR provides a useful test of responsible AI. It shows that artificial intelligence in health is only as reliable as the information ecosystem on which it depends.

## 6.11 What the AMR demonstrator should measure

The AMR demonstrator should not only measure the presence of resistant organisms. It should measure the capacity of an ecosystem to transform fragmented information into clinically meaningful knowledge.

Possible indicators include the proportion of microbiology results linked to a clinical indication, the availability of symptoms at the time of interpretation, the link between culture and diagnosis, the link between susceptibility testing and treatment, the delay between sample collection and clinical action, the availability of outcome information, the distinction between infection and colonisation, and the ability to generate surveillance indicators that reflect symptomatic infection rather than isolates alone. These indicators should be refined through expert review. Their value lies not in producing a perfect score, but in identifying where the ecosystem loses meaning.

## 6.12 Why BMR can become the starting point of IML activity

A framework becomes credible when it demonstrates practical usefulness. BMR offers such an opportunity. It is important enough to justify attention, concrete enough to support implementation, and complex enough to test the full IML logic.

It connects the central concepts of the manuscript: Health Information Ecosystems, Continuity of Health Information, Clinical Context Preservation, Knowledge Continuity, Institutional Engagement, Payer Interoperability and responsible AI.

It also allows IML to begin with a service that has immediate practical relevance. A project that helps clinicians, microbiologists and public health teams better distinguish colonisation from infection, resistant isolate from symptomatic disease, and data accumulation from meaningful knowledge would already provide value.

For this reason, BMR should not be presented as an isolated example. It should be presented as the first operational thread of IML. A thread that connects theory to practice. A thread that allows the framework to be tested, criticised, improved and eventually extended to other domains.

### 6.12.1 Bounded comparative pilots and existing evidence

As of 19 December 2026, each has six recorded RIR contextual ordinal assessments and 0 of 11 core empirical indicators measured; 0 independently reproduced. The historical vectors (governance, technical, identity, use, security, learning) are NY (1,2,2,1,1,1) and CA (2,2,1,1,1,2). The arithmetic subtotals 8 and 9 of 24 are not performance. NY's historic documentary profile is 70/100; CA has no corresponding score. Do not compare unequal historical series.

NY has a state-coordinated SHIN-NY exchange and statewide identity/lookup infrastructure (NYeC SHIN-NY and NYSDOH SDI SOP; see Annex M). California has a data-sharing framework with optional intermediaries and an open application route for eligible researchers to its payer data system (HCAI QHIO and HPD; see Annex M). These are different functions. NY APD granular research files are not currently available for purchase per its August 2026 public notice (NY APD notice; see Annex M); public files, SPARCS and permitted SDI requests remain distinct routes. California's HPD covers more than 30 million people per year in administrative claims according to HCAI, with exclusions; access is not guaranteed and claims lack key clinical observations. California's April 2026 strategy identifies service variability and inter-network notification problems and proposes performance-oriented improvements (HCAI April 2026 strategy; see Annex M). Public acknowledgement is valuable evidence of transparency, not evidence that fragmentation is greater or fixes are complete. NY's SDI SOP is also an operational governance document; whether it satisfies a revised RIR governance rubric independent of APD access must be adjudicated without retroactively changing grades. No comparative superiority can be inferred.

A shared precedent is the CDC EIP August 2023 urinary E. coli surveillance in Alameda County (CA), Fulton County (GA) and Monroe County (NY), published 2026 [R15]. It identified 5,742 first isolates in a combined population of 3,449,775 and completed 1,199 deliberately sampled case forms. It used a positive-isolate case definition, not an all-culture frame; the authors describe uneven commercial laboratory availability. The pooled figures do not rank states. Monroe's 2020–2023 first ESBL-E urinary isolate study [R16] required EHR review and fax requests for missing outpatient information: 3,100 cases, 11 without records. It did not formally distinguish acute infection from colonisation. These findings make historical reconstruction a practical research question. They cannot establish a full result-to-treatment-to-outcome denominator.

Propose matched local research pilots in Monroe and Alameda using a common definition, period and full urine examination frame (negative, mixed, positive, repeated), followed by an identical clinical episode audit. Conduct only after feasibility, approvals, independent source inventory and preregistration. The initial local audit does not represent an entire state without an explicit representative design. This dossier's companion report provides the comparison, operational crosswalk, and factual source locators.

The comparison is a documentary feasibility study, not a finding of superior interoperability. The candidate pilot locations in Monroe County and Alameda County are not themselves representative of the two states. Local studies of result follow-up, including Irvine and Brooklyn, demonstrate that stages and denominators can be measured in bounded services, not that statewide workflows have been evaluated. The companion report records the local numerators and limitations. The historical USA and Illinois CPRI findings remain partial, not validated; France remains a parallel case. Do not discard these earlier assessments or treat them as comparable patient-level rates.

## 6.13 Transition to implementation

The AMR demonstrator marks the transition from conceptual framework to implementation. It shows that IML is not intended to remain a theoretical model. Its purpose is to guide practical improvement within real Health Information Ecosystems.

The following part therefore moves from demonstration to action. It examines how assessment can lead to recommendations, how recommendations can lead to pilots, and how pilots can prepare the development of an Open Clinical Workspace capable of supporting interoperability without replacing existing systems.

## Table 6.1 Proposed minimum dataset for MDR E. coli urinary tract infection

| Category | Data elements | Purpose |
| --- | --- | --- |
| Clinical presentation | Symptoms, urinary signs, fever, duration, severity | Distinguish symptomatic infection from colonisation or asymptomatic bacteriuria |
| Risk and context | Catheter, pregnancy, immunosuppression, recent | Interpret risk and clinical |

| Category | Data elements | Purpose |
| --- | --- | --- |
|  | hospitalisation, recurrent UTI, | significance |
| Laboratory data | Sample type, leucocyturia, culture result, bacterial count, species, | Connect microbiology with clinical interpretation |
| Clinical decision | Diagnosis retained, treatment prescribed, treatment | Evaluate decision-making and antimicrobial stewardship |
| Outcome | Clinical improvement, recurrence, hospitalisation, adverse events when | Measure meaningful health impact |
| System information | Provider setting, delays, data availability, linkages between systems | Assess ecosystem performance |

## Key Messages - Part VI

A maturity framework needs a concrete thread that can test its concepts against real-world complexity. • AMR and BMR provide a strong starting point because they connect clinical care, microbiology, public health, payers, governance and information systems. • A resistant isolate is not equivalent to a clinically meaningful infection. • The AMR demonstrator should measure whether the ecosystem can preserve clinical context and generate shared knowledge. • BMR should be presented as the first operational thread of IML, not as a narrow or isolated example.

# PART VII

## From Assessment to Action

A maturity framework becomes useful only when it helps an ecosystem decide

what to improve next.

## 7.1 Why assessment is not enough

The previous parts defined the conceptual foundations of IML, described Health Information Ecosystems, clarified the meaning of interoperability and proposed a methodology for assessing maturity. However, assessment alone does not improve health.

A maturity score may describe the current state of an ecosystem, but it does not automatically create better care, better prevention or better public health. A framework that stops at measurement risks becoming another reporting exercise. IML is intended to avoid that limitation.

The purpose of IML is therefore not to produce a static label. Its purpose is to convert assessment into action. Each assessment should identify barriers, clarify priorities, propose realistic next steps and provide a basis for measuring progress over time.

This distinction is central to the philosophy of IML. Evaluation is not the destination. It is the beginning of a continuous improvement cycle.

## 7.2 The action logic of IML

IML proposes an action logic built around five successive questions. First, what information is needed to protect health in a specific use case? Second, where is this information currently generated? Third, which relationships prevent it from becoming trustworthy shared knowledge? Fourth, what changes are realistically achievable in the short term? Fifth, how will improvement be measured?

This sequence deliberately begins with a concrete health problem rather than with a technology. The AMR demonstrator illustrates this approach. The question is not whether a country uses a particular standard. The question is whether clinical, microbiological and public health information can be connected in a way that improves the understanding and management of resistant infections.

By applying the same reasoning to other clinical domains, IML can progressively move from assessment to implementation. The framework becomes a practical instrument for transformation rather than a descriptive dashboard.

## 7.3 Recommendations by maturity profile

Health information ecosystems differ widely. A country or organisation with limited digital infrastructure does not require the same recommendations as a highly digitalised but fragmented ecosystem. A single ranking would obscure these differences. For this reason, IML proposes maturity profiles rather than simple hierarchical classifications.

A maturity profile describes patterns of strengths and weaknesses. One ecosystem may have strong technical infrastructure but weak institutional engagement. Another may have limited resources but strong governance and professional trust. A third may possess advanced laboratory information systems but lack clinical context preservation.

Recommendations should therefore be adapted to the profile. The objective is not to tell every ecosystem to follow the same path. The objective is to identify the next realistic step that can produce measurable improvement.

## Table 7.1 Suggested action logic by maturity profile

| Maturity profile | Typical issue | Priority action |
| --- | --- | --- |
| Low-resource or early-stage ecosystem | Limited infrastructure, fragmented records, weak digital continuity | Start with a narrow use case, minimal dataset and open standards. |
| Highly digitalised but fragmented ecosystem | Multiple systems, weak semantic alignment, difficult reuse of information | Map relationships, harmonise terminology and preserve clinical context. |
| Technically advanced but institutionally slow ecosystem | Standards exist but collaboration remains difficult | Strengthen institutional engagement, governance and shared accountability. |
| Strong public health infrastructure with limited clinical context | Surveillance receives data but not enough clinical meaning | Link laboratory, clinical and outcome information for selected use cases. |
| Mixed public-private payer | Public and private payers operate independently despite caring for the | Develop payer interoperability indicators and prevention-oriented |

| Maturity profile | Typical issue | Priority action |
| --- | --- | --- |
| ecosystem | same patients | data flows. |

## 7.4 Supporting low-resource ecosystems

IML should be useful for countries and organisations with limited resources. Interoperability should not become a privilege reserved for highly financed health systems. On the contrary, open standards, minimal datasets and modular tools can help lower the threshold for progress.

In low-resource settings, the first objective should not be the immediate construction of a comprehensive national platform. A more realistic starting point is the identification of a high-value use case, such as AMR surveillance, maternal health, vaccination continuity or chronic disease follow-up. For each use case, a minimal dataset can be defined, the most important actors identified and a small number of information flows improved.

This approach allows progress without waiting for complete digital transformation. It also avoids the risk of importing large technological solutions that may not match local capacity, governance or clinical practice.

IML therefore proposes progressive interoperability: each step should be achievable, measurable and useful. A small improvement that genuinely supports clinical or public health decisions is more valuable than an ambitious architecture that cannot be implemented.

## 7.5 Supporting high-resource fragmented ecosystems

High-resource ecosystems face a different challenge. They may have extensive digital infrastructure, numerous national programmes, advanced hospitals, sophisticated payers and strong research capacity. Yet information may remain fragmented because systems were developed independently, governance is distributed and institutional incentives are not aligned.

In such contexts, the problem is rarely the absence of digital tools. It is the difficulty of transforming existing tools into a coherent Health Information Ecosystem. The ecosystem may contain many strong components but weak relationships between them.

IML should therefore help high-resource ecosystems identify fragmentation, duplicated infrastructures, semantic inconsistencies, insufficient clinical context, weak payer interoperability and institutional bottlenecks. The question is not whether these systems are digital. They are. The question is whether their digital maturity translates into knowledge continuity and better health.

## 7.6 The French paradox as an analytical profile

Some high-income countries illustrate what may be called the high-resource fragmentation paradox. They possess skilled professionals, advanced institutions, public financing mechanisms, research capacity and national digital health strategies. Yet their health information ecosystems may remain difficult to navigate for patients, clinicians and researchers.

France may be discussed as one example of this analytical profile, not as a judgement on a country but as an illustration of a broader pattern. Strong institutions and substantial resources do not automatically produce interoperable ecosystems. In some contexts, institutional complexity, professional segmentation, public-private boundaries and historical software fragmentation may limit the practical circulation of information.

The value of IML in such settings is to shift the discussion away from blame. The objective is not to ask why a country has failed. The objective is to identify which relationships require improvement and which use cases can create practical momentum.

## 7.7 The Danish reference without idealisation

Some countries are frequently cited as references because specific infrastructures have been well described in the scientific and institutional literature. Denmark, for example, is often discussed in relation to national microbiology data, antimicrobial resistance surveillance and healthcare data infrastructure.

Such references are useful, but they should not be idealised. A documented infrastructure may provide important lessons without becoming a universal model. No ecosystem is perfect. Each has strengths, limitations, institutional context and historical conditions that cannot simply be copied elsewhere.

IML should therefore use national references carefully. The purpose is not to designate champions but to identify transferable principles. A country can be exemplary in one domain and still raise open questions in another, including the practical conditions that facilitate external collaboration, responsiveness and shared learning.

## 7.8 Institutional inertia and engagement

Many interoperability projects encounter difficulties that are not primarily technical. Standards may exist. Legal frameworks may be defined. Pilot projects may be announced. Yet progress may remain slow because institutions do not engage, responsibilities are unclear, incentives are weak or collaboration depends on individuals rather than stable governance.

IML proposes treating this phenomenon as a research and assessment issue rather than as a political accusation. Institutional inertia should be studied, not denounced. It may result from workload, risk aversion, unclear mandates, competing priorities, lack of funding, legal uncertainty or absence of trusted collaboration mechanisms.

For this reason, institutional engagement and institutional readiness should become explicit components of interoperability maturity. An ecosystem is not mature simply because it has standards. It becomes mature when institutions are willing and able to collaborate around shared health objectives.

Institutional and generational lag should also be considered as part of interoperability maturity. This does not refer primarily to the biological age of decision-makers, but to the possible mismatch between the culture in which decision-making structures were formed and the digital, clinical and organisational realities they are now expected to govern.

In many health systems, senior decision-making structures were shaped before the current acceleration of digital health, artificial intelligence, data governance, interoperability standards, patient-mediated access and open-source software development. This may create a temporal gap between the urgency of present health information challenges and the institutional reflexes used to address them.

Such a gap may appear in several ways: slow responses to external scientific initiatives, absence of clear contact points, limited capacity to evaluate innovative proposals, reluctance to engage with open-source or university-led software models, and dependence on established procurement channels rather than independent quality evaluation. These patterns should not be interpreted as personal failure. They should be treated as observable features of institutional maturity.

For IML, responsiveness is not a courtesy. It is an interoperability capability. An ecosystem that cannot receive, examine, answer, redirect or openly reject a well-documented scientific proposal may struggle to transform digital health capacity into learning, correction and practical improvement.

IML therefore proposes that institutional responsiveness should be assessed explicitly. This includes the existence of public contact points, response procedures, scientific review pathways, mechanisms for engaging external proposals, transparency about why proposals are accepted or declined, and capacity to connect promising ideas with real-world experimentation.

This perspective is especially important in digital health, where innovation cycles are faster than traditional administrative cycles. Without mechanisms for timely review, institutions may unintentionally preserve outdated structures while the market of digital health software expands rapidly, often without sufficient independent evaluation of clinical usefulness, patient safety, interoperability quality or long-term public value.

### 7.8.1 Institutional follow-through through bounded tracer cases

For a bounded tracer, IML proposes reconstructing the chain from initial event or request to acknowledged receipt, allocated responsibility, examination, substantive outcome, corrective action where indicated, and independently verifiable follow-up. Absence of a public answer does not by itself establish misconduct or absent internal action; findings should state evidence limitations explicitly. The comparative research question is whether these direct observations add information beyond a high-level maturity assessment, and under which conditions such pathway evidence generalises.

### 7.8.2 Three research demonstrators beyond the AMR pilot

The scientific website already distinguishes AMR/laboratory-to-care pathways, DMP/Mon espace santé (policy objectives, expenditure, documented use and clinical continuity), and administrative barriers and correction. The December approach joins these while retaining the different units of analysis.

- **Inoperability and DMP, France.** Follow public commitments, procurement or spending where documented, technical capability, actual use, structured/extractable content and the practical continuity of clinical tasks. The cost of inoperability is a hypothesis; measure resources and delays within a defined cohort or task rather than multiply a maturity grade by national expenditure. Compare EU objectives and indicator definitions with national implementation; do not infer misuse of funds or harm without evidence.
- **Occupational accidents and social protection (AT/MP).** Define a stock of open cases continuing to create entitlements at a fixed date, by year of declaration, unique persons and case identifiers; distinguish stock, flow, unresolved closure, legitimate continuing rights and documentation gaps. The original CNAM request dated 3 October 2026 and responses form a bounded answerability case. A non-response does not establish the true number of open cases.
- **EHPAD and continuity.** Proposed aggregate query on residents, declared treating clinician, and actual prescribers/consulting clinicians, using authorised links where available (RESID-ESMS, DCIR/PMSI). Declaration, participation and actual care are distinct. Denominators, residence period, lawful access, and interpretation require confirmation.
- **Patient harm, redress and professional learning.** Retain the original comparison of access, timeliness, causal standards, appeal, compensation, and independent learning. A high count of incidents may indicate greater detection; do not conflate complaint, validated incident, harm and compensation. WHO guidance [R13] and the OpenNotes study [R14] support this distinction. Neither is equivalent to an IML redress score.

For all observational strands, distinguish evidence of a fact, a plausible hypothesis, a verified response, and an effect. Documentary research and public-source reproducibility can continue without institutional collaboration. Primary data research and implementation must remain within authorised and feasible settings.

## 7.9 Community building as an implementation strategy

Interoperability cannot be built by a single institution. It requires a community of practice bringing together clinicians, patients, laboratories, public health experts, payers, researchers, engineers, software developers, legal experts and policymakers.

The AMR demonstrator can serve as the first practical community-building mechanism for IML. It provides a recognised public health problem, a clear clinical need, measurable information flows and a concrete reason for different actors to collaborate.

A community should not be built around a score. It should be built around useful work. If IML can help actors improve a specific service, such as the clinical interpretation of resistant urinary tract infections, the framework will gain credibility through utility rather than promotion.

## 7.10 From pilot to reusable service

A pilot becomes valuable when it can be transformed into a reusable service. For IML, the AMR demonstrator should therefore not be designed as a one-time example. It should become a template for future use cases.

This requires a repeatable process: define the health problem, identify the actors, describe the required information, determine the minimal dataset, map information flows, assess maturity, propose improvements, implement a small service and measure results.

The same process could later be applied to vaccination continuity, chronic kidney disease, diabetes, cancer care pathways, rare diseases, medication safety or public health alerts. The AMR demonstrator is the starting point, not the limit of IML.

### 7.10.1 Institutional experimentation, reference implementation and digital health software quality

IML should combine scientific assessment with practical experimentation. The future open-source workspace will provide the controlled environment in which indicators can be tested, software products compared and end-to-end information pathways audited. Detailed operational roles, chain-wide audit criteria, academic governance and funding requirements are consolidated in Part VIII to avoid repeating them here.

## 7.11 Roadmap for early implementation

The first implementation phase should remain deliberately modest. IML should begin with a narrow, clinically meaningful service. For example, in the AMR use case, the first service could help distinguish resistant isolates from clinically significant infections by linking microbiology, symptoms, diagnosis, treatment and outcome information.

A second phase could extend the service to public health surveillance, allowing aggregated and privacy-preserving analysis of clinically meaningful resistant infections. A third phase could explore payer information, care pathways and prevention opportunities. A fourth phase could evaluate AI support once the underlying information flows are sufficiently reliable.

This roadmap reflects a principle that should guide IML: implementation should follow maturity. Artificial intelligence, advanced analytics and large-scale dashboards should not precede trustworthy information flows. They should be built upon them.

## 7.12 Measuring improvement over time

Continuous improvement requires repeated measurement. An initial maturity assessment should create a baseline. Subsequent assessments should examine whether specific barriers have been reduced, whether information flows have improved and whether decisions have become better supported.

Progress may be measured through process indicators, such as the proportion of laboratory results linked to clinical context, and outcome-oriented indicators, such as reduced duplicated testing, improved antimicrobial stewardship or better surveillance of clinically meaningful infections.

IML should be cautious when attributing health outcomes directly to interoperability. Many factors influence outcomes. Nevertheless, the framework can measure whether the conditions required for better decisions are improving.

## 7.13 Transition to the Open Clinical Workspace

The movement from assessment to action requires an operational environment, not only an interoperability layer. Part VIII therefore defines the Open Health and Care Workspace as a deployable open-source platform, a software-quality benchmark and a chain-wide audit environment capable of complementing or, where necessary, substituting unavailable or failing solutions.

## Key Messages - Part VII

Assessment is useful only when it leads to action. • IML should guide continuous improvement rather than produce static rankings. • Different ecosystems require different recommendations according to their maturity profiles. • Low-resource ecosystems and high-resource fragmented ecosystems both need support, but not the same kind of support. • Institutional inertia should be studied as an interoperability issue rather than treated as a political accusation. The AMR demonstrator can become the first operational thread for community building and practical implementation. • The next logical step is the Open Clinical Workspace, conceived as an implementation tool rather than a replacement system. • Institutional responsiveness should be treated as an interoperability capability: ecosystems need clear pathways to receive, review and test external scientific and software proposals.

# PART VIII

## Open Health and Care Workspace

The Open Health and Care Workspace is the proposed software expression of IML. It is not limited to a demonstration layer and it is not defined only by what it does not replace. Its purpose is to contribute to a usable, open-source and independently governed environment capable of supporting health and care activity, connecting fragmented information, and providing a transparent benchmark for software quality.

## 8.1 Purpose and scope

The workspace should serve medical, nursing, allied-health, laboratory, pharmacy, rehabilitation, home-care, prevention, public-health, research and administrative workflows. It should also interoperate with social-security, statutory health-insurance, national health- service, mutual and private payer services where lawful and useful. Its information model should be comprehensive enough to represent the whole individual health journey without excluding relevant categories because they originate outside a conventional medical record.

## 8.2 Four operational roles

The workspace should be designed for four complementary roles. First, it should be a reference implementation for testing IML concepts. Second, it should be a benchmark against which open-source and commercial products can be audited. Third, it should be an operational environment that can be deployed where suitable software is unavailable or unaffordable. Fourth, it should provide a continuity or substitution pathway when an existing product is abandoned, no longer maintained, technically blocked, commercially withdrawn or unable to export usable information.

## 8.3 Continuity of software and continuity of care

Health institutions increasingly depend on software whose lifecycle they do not fully control. Procurement, certification or initial deployment cannot guarantee long-term maintenance, exportability, cybersecurity, interoperability or vendor survival. Updates may stop, companies may be acquired or disappear, interfaces may close and institutions may be left without an effective migration route. In health, continuity of software is part of continuity of care. IML should therefore evaluate maintenance, dependency, portability, reversibility, documented migration, fallback procedures and the capacity to preserve information when a service fails.

## 8.4 One individual, a complete health and care history

The target is not a single giant database containing unrestricted copies of every record. The target is a coherent longitudinal view in which authorised users can retrieve, reconcile and interpret all information needed for a legitimate purpose. This includes diagnoses, symptoms, observations, nursing assessments, allied-health interventions, laboratory and imaging results, medicines, allergies, procedures, prevention, rehabilitation, disability and functional status, home care, social determinants when relevant, patient-reported information, payer interactions, public-health events and outcomes. Provenance, context, correction status and access conditions must travel with the information.

## 8.5 Integration with social-protection and payer services

The workspace should be installable in ecosystems that include social-security and health-insurance services. This requires clear separation between clinical care, entitlement, reimbursement, prevention, fraud control, public-health and research purposes. Payer information should neither be ignored nor allowed to dominate clinical decisions. Purpose-limited exchanges may support coverage verification, continuity of care, chronic-disease follow-up, prevention, medication history, care-pathway analysis and equity monitoring, under transparent legal, ethical and technical safeguards.

## 8.6 Modular and deployable architecture

The architecture should be modular, documented and reproducible. A minimal deployment may combine patient and professional identity, role-based access, clinical and care records, terminology services, laboratory integration,

medication management, audit logs, structured import and export, and backup and recovery. Additional modules may support imaging, public health, research, payer exchange, analytics and AI assistance. Deployment should be possible on modest infrastructure as well as in advanced environments, without dependence on a single operating-system, database, cloud provider or vendor.

## 8.7 Open-source reference toolchain

IML should evaluate existing open-source components rather than rebuild every function. Candidate projects may include OpenMRS or Bahmni for clinical workflows, OpenELIS Global for laboratories, OpenHIE and OpenHIM for exchange mediation, HAPI FHIR for standards-based APIs, Open Concept Lab for terminology, Keycloak for identity and access management, PostgreSQL for structured persistence, DHIS2 or open analytics tools for population-level outputs, and reproducible deployment technologies. Inclusion in the toolchain is not endorsement. Every component remains subject to audit, replacement and evidence-based selection.

## 8.8 Independent audit of software and the complete chain

IML should develop audit protocols for both open-source and commercial software. The audit unit may be a product, a module, an interface, a database, an operating environment, a deployment or an end-to-end health information pathway. Criteria should include clinical usefulness, preservation of meaning and context, professional usability, accessibility, security, privacy, auditability, correction, data quality, standards conformance, performance, resilience, maintainability, portability, exportability, reversibility, vendor dependency, documentation, governance and measurable contribution to health. Certification or market presence may be evidence, but neither should substitute for independent testing.

## 8.9 Chain-wide quality assessment

Software quality cannot be isolated from the chain in which software operates. IML audits should therefore examine identity systems, professional credentials and roles, devices, networks, operating systems, databases, APIs, integration engines, terminologies, user interfaces, cybersecurity controls, backup and restoration, update mechanisms, hosting, contracts, support arrangements, data export, migration and institutional governance. A failure at any layer may compromise the usefulness or safety of the whole service.

## 8.10 Academic and public-interest governance

The workspace and audit programme require governance that connects care, teaching, research, public health, software engineering, cybersecurity, law, ethics and patient participation. Universities, university hospitals, schools of medicine, nursing and allied health, public-health institutes and technical faculties could provide an appropriate environment for transparent evaluation and training. The objective is not to reproduce a particular national financing model, but to retain the academic health-system principle that care, research, education, engineering and evaluation should remain connected when software influences patient safety and information continuity.

## 8.11 Institutional support and sustainable funding

The issues addressed by IML are too important to remain dependent on individual initiative and unpaid conceptual work. Moving from manuscript to audited methods and operational software requires protected professional time, software engineering, clinical and paramedical participation, legal and ethical review, cybersecurity assessment, documentation, testing environments, maintenance, training and external scientific evaluation. IML currently does not possess these institutional and financial resources. Its next phase therefore requires an academic, public-health or European partnership and sustainable funding, while preserving open governance and public-interest objectives.

### 8.11.1 The workspace as a reference and test environment

The source site and Technical Manuscript describe a modular clinical core, canonical terminology, replaceable components and an open, vendor-neutral integration layer. Preserve the four operational roles of the workspace; continuous primary care; lifetime history; social protection and payers; and independent quality audit of both open-source and proprietary chains. The December event audit supplies explicit clinical requirements and test cases for these objectives, not a new centralised medical record mandate. Governance of identity, purpose-limited linkage, portability, correction provenance and safe access remains foundational.

The published technical companion specifies PostgreSQL, clinical and terminology schemas, KSH97-P, ICD mapping (including translation review), country packs (France and Guatemala), HPRIM-first French laboratory exchange strategy, FHIR/openEHR positioning, evidence retrieval and security. These are technical choices of a reference implementation, not evidence that an operational clinical system has been validated. Separate transport, content, test fixtures and artefacts; ensure backward-compatible migrations; test synthetic or authorised de-identified data before clinical use. Harmonised OMOP research datasets [R07] and vendor-neutral clinical persistence (openEHR, OpenMRS [R12]) provide complementary lessons; neither is imposed as IML's clinical core.
## 8.12 Relationship with the Technical Manuscript

This Founding Manuscript defines the scientific purpose, scope and quality principles. The companion Technical Manuscript will describe the PostgreSQL evidence database, country-source audit workflow, human validation process, evaluation engine, APIs, software-audit model, reference architecture, deployment options, security controls and reproducibility requirements. It should be completed after the documentary audit and country-profile workflow have stabilised, so that it documents a tested process rather than a speculative architecture.

## Key Messages - Part VIII

The objective is an operational open-source health and care environment, not merely a conceptual demonstrator. The information model should cover the complete individual health journey, including medical, nursing, allied-health, public- health and social-protection information, under purpose-limited access. The workspace should interoperate with social-security and payer services and remain deployable in countries or institutions lacking suitable digital infrastructure. IML should audit open-source and commercial software as well as the complete technical, organisational and institutional chain. Continuity, exportability, reversibility and fallback capacity are patient-safety and continuity-of-care requirements. Academic support and sustainable funding are necessary for credible development, testing and maintenance.

## 8.13 Common clinical core, canonical terminology and replaceable components

Terminology is not a decorative coding layer. It is part of the clinical meaning of the record. The current implementation consolidates a canonical iml_terminology environment with versioned concepts, designations, mappings, releases, provenance and mapping-resolution structures. KSH97-P provides a concise primary-care consultation vocabulary, while ICD-10 and national variants support more extensive classification. Progressive mappings should remain explicit and reviewable.

Meaningful actions should be attributable. Corrections should remain visible and reusable without silently rewriting the historical record. This architectural requirement directly supports the Learning domain, especially LRN-3.

AI functions should sit above durable clinical and evidence structures rather than become the structure itself. A model or provider may change while the clinical record, terminology and evidence trail remain intact. AI may assist summarisation, evidence retrieval, terminology support, missing-context detection and pattern recognition, but the human professional remains responsible for interpretation and action.

IML has begun to translate the Open Clinical Workspace from a conceptual reference environment into an implementable software architecture. This development does not change the purpose of the workspace. It remains an open-source, vendor-neutral and progressively deployable environment intended to support care, interoperability, evaluation and learning without creating unnecessary dependency on a single software product, cloud provider or national platform. The reference architecture is organised around three complementary layers: a common clinical core, an open integration layer and country-specific adaptation packs. PostgreSQL provides the current reference data foundation, while terminology, evidence retrieval and future AI services remain modular. The deployment model is deliberately broader than a browser-only national portal. Local and remote operation, offline capability, multiplatform deployment, exportability and documented dependencies are treated as resilience and autonomy requirements. These developments remain reference implementation work. Each module requires technical testing, clinical validation, cybersecurity review, documentation, usability assessment and external scientific review before operational claims can be made.

The Open Clinical Workspace should not become a new form of vendor lock-in created in the name of open source. Clinical data structures, terminology, integration interfaces, evidence retrieval, analytics and AI services should be separated through documented interfaces and explicit provenance. A database engine, terminology service, AI model or external connector may evolve or be replaced without destroying the meaning, history or auditability of the underlying health information. This modularity is not merely a software- engineering preference. Reversibility, portability and the capacity to continue care when a supplier, service or technology changes are part of the resilience of a Health Information Ecosystem.

# PART IX

## Responsible Artificial Intelligence and Scientific Integrity

Artificial intelligence now participates in the production, organisation, interpretation and communication of health information. For this reason, it cannot be treated as an external topic added at the end of a digital health strategy. It belongs inside the Health Information Ecosystem itself.

The question for IML is therefore not whether artificial intelligence should be used in health. It is under which conditions AI can contribute to better health while preserving scientific integrity, clinical responsibility, patient trust and democratic governance.

## 9.1 Why responsible AI belongs in IML

IML begins from a simple principle: health information should protect health. Artificial intelligence can support this objective when it helps professionals and institutions transform fragmented information into usable knowledge. It can also create risk when it amplifies poor-quality data, obscures uncertainty, reproduces bias or creates an illusion of authority.

Responsible AI is therefore not a separate ethical appendix. It is a maturity requirement. A Health Information Ecosystem that cannot govern AI responsibly cannot be considered mature, even if its technical infrastructure appears advanced.

## 9.2 AI as an ecosystem actor

Artificial intelligence should be understood as an ecosystem actor, but not as an autonomous moral or clinical agent. AI systems may summarise, classify, detect patterns, translate, retrieve evidence, identify missing context or support decision-making. Their contribution depends on the quality of the information they receive and the governance under which they operate.

In a mature ecosystem, AI does not replace clinicians, researchers or public authorities. It extends their capacity to analyse information while remaining accountable to human judgement, institutional responsibility and legal frameworks.

## 9.3 From information processing to knowledge support

The value of AI in health does not lie in producing more outputs. Its value lies in supporting better knowledge. An AI system that generates a plausible summary from incomplete information may be less useful than a simpler tool that identifies missing data, preserves clinical context or alerts the user to uncertainty.

IML therefore proposes evaluating AI not by sophistication alone but by its contribution to trustworthy knowledge. The central question becomes: does the AI function help people make better decisions, or does it merely automate information processing?

## 9.4 Human responsibility

Clinical judgement remains human. Scientific interpretation remains human. Ethical responsibility remains human. AI may assist, but it cannot assume professional accountability.

This principle is particularly important in clinical contexts where information is incomplete, ambiguous or value-laden. A model may identify correlations; a clinician must interpret their meaning for a specific patient. A system may generate a recommendation; an institution must determine whether and how such recommendations may be used.

IML therefore considers human responsibility a non-negotiable condition for AI use in health information ecosystems.

## 9.5 Transparency of AI-assisted writing and analysis

This manuscript itself was prepared with editorial and analytical assistance from OpenAI ChatGPT. This use should be disclosed because transparency is part of scientific integrity. AI supported drafting, structuring, language refinement and conceptual exploration. It did not replace authorship, accountability or final judgement.

The author remains responsible for the conceptual choices, methodological orientation, scientific claims and final content of the manuscript. Future IML publications should continue this practice by disclosing meaningful AI assistance when it contributes substantially to writing, analysis or interpretation.

## 9.6 Inspiration from the OpenAI Charter

The development of IML has been inspired in part by the aspiration expressed in the OpenAI Charter that advanced artificial intelligence should benefit all of humanity. This reference is not a claim of endorsement, partnership or institutional affiliation. It is an ethical inspiration.

Within IML, this aspiration is translated into a practical health objective: AI should contribute to trustworthy information, better decisions, improved prevention, scientific collaboration and more equitable Health Information Ecosystems. It should not increase opacity, dependency, inequality or institutional fragmentation.

## 9.7 Privacy, proportionality and data protection

Health data are among the most sensitive categories of information. Responsible AI therefore requires privacy by design, data minimisation, proportionality, access control, auditability and compliance with applicable legal frameworks.

The objective is not to feed AI systems with all available data. The objective is to provide appropriate information for clearly defined purposes, under explicit governance. In this respect, the principle of import on demand proposed for the Open Clinical Workspace is also relevant to AI: the least necessary information should be used for the most clearly justified purpose.

## 9.8 Bias, equity and representativeness

AI systems may reproduce or amplify inequalities when trained or deployed on incomplete, biased or poorly representative data. In health, this risk is particularly serious because vulnerable populations are often those whose information is most fragmented, least structured or least visible within digital systems.

IML therefore links responsible AI to health equity. AI readiness should include the capacity to evaluate bias, document limitations, monitor performance across populations and ensure that AI does not reinforce existing disparities in access, diagnosis, treatment or follow-up.

## 9.9 Scientific integrity and reproducibility

AI-assisted analysis must remain compatible with scientific integrity. This requires traceability of methods, documentation of data sources, version control of tools, explicit distinction between evidence and hypothesis, and reproducibility whenever possible.

Where AI supports research, evaluation or policy recommendations, its role should be described. Where AI generates outputs used in clinical or public health decisions, those outputs should be auditable, contestable and interpreted by qualified professionals.

AI-assisted country research. Artificial intelligence may help identify candidate sources, organise evidence, detect omissions, classify provisional evidence and generate draft summaries. It must not infer successful national implementation from the existence of laws or platforms, replace country expertise, or publish a profile as validated. All country interpretations and final scores remain subject to human review and responsibility.

### 9.9.1 Traceable clinical evidence retrieval — AI-EVIDENCE-01

One concrete AI workstream within the Open Clinical Workspace is a traceable clinical evidence-retrieval layer. Its purpose is not to allow a generative model to produce apparently authoritative answers from opaque sources. Its purpose is to preserve the chain between a clinical question, the evidence sources consulted, the records retrieved and the interpretation subsequently presented to a professional. The current reference architecture, identified as AI-EVIDENCE-01, separates evidence retrieval and provenance from later AI-assisted interpretation. A query may be associated with a clinical encounter or diagnostic assessment while the external search expression must remain de-identified. Query expressions and retrieval operations may be fingerprinted so that the process can be audited without copying unnecessary patient-identifying information into external search workflows. Each external source execution remains individually traceable. The architecture can record which source was consulted, whether the request succeeded, returned no results, was partial, unavailable, rate-limited, failed or was cancelled, together with result counts and technical metadata. Retrieved publications or records are represented canonically and can retain identifiers such as PMID, PMCID, DOI, NCT and Cochrane identifiers. The durable evidence record is separated from the transient AI model that may later summarise or compare it. The initial source registry includes PubMed/NCBI, Europe PMC, ClinicalTrials.gov, Crossref and public metadata from the Cochrane Library. These sources serve different purposes: bibliographic discovery, open-access links, trial registration, persistent metadata identification and systematic- review discovery.

Publisher full text is not stored by default. Access rights, licences and institutional entitlements remain respected. Passwords, session cookies, API secrets and institutional credentials must not be stored in the evidence tables. Connectors remain disabled until validated at application level. The existence of a schema or connector specification must never be interpreted as evidence that a clinical AI service is operational, validated or safe. AI may subsequently assist with summarisation, prioritisation, comparison, detection of

missing context or presentation of retrieved evidence. These functions should not erase provenance. A clinician or researcher should be able to determine where information came from, what was searched, what was not retrieved, and what limitations were detected. This architecture supports technological independence. Evidence provenance should survive replacement of an AI model or provider. The model may change; the evidence trail should remain.

### 9.9.2 AI-assisted discovery without epistemic substitution

AI can help identify previously unconnected sources, extract and classify eligibility requirements, find denominators and anomalies, retrieve apparently conflicting evidence, generate reproducible code and propose hypotheses. These capabilities are especially relevant for an independent investigator without an institutional research team. The scientific function is to expose and organise evidence, not to manufacture observations, supply absent data, or validate its own outputs. A source must be inspected; a generated summary is not the primary source. A prompt, model/version when known, timestamp, input source versions, method, outputs, human checks and corrections should be recorded to the extent necessary for audit. Avoid outputting sensitive personal information; use secure governed processing for permitted data.

Keep AI-EVIDENCE-01 (retrieval, source access, provenance and lifecycle) separate from the proposed AI-EVIDENCE-02 (appraisal, synthesis, claim-to-source lineage and clinical translation). Data quality and a correct narrative are separate. TrialGPT [R09] demonstrates an adjacent AI-assisted eligibility task; its aim is finding candidate trials, whereas IML asks whether routine observations can substantiate prespecified requirements retrospectively. Rejecting a clinical recommendation on independent evidence or documenting a conflicting result is a legitimate outcome. Institutional adoption of AI-assisted evidence is itself to be observed rather than assumed.

## 9.10 AI readiness as a maturity dimension

IML proposes that AI readiness should be considered a cross-cutting dimension of maturity. AI readiness does not simply mean access to advanced models. It means the ability of an ecosystem to deploy AI safely, transparently and usefully.

Potential indicators include the existence of AI governance policies, clinical validation procedures, audit mechanisms, bias monitoring, human oversight, transparency requirements, incident reporting, cybersecurity controls and training for professionals.

## 9.11 Boundaries of AI in health information ecosystems

Not every task should be automated. Not every dataset should be reused. Not every prediction should become a recommendation. A mature ecosystem must be capable not only of using AI but also of limiting its use.

The ability to say no is part of maturity. Responsible AI requires judgement about appropriate scope, acceptable risk, clinical relevance and social legitimacy.

## 9.12 Transition to roadmap and future work

Responsible AI reinforces the central logic of IML. Health is the objective. Information is the foundation. Interoperability is the path. AI may assist this path, but only if it remains governed by human responsibility, scientific evidence and public trust.

The final part of this manuscript therefore turns from principles and frameworks toward a roadmap for future work: scientific review, methodology refinement, technical implementation, case studies, publication strategy and community building.

## Key Messages - Part IX

Artificial intelligence is an ecosystem actor, not an autonomous clinical or moral authority. • AI should be evaluated by its contribution to trustworthy knowledge and better decisions, not by sophistication alone. • Human responsibility remains essential in clinical judgement, scientific interpretation and ethical decision-making. • Transparency of AI-assisted writing and analysis is part of scientific integrity. • The OpenAI Charter aspiration to benefit all of humanity is used as ethical inspiration, not as endorsement or affiliation. • Privacy, proportionality and data minimisation are necessary conditions for responsible AI in health. • AI readiness should be assessed as a cross-cutting maturity dimension within IML. • The capacity to limit inappropriate AI use is part of ecosystem maturity.

# PART X

## Roadmap and Future Work

"A framework becomes useful only when it helps people move from shared understanding to practical

improvement."

## 10.1 Why a roadmap matters

A scientific framework cannot remain only a set of concepts. If it is to serve health, it must become a pathway for action. The preceding parts of this manuscript have defined the philosophical, conceptual, methodological and operational foundations of the Interoperability Maturity Lab. The final part describes how these foundations may evolve into a practical programme of work.

The purpose of this roadmap is not to impose a single model on every country or institution. Health systems differ in their histories, financing structures, legal frameworks, technological infrastructures and professional cultures. A roadmap for interoperability must therefore be progressive, adaptable and respectful of context.

IML proposes that future development should follow a simple sequence: clarify concepts, validate methodology, demonstrate practical usefulness, build reusable tools, invite external review and maintain transparent versioning. This sequence is intentionally modest. It does not promise transformation overnight. It proposes a disciplined way to advance.

## 10.2 From manuscript to working programme

The present manuscript should be understood as the founding document of IML, not as its final form. Its immediate objective is to define a shared language and a coherent intellectual architecture. Future work should transform this architecture into specific instruments: indicator sets, assessment templates, case study protocols, software prototypes, governance recommendations and implementation guides.

This progression is important because many digital health initiatives fail when the conceptual, methodological and operational layers are developed separately. A technology may be built before the problem is clearly defined. An assessment may be performed before indicators are validated. A pilot may be launched before governance is understood. IML seeks to avoid this fragmentation by maintaining continuity between theory, methodology and implementation.

## 10.3 Versioning as scientific discipline

IML should evolve through explicit versioning. Each version of the manuscript, methodology and associated tools should be traceable. Changes should be documented. Concepts should not disappear silently. Indicators should not be modified without explanation. This approach treats the framework as a living scientific artefact rather than a static report.

Versioning serves several purposes. It allows external reviewers to comment on a specific state of the work. It enables comparison between methodological iterations. It supports transparency when indicators, scoring systems or definitions evolve. It also protects the intellectual continuity of the project.

The Alpha phase should focus on conceptual consolidation. The Beta phase should invite external scientific review. A release candidate should integrate comments, clarify limitations and prepare the framework for public use. Later versions should incorporate evidence generated by pilots and case studies.

## 10.4 External scientific review

The credibility of IML will depend on its capacity to expose its work to criticism and correction. External review remains an open invitation, not an administrative gate for exploratory work. No unperformed review will be represented as completed.

Reviewers may include clinicians, health informatics researchers, public health experts, interoperability specialists, representatives of payer organisations, patient representatives, software developers and policymakers. Their perspectives will differ, and this diversity is valuable. A Health Information Ecosystem cannot be understood from a single professional viewpoint.

External review should address at least four questions: whether the concepts are clear, whether the proposed dimensions are relevant, whether the methodology is feasible and whether the framework can support practical improvement. Review should also identify omissions, risks and possible unintended consequences.

## 10.5 Methodology handbook

A separate methodology handbook should be developed after the conceptual framework has stabilised. This handbook would translate the principles of IML into operational procedures. It should define indicators, evidence categories, scoring rules, weighting options, reviewer roles, documentation requirements and validation procedures.

The handbook should distinguish between core indicators, optional indicators and context-specific modules. Core indicators would allow comparability over time. Optional indicators would support adaptation to specific settings. Context-specific modules could address antimicrobial resistance, chronic disease management, payer interoperability, artificial intelligence readiness or low-resource implementation.

This separation between the founding manuscript and the methodology handbook is important. The manuscript defines the why and the what. The handbook defines the how.

## 10.6 Technical handbook

A technical handbook should accompany the methodology handbook. Its purpose would not be to prescribe a single technology stack, but to describe reference architectures, interoperability patterns and implementation principles compatible with open standards.

Topics may include FHIR-based exchange, terminology services, openEHR archetypes, patient identity, consent management, audit trails, secure APIs, import-on-demand mechanisms, modular databases, clinical context layers and integration with existing software. The technical handbook should also address hardware, operating-system diversity and interface constraints, using neutral quality criteria rather than platform preference, because interoperability is affected by the entire digital environment in which healthcare is practised.

The technical handbook should remain vendor-neutral. Its purpose is to help ecosystems avoid dependency, duplication and fragmentation, not to promote a particular product.

The technical handbook should also include a reference toolchain matrix. This matrix should identify the functions to be tested, possible open-source components, installation requirements, security assumptions, data models, interoperability interfaces, audit mechanisms, testing scenarios and replacement criteria. Its purpose would be to make the reference implementation reproducible without turning any tool into a mandatory IML product.

## 10.7 Case study programme

Case studies are essential because interoperability becomes meaningful only when applied to concrete problems. IML proposes antimicrobial resistance and multidrug-resistant bacteria as the first demonstrator, but future case studies should progressively broaden the field.

Potential case studies include chronic disease management, vaccination continuity, laboratory result interpretation, cross-border care, emergency care, medication reconciliation, payer interoperability, rare disease registries, environmental health and responsible AI deployment.

Each case study should be designed to answer a precise question. It should identify the information required, the actors involved, the current fragmentation points, the maturity dimensions tested and the improvement expected. In this sense, case studies become laboratories for the framework itself.

## 10.8 Implementation pathway

Implementation should proceed in stages. The first stage consists of conceptual consolidation and expert review. The second stage consists of methodological formalisation. The third stage consists of a small demonstrator focused on a specific use case. The fourth stage consists of reusable tools and templates. The fifth stage consists of broader ecosystem assessment and continuous improvement.

This staged approach protects IML from excessive abstraction. It also protects it from premature technological development. A tool should be built only when the problem, users, information flows and governance requirements have been sufficiently clarified.

A future implementation pathway should include the search for an institutional reference environment capable of combining academic research, public health expertise, clinical or microbiological field access, software development capacity and independent evaluation. IML should not become only a conceptual framework. It should evolve toward a governed reference implementation that can test digital health software quality against real health information flows and compare existing solutions through transparent, reproducible and health-oriented criteria.

This pathway should also advance the identity principle established in Domain 3. Future prototypes should evaluate a universal health and research number derived from recognised national identifiers, a governed jurisdictional or geographic reference and protected keyed hashing. It should support authorised This pathway should also preserve the identity principle established in Domain 3. IML

should avoid proposing a new multicentre, longitudinal and epidemiological studies, while remaining distinct from temporary access tokens, QR carriers and GDHCN-compatible verifiable universal identity number. Instead, future prototypes should test how existing national identifiers, digital identity certificates. Algorithm and key versions should remain protected metadata rather than visible components of the permanent number. Any pilot requires legal, ethical, security, equity and governance review. wallets, trusted brokers, temporary access tokens, QR-based authorisation and patient-mediated consent can support linkage, deduplication and access without unnecessary exposure of sensitive identity data.

### 10.8.1 Institutional partnership and financing

IML has reached a stage at which individual conceptual work is no longer sufficient. The development of an operational open-source health and care environment, independent audit protocols and a reproducible technical infrastructure requires institutional support and sustainable financing. A European university, university hospital, academic health system, public-health institute or multidisciplinary research centre could provide the scientific home needed to connect care, teaching, research, engineering, evaluation and deployment. Funding should support software engineering, clinical and paramedical participation, security, legal and ethical work, documentation, validation, training, maintenance and coordination. The absence of current funding should be stated transparently as a project limitation and as a priority for the next phase.

## 10.9 Publication, DOI and open documentation

When sufficiently mature, IML should become publicly citable. A digital object identifier, for example through an open research repository, would allow specific versions to be referenced. A public documentation repository could track changes, host templates and invite contributions.

Publication should not be understood only as dissemination. It is part of scientific accountability. A citable version requires clear authorship, transparent methodology, documented limitations and openness to critique. If IML aims to support health information ecosystems, its own documentation should model the transparency it recommends.

A direct contact pathway should also remain visible. Scientific criticism, evidence review, clinical expertise, institutional perspectives and collaborative case-study proposals are part of IML maturity. A public website without a reliable contact and review pathway would contradict the manuscript’s own emphasis on Institutional Engagement and institutional responsiveness.

### 10.9.1 Website as a public review interface

## 10.10 Building an IML community

No framework can mature without a community. IML should progressively invite participation from clinicians, researchers, informaticians, public health authorities, payer organisations, software developers, patient representatives and institutions. The community should not be built around agreement alone. It should be built around constructive disagreement, shared learning and practical improvement.

Community building may begin modestly: a small group of reviewers, a public glossary, an initial AMR demonstrator, a repository of indicators and a set of open questions. Over time, this can grow into working groups, country profiles, implementation pilots and scientific publications.

### 10.10.1 Sequence of work without waiting for institutional endorsement

1. Preserve and version the full scientific and technical foundation; publish exploratory claims with explicit source scope, uncertainty and status after author review.
2. Harmonise IAF, EVP, CPRI and RIR definitions and historical profiles in a review branch; retain the six domains, cross-cutting dimensions, early indicator catalogue and existing reference tools.
3. Reanalyse the frozen ClinicalTrials.gov corpus for information requirements, then extend through full protocols and observational research. Conduct internal checks; seek independent review but state when unavailable.
4. Conduct bounded public-source feasibility studies for NY/CA, France, and other profiles, plus administrative and patient-safety tracers. Identify real all-examination frames and permission routes. A lack of access is a feasibility finding, not a negative performance score.
5. Where authorised data and adequate reference are available, run the common paired reconstruction audit. Report non-arbitrable cases, actual sample frame, code, error distribution and repeatability. Do not deem a demonstration of software interoperability a validated population result.
6. Evaluate use, response and correction over time, including possible legitimate non-adoption. Revisit and improve the workspace and clinical continuity through testable findings.
7. Keep publication, code, source logs and corrections open when permissible. If future collaboration becomes possible, prioritize replication rather than endorsement.

This replaces the idea of awaiting external approval before exploratory work while upholding the distinction between exploratory, measured, internally checked and independently reproduced work.

## 10.11 Future research agenda

Several research questions emerge from this manuscript. How should Health Information Ecosystems be measured? How can Institutional Engagement be operationalised as an indicator? How can payer interoperability be evaluated across different financing models? How should clinical context preservation be implemented technically and governed ethically? How can AI readiness be assessed without encouraging premature automation?

These questions are not weaknesses of IML. They are its research programme. A mature framework should identify what remains uncertain and organise future work around those uncertainties.

## 10.12 From roadmap to shared responsibility

The roadmap proposed here returns to the founding principle of the manuscript: health information is a shared responsibility. Every actor in the ecosystem contributes to the quality, continuity and trustworthiness of information. Every actor can also contribute to its fragmentation.

IML therefore cannot be built by one institution alone. It requires scientific discipline, technical openness, professional engagement, institutional courage and public trust. The roadmap is not a promise that interoperability will be achieved. It is a proposal for how progress can be pursued with humility and persistence.

The future of health information interoperability will not be determined by the number of systems connected, but by the ability of ecosystems to transform trustworthy information into knowledge that protects health. This is the ambition of the Interoperability Maturity Lab.

Technical companion document. The IML roadmap includes a separate Technical Manuscript describing the PostgreSQL database, evidence-audit model, evaluation engine, human review workflow, API publication layer, security and reproducibility requirements. This document should evolve alongside the application and should be made auditable and reproducible before exploratory publication. Validated country publication requires empirical evidence and an explicit account of the validation actually performed.

## Key Messages - Part X

The IML roadmap transforms the manuscript from a conceptual framework into a programme of work. • Versioning is part of scientific discipline and protects editorial continuity. • The opportunity for public critique and correction is built into the framework; external review status is disclosed. • The methodology handbook and technical handbook should remain distinct but connected. • Case studies are laboratories for the framework and should begin with AMR/BMR. • Publication, DOI and open documentation can make IML citable, transparent and reusable. • Community building should invite critique as well as collaboration. • Future research questions are part of the value of IML, not signs of incompleteness. • The roadmap should remain progressive, adaptable and oriented toward health improvement. • Future IML work should evaluate professional role alignment and institutional responsiveness as practical conditions for digital health software quality and ecosystem learning.

### 10.12.1 Comparative patient-harm research programme

The patient-harm, redress and system-learning workstream should proceed as a protocol-driven comparative study. The next step is source mapping and definition harmonisation, followed by transparent methodological review and, where available, external critique; no validated score is claimed without the required evidence.

# PART XI

## Open Source Governance, Licensing and Intellectual Property

## 11.1 Why Governance Matters

The long-term success of an international digital health project depends not only on its technical architecture but also on the way it is governed.

Experience from major open-source initiatives has shown that transparent governance, clear licensing policies and predictable contribution processes are essential to ensure sustainability, trust and broad international adoption.

IML therefore considers governance as a core component of the project rather than an administrative afterthought.

## 11.2 Open Source as a Strategic Choice

IML is conceived as an open-source initiative because openness promotes:

scientific reproducibility; transparency; independent security assessment; international collaboration; long-term sustainability; interoperability; adaptation to local healthcare systems; reduction of vendor lock-in.

Open source is not regarded merely as a software distribution model but as a means of fostering a collaborative ecosystem capable of evolving over decades.

## 11.3 Vendor Neutrality

IML does not seek to promote any specific commercial vendor.

Its architecture is intentionally designed to allow healthcare organisations to select the solutions that best meet their needs while preserving interoperability through open standards and well-defined interfaces.

This principle applies equally to clinical software, databases, laboratory systems, imaging platforms and national digital health infrastructures.

## 11.4 Respect for Existing Open Source Communities

IML recognises the considerable work already accomplished by many international open-source projects.

Whenever mature and actively maintained components already exist, IML will favour their adoption and integration rather than unnecessary redevelopment.

Examples may include clinical information systems, terminology services, laboratory systems, imaging platforms, identity management solutions and interoperability frameworks.

The objective is to strengthen the global open-source health ecosystem through collaboration rather than fragmentation.

## 11.5 Licensing Principles

The licensing strategy of IML shall pursue several complementary objectives.

The licence should:

guarantee long-term openness of the project; encourage academic and institutional collaboration; facilitate international adoption; remain compatible with major open-source health projects whenever possible; support modular development; provide legal clarity for contributors; encourage innovation without compromising the openness of the core platform.

Different components of IML may eventually use different licences when justified by their technical or legal context, provided that overall compatibility and transparency are preserved.

## 11.6 Intellectual Property

IML aims to preserve a clear and transparent intellectual property framework.

Software developed within the project should remain openly available under the applicable project licences.

Contributors should receive appropriate recognition for their work.

Scientific publications, technical documentation, reference models and specifications should remain openly accessible whenever possible.

Any third-party software incorporated into IML shall continue to respect the licences established by their respective authors.

## 11.7 Community Contributions

IML welcomes contributions from:

healthcare professionals; software developers; universities; research institutions; public authorities; non-governmental organisations; standards organisations; patients and citizens; industry partners supporting open standards.

Contribution processes should be transparent, documented and based on peer review.

## 11.8 Decision-Making

Technical and strategic decisions should be taken through open and documented governance processes.

Major architectural decisions should be justified publicly.

Whenever possible, consensus should be preferred over unilateral decisions.

The governance model should remain sufficiently flexible to accommodate international participation while ensuring the long-term coherence of the project.

## 11.9 Sustainability

IML recognises that sustainable open-source projects require stable financial resources.

Long-term sustainability may rely on a combination of:

research funding; public grants; institutional partnerships; professional services; training; support activities; donations and philanthropy; international collaborations.

The open-source nature of IML should remain independent of any single funding source.

## 11.10 Future Governance

As the project grows, IML intends to establish a formal governance structure capable of coordinating international development while preserving the project's founding principles.

Future versions of this document will define, among other topics:

governance bodies; contributor agreements; licensing policy; release management; quality assurance processes; long-term stewardship of the project; relationships with partner organisations and external open-source communities.

This governance framework should ensure that IML remains an open, transparent, collaborative and internationally accessible health information environment for many years to come.

### 11.11 Independence, attribution and transparent governance

Open scientific governance extends beyond code licences: disclose authorship and AI assistance, preserve prior editions with dates, record conflicts of interest, provide explicit correction and challenge procedures, and publish negative findings when lawful. Professional, patient and institutional contributions are welcome but no institution is presumed to sponsor or approve IML. Avoid using lack of institutional endorsement as evidence for or against a scientific claim. Research questions, public evidence, pilot data and software implementation have different governance conditions. The source and consent of data, clinical safety and licensing remain constraints, not propositions made optional by open research. No licence to published code or manuscript implies a licence to patient data, copyrighted reference texts or institutional systems.

## ANNEXES

The following annexes are designed as operational tools for the IML Founding Manuscript. They provide definitions, templates, indicators and working instruments that will evolve through scientific review, implementation experience and future versions of the IML framework.

# Annex A - Glossary of Core Concepts

This glossary defines the core vocabulary used throughout the manuscript. The purpose is not to impose fixed terminology, but to provide a stable working language for scientific review and practical implementation.

| Concept | Working definition |
| --- | --- |
| Health Information Ecosystem | The dynamic network of individuals, organisations, technologies, governance mechanisms and information flows that collectively generate, validate, exchange, interpret and use trustworthy health information in order to protect and improve health. |

| Concept | Working definition |
| --- | --- |
| Continuity of Health Information | The capacity of health information to accompany the patient and the health system across time, settings and authorised actors without losing meaning, integrity or clinical relevance. |
| Knowledge Continuity | The capacity of successive clinical, public health and research activities to build upon previous validated knowledge rather than repeatedly restarting from fragmented information. |
| Clinical Context Preservation | The preservation of the clinical circumstances that give health information its meaning, including symptoms, diagnosis, indication, treatment, evolution and relevant risk factors. |
| Institutional Engagement | The willingness and capacity of organisations to participate in dialogue, cooperation, governance and implementation activities that support interoperability. |
| Institutional Readiness | The practical preparedness of an organisation or ecosystem to collaborate, respond, align incentives, allocate resources and participate in interoperable health information processes. |
| Payer Interoperability | The capacity of public insurers, national health services, private insurers and mutual organisations to exchange appropriate information with clinical and public health actors under trustworthy governance. |
| Open Health and Care Workspace | An open-source, vendor-neutral and operational environment designed to integrate medical, nursing, allied-health, laboratory, pharmacy, public-health, research and social-protection information; interoperate with existing systems and payers; operate independently where |
| Information Stewardship | The collective responsibility to maintain the quality, security, traceability, proportionality and usefulness of health information throughout its |
| Progressive Interoperability | The principle that interoperability should be improved step by step according to context, resources, priorities and measurable progress rather than through a single ideal model. |
| Database Quality in Health Information Ecosystems | The capacity of database technologies and data stores to preserve trustworthy health information through integrity, security, traceability, reversibility, portability, correction, backup, restoration and long-term |
| Identity Access Layer | A secure trust and access layer that works with existing national, local or organisational identity systems to generate purpose-limited, auditable and privacy-preserving access tokens without creating a new personal identity number. |
| Contextual Access Token | A temporary, signed, auditable and revocable proof that identity or authorisation has been verified for a defined health information purpose, under defined rules and for a defined duration. |
| QR-based Authorisation | The use of a QR code as a practical carrier for a temporary access token or verification link. In IML, a QR code should not contain sensitive identity or health information in clear text. |
| Digital Health Software Quality | A transparent, reproducible and health-oriented evaluation approach for |

| Concept | Working definition |
| --- | --- |

A longitudinal, provenance-preserving representation capable of including all information relevant to an individual’s health journey, including medical, nursing, allied-health, laboratory, pharmacy, rehabilitation, prevention, public-health, patient-reported and social- protection information, subject to lawful and purpose-limited access.

Comprehensive Individual Health and Care Record

The capacity to maintain, update, migrate, export, restore or substitute essential digital services without losing information, clinical context, accountability or continuity of care.

Software Continuity

An assessment of the complete service chain, including identity, roles, devices, operating systems, databases, interfaces, terminologies, cybersecurity, hosting, maintenance, contracts, export, migration and governance, rather than a product in isolation.

Chain-wide Digital Health Audit

The documented capacity to continue an essential health information function when an existing product or provider becomes unavailable, unsupported, unsafe or unable to return usable information.

Substitution and Fallback Capacity

| Concept | Working definition |
| --- | --- |
| Benchmark | assessing whether digital health software preserves meaning, clinical context, auditability, correction capacity, portability, security, interoperability usefulness and measurable contribution to |
| Professional Role Alignment | The degree to which health professions’ training, legal scope, access rights, responsibilities, remuneration, recognition and participation in governance correspond to their real contribution to health information generation, interpretation, correction, reuse |
| Digital Health Workforce Transformation | The adaptation of health professional education, continuing training, skill mix, teamwork and digital competencies to the information-intensive, interoperable and AI-enabled conditions |
| Institutional Responsiveness | The capacity of institutions to receive, acknowledge, review, redirect or decline external scientific, technical or operational proposals through transparent contact points, procedures and |
| Foundational Identification System | A government-recognised identity system intended to provide general proof of identity across sectors. In IML, foundational identification systems such as those discussed by ID4D are treated as external trust infrastructures that may support health interoperability, but they should not be duplicated, exposed |
| Public Website Alignment | The editorial discipline by which the public IML website, downloadable manuscript, methodology statements, country notes, identity-access explanations and contact pathway remain consistent with the scientific definitions, limitations |

### Further glossary terms

| Term | Working definition |
| --- | --- |
| Historical health event | An actual event occurring in a defined population, context and period, distinguishable from its records. |
| Reconstructibility | Question-specific ability to correctly recover, link and interpret required observations and their temporal/provenance relationships. |
| Information utilisation | Demonstrably reviewed and interpreted information informing a decision (including justified non-action). |
| Institutional evidence uptake | Traceable receipt, appraisal, decision, response and actual follow-through for a relevant evidence claim in a defined remit. |
| Open reproducibility | Availability of definitions, source versions, methods, code and allowable outputs sufficient for scrutiny or rerunning, without disclosing protected data. |
| Independent reproduction | A separate investigator actually repeats an analysis or measurement; not inferred from openness or AI assistance. |
| ND | Not determined; distinct from established absence and N/A (not applicable by prior rule). |
| RIR | Randomisation and Information Reconstructibility, proposed paired trace audit. |
| CPRI | Clinical Pathway Reconstructibility Index, catalogue of information requirements; documentary findings are not patient-level performance. |
| EVP | Empirical Validation Protocol, indicator-specific measurements with denominators. |
| IAF | Institutional Auditability Framework, evidence-reliability audit. |

# Annex B - Acronyms and Abbreviations

| Acronym | Meaning |
| --- | --- |
| AI | Artificial Intelligence |
| AMR | Antimicrobial Resistance |
| BMR | Bacteries multiresistantes / Multidrug-resistant bacteria |
| DICOM | Digital Imaging and Communications in Medicine |
| EHR | Electronic Health Record |
| FHIR | Fast Healthcare Interoperability Resources |
| HL7 | Health Level Seven International |
| IHE | Integrating the Healthcare Enterprise |
| IML | Interoperability Maturity Lab |
| LOINC | Logical Observation Identifiers Names and Codes |
| MDRO | Multidrug-resistant organism |
| OECD | Organisation for Economic Co-operation and Development |
| SNOMED CT | Systematized Nomenclature of Medicine - Clinical Terms |
| UTI | Urinary Tract Infection |
| WHO | World Health Organization |
| ID4D | Identification for Development, World Bank Group |
| TEC-7 | Technical Interoperability |
| GOV-5 | Governance and Standards |

# Annex C - Proposed IML Indicator Catalogue

The following indicators are preliminary. They are intended to support expert review and future methodological refinement. Each indicator should eventually be linked to evidence sources, scoring guidance and validation procedures.

| ID | Domain | Draft indicator |
| --- | --- | --- |
| GOV-1 | Governance and Standards | Existence of a national or regional interoperability governance structure with defined responsibilities. |
| GOV-2 | Governance and Standards | Publication of implementation guides for core health information exchange processes. |

| ID | Domain | Draft indicator |
| --- | --- | --- |
| GOV-3 | Governance and Standards | Transparent processes for updating standards, terminology and governance rules. |
| TEC-1 | Technical Interoperability | Availability of secure APIs or exchange services for priority clinical information. |
| TEC-2 | Technical Interoperability | Ability to exchange laboratory, prescription, discharge and imaging metadata using recognised standards. |
| TEC-3 | Technical Interoperability | Existence of testing environments, sandboxes or conformance mechanisms. |
| IDT-1 | Identity, Consent and Trust | Reliable patient identification across participating |
| IDT-2 | Identity, Consent and Trust | Operational consent or lawful-basis mechanisms appropriate to data use. |
| ADP-1 | Adoption and Use | Routine use of interoperable workflows by clinicians rather than pilot-only implementation. |
| ADP-2 | Adoption and Use | Training and support mechanisms for professionals and |
| SEC-1 | Security and Resilience | Defined cybersecurity and incident response procedures for interoperable exchanges. |
| SEC-2 | Security and Resilience | Auditability and traceability of access to sensitive health |
| LRN-1 | Feedback, Correction and Learning | Mechanisms for correcting erroneous information across systems. |
| LRN-2 | Feedback, Correction and Learning | Use of interoperability indicators to support continuous improvement. |
| INS-1 | Institutional Engagement | Identified institutional contact points for scientific and operational collaboration. |
| PAY-1 | Payer Interoperability | Defined pathways for appropriate information exchange between clinical actors and payers. |
| AI-1 | AI Readiness | Documented governance for AI-assisted use of health information under human responsibility. |
| TEC-4 | Technical Interoperability | Operating environments are documented and assessed for lifecycle support, portability, maintainability and capacity to support secure interoperable exchange. |
| SEC-3 | Security and Resilience | Operating systems used in clinical or infrastructure settings are covered by patch management, hardening baselines, |

| ID | Domain | Draft indicator |
| --- | --- | --- |
|  |  | audit mechanisms and recovery procedures. |
| TEC-5 | Technical Interoperability | The ecosystem documents database technologies used for priority health information, including data models, export formats, migration procedures, backup and recovery mechanisms, audit capabilities and long-term |
| SEC-4 | Security and Resilience | Databases storing sensitive health information implement access control, encryption where appropriate, audit logs, role separation, backup testing, recovery procedures and secure configuration aligned with recognised benchmarks. |
| LRN-3 | Feedback, Correction and Learning | The ecosystem supports correction, versioning and traceable reuse of database-held information to preserve |
| IDT-3 | Identity, Consent and Trust | The ecosystem can use existing national, local or organisational identity systems through a secure identity- access layer that generates purpose-limited, auditable and privacy-preserving access tokens without creating a new |
| IDT-4 | Identity, Consent and Trust | QR codes, mobile applications or digital wallets used for access contain temporary, signed and revocable tokens or verification links rather than sensitive identity or health |
| TEC-6 | Technical Interoperability | The ecosystem can test digital health software against transparent and reproducible criteria, including preservation of meaning, clinical context, auditability, correction, portability, reversibility, security, |
| LRN-4 | Feedback, Correction and | The ecosystem uses software evaluation results, incidents, |

| ID | Domain | Draft indicator |
| --- | --- | --- |
|  | Learning | feedback, correction requests and interoperability failures to improve software configuration, governance, |
| ADP-3 | Adoption and Use | The ecosystem documents whether health professions have training, access rights, responsibilities and governance participation aligned with |
| INS-9 | Institutional Engagement | The ecosystem has documented procedures for receiving, acknowledging, reviewing, redirecting or declining external scientific, technical or operational |
| IDT-5 | Identity, Consent and Trust | The ecosystem documents how health identity mechanisms align with national or foundational identification systems and international good-practice |
| GOV-4 | Governance and Standards | Public documentation, website content and manuscript versions are maintained with explicit alignment, versioning, contact pathways and |

### Additional governance, professional competence and learning indicators

| Code | Domain | Proposed indicator |
| --- | --- | --- |
| GOV-TRN-01 | Governance and Standards | Defined, resourced, accessible and evaluated continuing professional education for health- information and interoperability responsibilities. |
| ADP-TRN-01 | Adoption and Use | Demonstrated ability of professional groups to retrieve, interpret, communicate and correct information during realistic workflows. |
| LRN-1 | Feedback, Correction and Learning | Mechanisms for detecting, reporting and investigating data, workflow or interoperability errors. |
| LRN-2 | Feedback, Correction and Learning | Use of incidents, audits, outcomes, user feedback and interoperability indicators to change practice or systems. |
| LRN-3 | Feedback, Correction and Learning | Correction, versioning and traceable reuse of information already held in databases and reused across systems. |
| LRN-4 | Feedback, Correction and Learning | Whether official references remain accessible, precise, current, attributable, coherent and correctable over time. |
| LRN-5 | Feedback, Correction and Learning | Demonstrated capacity to receive, examine and substantively answer relevant documented inquiries, and to act on authoritative findings, warnings and recommendations. |

GOV-TRN-01 and ADP-TRN-01 are distinct, complementary and unscored until relevant definitions, evidence and measurement are adequate; independent review status is reported separately. The LRN criteria describe substantive learning and correction, not merely the presence of communication channels.

# Annex D - Evidence Grading Template

Evidence grading is intended to distinguish documented facts from expert judgement and IML proposals. This distinction is essential for scientific transparency.

| Level | Category | Description |
| --- | --- | --- |
| Level A | Direct evidence | Official documents, legal texts, standards, peer-reviewed studies or validated public datasets. |
| Level B | Documented implementation | Public reports, implementation guides, official dashboards, technical documentation or audited programme information. |
| Level C | Expert-informed evidence | Structured expert interviews, Delphi processes, professional consensus or institutional responses. |
| Level D | Exploratory evidence | Preliminary observations, pilots, non-systematic documentation or early-stage project information. |
| Level E | Research hypothesis | Conceptual proposal requiring validation before use in scoring or comparison. |

### Evidence status supplementation

The original E0–E5 and A-category evidence templates are preserved as legacy evidence schemes, not translated into each other or into RIR levels. Every new finding shall carry source scope, population, unit, period, provenance, method, missingness and the validation actually achieved. A publicly accessible method can be reproduced without claiming someone has already done so. The active distinction ND / N/A / documented zero controls new measurements.

# Annex E - AMR / BMR Minimum Dataset Template

The AMR demonstrator requires clinical meaning. The following dataset is proposed for the MDR E. coli urinary tract infection use case. It is designed to distinguish resistant isolates from clinically meaningful infections.

| Dataset block | Elements |
| --- | --- |
| Patient context | Age group, sex, pregnancy status when relevant, care |
| Clinical symptoms | Dysuria, frequency, urgency, flank pain, pelvic pain, delirium or systemic symptoms when relevant. |

| Dataset block | Elements |
| --- | --- |
| Fever and severity | Temperature, sepsis criteria if applicable, hospitalisation |
| Complication context | Male sex, pregnancy, catheter, urinary tract abnormality, immunosuppression, recurrent infection. |
| Urinalysis | Leukocyturia, nitrites, haematuria when available. |
| Culture | Specimen type, collection date, organism, quantitative |
| Antibiogram | Susceptibility profile, resistance phenotype, MDR status, ESBL/carbapenemase markers if available. |
| Clinical interpretation | Colonisation, contamination, asymptomatic bacteriuria, symptomatic infection, uncertain status. |
| Diagnosis retained | Clinician diagnosis, coding, differential diagnosis where |
| Treatment | Antibiotic prescribed, dose, duration, route, treatment |
| Outcome | Clinical improvement, recurrence, hospitalisation, |
| Public health use | Aggregated surveillance, outbreak detection, resistance trend analysis, stewardship feedback. |

# Annex F - Payer Interoperability Indicators

Payer interoperability is proposed as a distinctive IML contribution. These indicators should be adapted to national contexts, including single-payer, national health service, mixed public-private and mutual insurance systems.

| ID | Indicator | Draft description |
| --- | --- | --- |
| PAY-1 | Mapping of payer actors | Public insurers, national health services, private insurers and mutual organisations are identified as ecosystem actors. |
| PAY-2 | Care pathway continuity | Payer-held information can support longitudinal understanding of care pathways under appropriate governance. |
| PAY-3 | Prevention support | Payer information is used to support prevention, screening or chronic disease follow-up without inappropriate surveillance. |
| PAY-4 | Clinical-payer boundary | Clear rules define what information may be exchanged between clinical and payer systems. |
| PAY-5 | Public-private coordination | Mechanisms exist to coordinate information across public and complementary/private payers where relevant. |
| PAY-6 | Equity monitoring | Payer information contributes to identifying inequalities in access, delays or unmet needs. |
| PAY-7 | Patient transparency | Patients can understand how payer-held information is used and by whom. |
| PAY-8 | Auditability | Access and reuse of payer information are traceable and accountable. |

# Annex G - Institutional Engagement and Readiness Indicators

| ID | Indicator | Draft description |
| --- | --- | --- |
| INS-1 | Public contact points | Institutions publish or identify appropriate contact points for interoperability, research and collaboration. |
| INS-2 | Responsiveness | Institutions have procedures for responding to external scientific or operational collaboration requests. |
| INS-3 | Collaborative governance | Stakeholders from clinical, technical, patient, payer, public health and research communities participate in |

| ID | Indicator | Draft description |
| --- | --- | --- |
|  |  | governance. |
| INS-4 | Pilot participation | Institutions can participate in limited, well-governed pilot projects without requiring full system replacement. |
| INS-5 | Transparency | Methodologies, results and limitations of interoperability programmes are publicly documented where possible. |
| INS-6 | Learning capacity | Feedback from failures, delays and non- adoption is used to improve implementation strategy. |
| INS-7 | Resource alignment | Financial, human and technical resources are aligned with interoperability objectives. |
| INS-8 | Sustainability | Institutional commitment extends beyond individual projects or short-term funding cycles. |
| INS-9 | Institutional responsiveness to external proposals | Institutions have documented procedures for receiving, acknowledging, reviewing, redirecting or declining external scientific, technical or operational proposals related to digital health interoperability, with clear contact points and reasonable response timelines. |

# Annex H - Suggested Citation and Review Template

Suggested citation

Barrios R. Interoperability Maturity Lab (IML): A Scientific Framework for Trusted Health Information Ecosystems. Founding Manuscript. Interoperability Maturity Lab, 2026. https://www.imlhealth.org.

Interoperability Maturity Lab public website: https://www.imlhealth.org. The website is the public review and communication layer of the manuscript and should be cited with access date when used as a source.

# Annex I - Targeted Literature Support for IML Original Concepts

This annex adds targeted literature support for concepts that are central or relatively original within IML. It does not transform IML proposals into established definitions. It maps each concept to adjacent scientific, institutional or standards-based literature that can support external review, future citation work and methodological validation.

The objective is deliberately modest: to show that IML is not built in isolation, while preserving the manuscript's own contribution. A full systematic review should be developed in a later methodology handbook or companion paper.

### I.1 Selected references for future cited versions

World Health Organization. Global strategy on digital health 2020-2025. Geneva: WHO, 2021. • Global Digital Health Monitor. Indicator Guide and methodology pages. Digital Health Monitor / WHO-recognised monitoring platform.

Global Digital Health Monitor. Country profile and country list pages. Country-level scorecards include government approval status indicators where available; these should be rechecked in later IML versions as validation status evolves.

World Health Organization. Global Digital Health Monitor beta platform. WHO Data dashboard notice stating that the beta version will replace the existing platform once data have been reviewed and validated by participating Member States.

Organisation for Economic Co-operation and Development. Health Data Governance for the Digital Age. OECD Publishing, 2022. • Agency for Healthcare Research and Quality. About Learning Health Systems. AHRQ. • National Academy of Medicine. Learning Health System Series. • Haggerty JL, Reid RJ, Freeman GK, Starfield BH, Adair CE, McKendry R. Continuity of care: a multidisciplinary review. BMJ. 2003;327:1219-1221. • Damschroder LJ et al. The updated Consolidated Framework for Implementation Research based on user feedback. Implementation Science. 2022. • Proctor EK et al. Outcomes for implementation research: conceptual distinctions, measurement challenges, and research agenda. Administration and Policy in

Mental Health. 2011. • World Health Organization, UNICEF, UNFPA and PATH. Digital Implementation Investment Guide: integrating

digital interventions into health programmes. 2020. • Centers for Medicare & Medicaid Services. CMS Interoperability and Prior Authorization Final Rule CMS-0057-

F. 2024. • HL7 Da Vinci Project. Payer Data Exchange Implementation Guide. • World Health Organization. Ethics and governance of artificial intelligence for health. Geneva: WHO, 2021.

National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0). NIST AI 100- 1, 2023. • World Health Organization. Ethics and governance of artificial intelligence for health: guidance on large multi-modal models. Geneva: WHO, 2025. • ISO/IEC 25010:2023. Systems and software engineering - Systems and software Quality Requirements and Evaluation (SQuaRE) - Product quality model. • IEEE Std 1003.1-2024 / The Open Group Base Specifications Issue 8. POSIX.1-2024. • National Institute of Standards and Technology. The NIST Cybersecurity Framework (CSF) 2.0. 2024. • Center for Internet Security. CIS Benchmarks. • ISO/IEC 9075-1:2023. Information technology - Database languages SQL - Part 1: Framework. • National Institute of Standards and Technology. Security and Privacy Controls for Information Systems and Organizations. NIST SP 800-53 Rev. 5. • OWASP. Database Security Cheat Sheet. • National Institute for Health and Care Excellence (NICE). Evidence Standards Framework for Digital Health Technologies. London: NICE. https://www.nice.org.uk/what-nice-does/digital-health/evidence-standards-framework-esf-for-digital-health-technologies • Unsworth H, Dillon B, Collinson L, et al. The NICE Evidence Standards Framework for digital health and care technologies. npj Digital Medicine. 2021;4:139. https://doi.org/10.1038/s41746-021-00538-8 • Association of American Medical Colleges. About Us. AAMC. https://www.aamc.org/about-us • International Medical Device Regulators Forum. Software as a Medical Device (SaMD): Clinical Evaluation. IMDRF/SaMD WG/N41FINAL:2017. https://www.imdrf.org/sites/default/files/docs/imdrf/final/technical/imdrf-tech-170921-samd-n41-clinical-evaluation_1.pdf • Medical Device Coordination Group. Guidance on Clinical Evaluation (MDR) / Performance Evaluation (IVDR) of Medical Device Software. MDCG 2020-1. European Commission, 2020. https://health.ec.europa.eu/system/files/2020-09/md_mdcg_2020_1_guidance_clinic_eva_md_software_en_0.pdf • European Commission. European Digital Identity. European Commission, Digital economy and society. https://commission.europa.eu/topics/digital-economy-and-society/european-digital-identity_en • European Commission. EU Digital Identity Wallet documentation. https://ec.europa.eu/digital-building-blocks/sites/spaces/EUDIGITALIDENTITYWALLET/pages/694487738/

EU+Digital+Identity+Wallet+Home • European Union. Regulation (EU) 2024/1183 of the European Parliament and of the Council of 11 April 2024 amending Regulation (EU) No 910/2014 as regards establishing the European Digital Identity Framework. Official Journal of the European Union, 2024. https://eur-lex.europa.eu/eli/reg/2024/1183/oj/eng • European Commission. European Health Data Space Regulation. https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en • European Union. Regulation (EU) 2025/327 on the European Health Data Space. Official Journal of the European Union, 2025. https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng • World Bank Group. Identification for Development (ID4D). About Us. https://id4d.worldbank.org/about-us • World Bank Group. ID4D Practitioner’s Guide. https://id4d.worldbank.org/guide • World Bank Group and partners. Principles on Identification for Sustainable Development: Toward the Digital Age. https://idprinciples.org • World Bank Group. The Role of Digital Identification for Healthcare: The Emerging Use Cases. Washington, DC: World Bank, 2018. https://documents1.worldbank.org/curated/en/595741519657604541/The-Role-of- Digital-Identification-for-Healthcare-The-Emerging- Use-Cases.pdf • World Bank Group. ID4D Practitioner’s Guide: Privacy & Security. https://id4d.worldbank.org/guide/privacy-security • Frenk J, Chen L, Bhutta ZA, et al. Health professionals for a new century: transforming education to strengthen health systems in an interdependent world. The Lancet. 2010;376(9756):1923-1958. https://doi.org/10.1016/S0140-6736(10)61854-5

World Health Organization. Global strategy on human resources for health: Workforce 2030. Geneva: WHO, 2016. https://www.who.int/publications/i/item/9789241511131 • World Health Organization. Global Strategy on Digital Health 2020- 2025. Geneva: WHO, 2021. https://www.who.int/publications/i/item/9789240020924 • World Health Organization. Competency frameworks and standards for digital health. WHO. https://www.who.int/publications/b/82141 • Organisation for Economic Co- operation and Development. Skill-Mix and Policy Change in the Health Workforce. OECD Health Working Papers. https://www.oecd.org/en/publications/skill-mix-and-policy-change-in-the-health-workforce_743610272486.html • Organisation for Economic Co-operation and Development. Equipping Health Workers with the Right Skills. OECD, 2022. https://www.oecd.org/en/publications/equipping-health-workers-with-the-right-skills_9b83282e-en.html • Interoperability Maturity Lab. Public website. https://www.imlhealth.org. Public review and communication layer for the IML Founding Manuscript. • OpenHIE. Open Health Information Exchange. • OpenHIM. Open Health Information Mediator. • OpenMRS. Open- source medical record system. • Bahmni. Open-source EMR and hospital system. • OpenELIS Global. Open-source laboratory information system. • DHIS2. Open-source health information management platform. • Open Concept Lab. Open-source terminology management system. • Keycloak. Open-source identity and access management. • PostgreSQL Global Development Group. PostgreSQL open-source object-relational database.

OpenFn. Open-source integration and workflow automation platform. • Apache Software Foundation. Apache Superset open- source data exploration and visualization platform. Metabase. Open-source analytics platform. https://www.metabase.com/

# Annex J — Comparative Assessment of Existing HIS Maturity Frameworks

MEASURE Evaluation’s HIS Interoperability Maturity Toolkit, version 1.0 (2019), assesses 18 subdomains in three domains: leadership and governance, human resources and technology. Its assessment uses five maturity levels. The IML framework retains six domains and cross-cutting institutional, payer and AI-readiness dimensions. Relationships among constructs are many-to-many, not conversions of maturity scores.

| MEASURE domain | MEASURE subdomain | Corresponding IML domains | Comparative question |
| --- | --- | --- | --- |
| Leadership & governance | Governance structure for HIS | Governance and Standards; Institutional Engagement | Accountability chain and substantive institutional response |
| Leadership & governance | Interoperability guidance documents | Governance and Standards | Policy existence versus observed implementation |
| Leadership & governance | Compliance with data exchange standards | Governance and Standards; Technical Interoperability | Operational conformity and test evidence |
| Leadership & governance | Data ethics | Identity, Consent and Trust; Security and Resilience | Proportionate, lawful permitted use |
| Leadership & governance | HIS interoperability monitoring and evaluation | Adoption and Use; Feedback, Correction and Learning | Evidence of correction after evaluation |
| Leadership & governance | Business continuity | Security and Resilience | Clinical service continuity under disruption |
| Leadership & governance | Financial management | Governance and Standards | Traceable linkage between expenditure and outcomes |
| Leadership & governance | Financial resource mobilisation | Governance and Standards | Sustainability of actual provision |
| Human resources | Human resources policy | Governance and Standards; Adoption and Use | Professional roles and accountability |
| Human resources | Human resources capacity (skills and numbers) | Adoption and Use | Demonstrated competence in clinical interpretation |
| Human resources | Human resources capacity development | Governance and Standards; Adoption and Use; Learning | Continuing professional education and learning from incidents |
| Technology | National HIS enterprise architecture | Technical Interoperability; Governance and Standards | Verification using actual pathways |
| Technology | Technical standards | Technical Interoperability; Governance and Standards | Clinical meaning across transformations |
| Technology | Data management | Technical Interoperability; Identity, Consent and Trust | Provenance, correction and reuse |
| Technology | HIS subsystems | Technical Interoperability; Adoption and Use | Cross-organisational real use |
| Technology | Operations and maintenance (for computer technology) | Security and Resilience | Operational continuity and recovery |
| Technology | Communication network: LAN and WAN | Technical Interoperability; Security and Resilience | Transfer reliability and availability |
| Technology | Hardware | Technical Interoperability; Security and Resilience | Resilience across environments |

### Shared constructs and limits

Shared constructs include governance, standards, financing, ethical safeguards, monitoring, business continuity, workforce and technical infrastructure. MEASURE explicitly includes financial audit, monitoring that informs decisions, and interoperability services; it must not be characterised as a technology-only framework.

Potential IML complements include explicit preservation of clinical meaning, controlled correction and reuse, institutional documentary reliability (LRN-4) and substantive institutional answerability (LRN-5). Their incremental discriminative or predictive validity has not been established.

National or subnational maturity models cannot be validly scored from a single event. A crosswalk does not establish scoring equivalence. Missing documentation must not automatically be treated as failure. Traceable sources, sensitivity analysis, test-retest assessment and, for claims of independent validation, independent review are needed before stronger comparative conclusions.

MEASURE Evaluation (2019). Health Information Systems Interoperability Maturity Toolkit, version 1.0. https://www.measureevaluation.org/resources/publications/cl-19-034.html

MEASURE Evaluation (2019). HIS Stages of Continuous Improvement Toolkit (SOCI). https://www.measureevaluation.org/resources/publications/cl-19-022.html WHO and ITU (2012). National eHealth Strategy Toolkit. https://www.who.int/publications/i/item/national-ehealth-strategy- toolkit WHO. Global Digital Health Monitor. https://data.who.int/dashboards/gdhm/about MEASURE Evaluation (2018). HIS Interoperability Maturity Model Mapping Tool. https://www.measureevaluation.org/resources/publications/tl-18-17.html

# Annex K — Clinical Evidence Retrieval Reference Objects

| Object | Purpose |
| --- | --- |
| iml_ai.evidence_source | Registry of evidence sources and access capabilities; credentials must not be stored here. |
| iml_ai.evidence_query | De-identified bibliographic query metadata, linkable where appropriate to a clinical context. |
| iml_ai.evidence_source_run | One audited execution of one source for one query, including zero-result and failure states. |
| iml_ai.evidence_record | Canonical metadata for retrieved bibliographic or scientific records. |
| iml_ai.evidence_identifier | PMID, PMCID, DOI, NCT and other persistent source-specific identifiers. |
| iml_ai.evidence_query_result | Traceable relation between query, source run and retrieved record. |
| iml_ai.evidence_access_profile | Deployment-level source access capability, without storing passwords, cookies or secrets. |

Evidence retrieval and provenance must be separated from AI interpretation. Connectors must undergo explicit technical, privacy and clinical validation before operational use; the existence of a schema does not imply that a clinical AI service has been validated.

# Annex L — Comparative research landscape and reference sources

Targeted documentary review, December 2026, not an exhaustive systematic review. See the French companion literature dossier for the search terms, detailed comparison, results, limitations and the full citation register. The November Annexes I and J are retained: the projects below supplement them rather than claim they were absent.

| Research line | Closest established work | Proposed IML complement |
| --- | --- | --- |
| Health system maturity | GDHM, MEASURE HIS Toolkit, PAHO IS4H-MM [R01–R03] | Trace the capability to an event-level observation and correction; do not convert scores |
| Causal inference and RWD | Hernán/Robins, RCT-DUPLICATE [R04–R05]; FDA and RECORD [R17–R18] | Test reconstruction and data fitness before a causal analysis; maintain selection and uncertainty |
| Completeness, exchange and data quality | Dixon/Apathy, Weiskopf et al., OHDSI and PCORnet [R06–R08] | Prespecified episode frame, paired reconstruction, validated reference and action/follow-up, where observable |
| Trial information requirements | AACT and TrialGPT [R09] | Requirements catalogue from protocols, not trial recruitment or mere metadata completeness |
| Learning, knowledge translation and patient safety | Learning Health Systems, WHO EVIPNet, incident learning and OpenNotes [R10–R11,R13–R14] | Observable and correctable pathway from fact to knowledge, receipt, appraisal and possible institutional response |
| Open clinical and analytic infrastructure | OpenMRS, openEHR, OpenSAFELY [R12]; OHDSI [R07] | Vendor-neutral clinical workspace and complete-chain audit, governed data access, open analytical methods |
| AMR clinical tracer | CDC EIP multi-county study and Monroe ESBL-E study [R15–R16] | All eligible exams including negatives; clinical event context, decision and outcomes rather than selected isolates only |

The proposed increment is the combination of these tasks within the broad ecosystem foundation, simultaneously testing clinical, administrative, scientific and institutional information pathways. It is not a claim that the individual ideas or their integration have never been explored. A systematic search and empirical comparative studies remain necessary to substantiate novelty and utility.

**Review status:** consolidated working edition, awaiting author review; no institutional collaboration, new independent adjudication or validated performance estimate is claimed.

## Reference register

- [R01] WHO. Global Digital Health Monitor. https://data.who.int/dashboards/gdhm/about
- [R02] MEASURE Evaluation. HIS Interoperability Maturity Toolkit, v1.0, 2019. https://www.measureevaluation.org/tools/health-information-systems-interoperability-toolkit.html
- [R03] PAHO. IS4H-MM. https://www.paho.org/en/is4h-project/about-is4h-mm-assessment
- [R04] Hernán MA, Robins JM. Using Big Data to Emulate a Target Trial When a Randomized Trial Is Not Available. Am J Epidemiol 2016;183:758–764. https://doi.org/10.1093/aje/kwv254
- [R05] Wang SV et al. Emulation of Randomized Clinical Trials With Nonrandomized Database Analyses: Results of 32 Clinical Trials. JAMA 2023;329:1376–1385. https://doi.org/10.1001/jama.2023.4221
- [R06] Dixon BE, Apathy NC. Interoperability in the Wild. Stud Health Technol Inform 2024;310:43–47. https://doi.org/10.3233/SHTI230924 ; Weiskopf NG, Weng C. Methods and dimensions of electronic health record data quality assessment. JAMIA 2013;20:144–151. https://academic.oup.com/jamia/article/20/1/144/2909176
- [R07] Blacketer C et al. Increasing trust in real-world evidence through evaluation of observational data quality. JAMIA 2021;28:2251–2257. https://doi.org/10.1093/jamia/ocab132
- [R08] PCORnet. Data. https://pcornet.org/data/ ; Computable phenotype implementation for a national, multi-center pragmatic clinical trial: Lessons learned from ADAPTABLE. https://pmc.ncbi.nlm.nih.gov/articles/PMC7321832/
- [R09] CTTI AACT. https://aact.ctti-clinicaltrials.org/landing ; NLM TrialGPT. https://www.ncbi.nlm.nih.gov/research/trialgpt/faq/
- [R10] Learning Health Systems. Cambridge University Press. https://www.cambridge.org/core/elements/learning-health-systems/2FFC2BE5441728E3CD866643DB543242 ; Learning health system for implementation, scale-up, and sustainment. 2026. https://pubmed.ncbi.nlm.nih.gov/41514451/
- [R11] WHO. Global research agenda on knowledge translation and evidence-informed policy-making. 11 March 2026. https://www.who.int/publications/i/item/9789240118867 ; Evidence, policy, impact. 2022. https://www.who.int/publications/i/item/9789240039872
- [R12] OpenMRS https://openmrs.org/ ; openEHR https://openehr.org/what-is-openehr/ ; OpenSAFELY https://docs.opensafely.org/
- [R13] WHO. Patient safety incident reporting and learning systems. 2020. https://www.who.int/publications/i/item/9789240010338
- [R14] Bell SK et al. Frequency and Types of Patient-Reported Errors in Electronic Health Record Ambulatory Care Notes. JAMA Netw Open 2020;3:e205867. https://doi.org/10.1001/jamanetworkopen.2020.5867
- [R15] Brandenburg JM et al. Epidemiology of urinary Escherichia coli from a population-based surveillance in three U.S. counties, August 2023. Antimicrob Steward Healthc Epidemiol 2026. https://doi.org/10.1017/ash.2026.10809
- [R16] Tellerman J et al. Distinct individual and community-level drivers of ESBL-producing Enterobacterales urinary tract infections. Infect Control Hosp Epidemiol 2026. https://doi.org/10.1017/ice.2026.10516
- [R17] FDA. Real-World Data: Assessing Electronic Health Records and Medical Claims Data to Support Regulatory Decision-Making for Drug and Biological Products, 2024. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/real-world-data-assessing-electronic-health-records-and-medical-claims-data-support-regulatory
- [R18] Benchimol EI et al. The RECORD Statement. PLoS Med 2015;12:e1001885. https://doi.org/10.1371/journal.pmed.1001885
- [R19] U.S. Federal CARB Task Force. National Action Plan for Combating the Antimicrobial Resistance Burden, 2026–2031. ASPE, U.S. HHS, December 2026. https://aspe.hhs.gov/reports/carb-plan-2026 (indicators pp. 11–12; limitations p. 5; Goal 2 pp. 8 and 3 p. 8).

### Territorial source references (December exploratory comparison)

- NYeC. SHIN-NY. https://nyehealth.org/shin-ny/what-is-the-shin-ny/
- NYSDOH / NYeC. SHIN-NY SDI Data Use Approval SOP, approved April 2026. https://nyehealth.org/wp-content/uploads/2026/04/SDI-Data-Use-Approval-SOP-Approved-by-DOH-4.8.26-1.pdf
- NYSDOH. APD request information. https://nyshc.health.ny.gov/web/nyapd/request-data
- HCAI. California DxF QHIOs. https://dxf.chhs.ca.gov/qhios/
- HCAI. Health Care Payments Data Program. https://hcai.ca.gov/data/cost-transparency/healthcare-payments/
- HCAI. DxF Strategic Initiatives, 1 April 2026. https://dxf.chhs.ca.gov/wp-content/uploads/sites/6/2026/04/DxF-Strategic-Initiatives.pdf
- HCAI. DxF Technical Requirements for Exchange, September 2026. https://dxf.chhs.ca.gov/wp-content/uploads/sites/6/2026/09/DxF-Technical-Requirements-for-Exchange-PP.pdf
- Pham D et al. Utilization and Impact of Pharmacist-led Urinary Culture Follow-Up After Discharge from the Emergency Department. West J Emerg Med 2023;24:396–400. https://doi.org/10.5811/westjem.59116
- IML frozen source register and ClinicalTrials.gov raw registry snapshots, run 56b5e88d-a0a9-4182-9696-51c8a306133a (18 December 2026), read-only Neon inspection 19 December 2026. Public trial records are an information-requirement source, not patient-level evidence.