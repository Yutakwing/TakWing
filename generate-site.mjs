import {hkpaSlug,hkpaPublicationDate,hkpaEventDate,hkpaMeta,hkpaImage,hkpaRelatedSlugs} from './hkpa-2026-content.mjs';
import {expoSlug,expoPublicationDate,expoEventDate,expoMeta,expoRelatedSlugs} from './cuhk-expo-2026-content.mjs';
import {doctoralResearch} from './portfolio-2027.mjs';
import {hrcSlug,hrcMeta} from './hrc-2026-content.mjs';
import {phdSlug,phdMeta} from './phd-completion-content.mjs';
import {cohortSlug,cohortMeta} from './cohort-2023-content.mjs';
import {revampBody,revampMeta,navLabel,revampSearchIndex,applyActivityNavigation} from './portfolio-revamp.mjs';
import {copy as revampCopy,choose as revampChoose} from './portfolio-revamp-content.mjs';
import {learningCases,learningMarkup} from './mini-game-learning-content.mjs';
import {publishPublicGames} from './public-games.mjs';
import {icfMeta, icfSlug} from "./icf-symposium-content.mjs";
import {journeyMeta, journeySlug} from "./ai-journey-content.mjs";
import {retainedMeta, retainedSlug} from "./retained-learning-content.mjs";
import {visitorCopy, readingPostIds} from "./visitor-paths.mjs";
import {vrCellMeta, vrCellSlug} from "./vr-cell-content.mjs";
import {actorBlogMeta, actorBlogSlug} from "./beyond-iq-actor-content.mjs";
import {learningBlogMeta, learningBlogSlug} from "./learning-blog-content.mjs";
import {trackingPostMeta, trackingPostSlug} from "./low-budget-tracking-content.mjs";
import { trackingProjects, trackingUi } from "./tracking-projects.mjs";
import {studentPrivacyPage} from './student/privacy-notice.mjs';
import {debriefGuide} from './academic-profile-upgrade.mjs';
import {pick,conferences} from './profile-evidence.mjs';
import {movementAssessmentMeta} from './movement-assessment-content.mjs';
import {profileConnections, projectEvidence} from './profile-connections.mjs';
import {debriefMeta, debriefSlug} from "./simulation-debrief-content.mjs";
import {summitMeta, summitSlug} from "./world-ai-summit-content.mjs";
import {translateEditorial, normaliseEditorialLanguages, normaliseSimplifiedCopy} from "./editorial-localisation.mjs";
import {developmentCopy, evidenceRoute, renderLeadership, renderImplementation} from "./educational-development.mjs";
import {portfolioUi, skillsCatalogueCopy} from "./portfolio-ui.mjs";
import {renderTalks, talks, renderEducatorResources, portfolioMetadata} from './academic-profile.mjs';
import { renderTeachingPractice, teachingContext } from './teaching-practice.mjs';
import { renderSiteAnalytics, privacyBody, privacyDescription, analyticsConfig } from "./site-analytics.mjs";
import { collections, writingMetadata, articleContents, freshnessMarkup, validateWritingMetadata, escapeHtml } from "./writing-architecture.mjs";
import { mobilityLab } from "./mobility-lab-content.mjs";
import { renderMovementFeature } from "./movement-feature.mjs";
import { skillsLabGroups, skillsLabDescription } from "./skills-lab-content.mjs";
import { mediaShowcase } from "./media-showcase.mjs";
import fs from "fs";
import { renderContactForm, contactFormCopy } from "./contact-form-content.mjs";
import path from "path";
import { createHash } from "crypto";
import { fileURLToPath } from "url";
import { articleBodies } from "./article-content.mjs";
import { notes, notesUi } from "./notes-content.mjs";
import { experienceContent } from "./experience-content.mjs";
import { startHere, speakingTopics, postAudio } from "./scholarship-content.mjs";
import { reasoningRunnerContent } from "./reasoning-runner-content.mjs";
import { clinicalReadinessContent } from "./clinical-readiness-content.mjs";
import {
  aboutContent,
  englishPagePlaceholders,
  homepageContent,
  profile,
  publicationsContent,
  publicationSummaryTranslations,
  researchContent,
  teachingContent,
} from "./portfolio-content.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const assetVersion = "20261206-public-profile";
const mascotAssetVersion = "20260909-contact-form";
const aiLiteracyAssetVersion = "20260908-results";
const reasoningRunnerAssetVersion = "20260908-results";
const clinicalReadinessAssetVersion = "20260908-results";
const postsExport = JSON.parse(fs.readFileSync(path.join(root, "wordpress-posts.json"), "utf8"));
const site = JSON.parse(fs.readFileSync(path.join(root, "wordpress-site.json"), "utf8"));
const publications = JSON.parse(fs.readFileSync(path.join(root, "data", "publications.json"), "utf8"));
const draftPosts = [
 {ID:349,author:{name:"Tak Wing Yu"},date:hkpaPublicationDate,modified:hkpaPublicationDate,eventDate:hkpaEventDate,title:hkpaMeta.en.title,slug:hkpaSlug,excerpt:hkpaMeta.en.summary,content:"",categories:{"Life as an Educator":{name:"Life as an Educator"}}},
 {ID:348,author:{name:"Tak Wing Yu"},date:expoPublicationDate,modified:expoPublicationDate,eventDate:expoEventDate,reflectionDate:expoEventDate,title:expoMeta.en.title,slug:expoSlug,excerpt:expoMeta.en.summary,content:"",categories:{"AI, Learning & Assessment":{name:"AI, Learning & Assessment"},"Life as an Educator":{name:"Life as an Educator"}}},
 {ID:347,author:{name:"Tak Wing Yu"},date:"2026-12-13T12:00:00+08:00",modified:"2026-12-13T12:00:00+08:00",title:hrcMeta.en.title,slug:hrcSlug,excerpt:hrcMeta.en.summary,content:"",categories:{"Life as an Educator":{name:"Life as an Educator"}}},
 {ID:346,author:{name:"Tak Wing Yu"},date:"2026-12-12T12:00:00+08:00",modified:"2026-12-12T12:00:00+08:00",title:phdMeta.en.title,slug:phdSlug,excerpt:phdMeta.en.summary,content:"",categories:{"Life as an Educator":{name:"Life as an Educator"}}},
 {ID:345,author:{name:"Tak Wing Yu"},date:"2026-12-11T12:00:00+08:00",modified:"2026-12-11T12:00:00+08:00",title:cohortMeta.en.title,slug:cohortSlug,excerpt:cohortMeta.en.summary,content:"",categories:{"Life as an Educator":{name:"Life as an Educator"}}},
  { ID:344, author:{name:"Dr Tommy T. W. Yu"}, date:"2026-12-05T18:00:00+08:00", modified:"2026-12-05T18:00:00+08:00", title:icfMeta.en.title, slug:icfSlug, excerpt:icfMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:343, author:{name:"Tak Wing Yu"}, date:"2026-12-03T12:00:00+08:00", modified:"2026-12-03T12:00:00+08:00", title:journeyMeta.en.title, slug:journeySlug, excerpt:journeyMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:342, author:{name:"Tak Wing Yu"}, date:"2026-11-13T12:00:00+08:00", modified:"2026-11-13T12:00:00+08:00", title:retainedMeta.en.title, slug:retainedSlug, excerpt:retainedMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:341, author:{name:"Tak Wing Yu"}, date:"2026-11-07T14:24:00+08:00", modified:"2026-11-07T14:24:00+08:00", title:vrCellMeta.en.title, slug:vrCellSlug, excerpt:vrCellMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:340, author:{name:"Tak Wing Yu"}, date:"2026-11-06T17:30:00+08:00", modified:"2026-11-06T17:30:00+08:00", title:actorBlogMeta.en.title, slug:actorBlogSlug, excerpt:actorBlogMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:339, author:{name:"Tak Wing Yu"}, date:"2026-11-04T23:00:00+08:00", modified:"2026-11-04T23:00:00+08:00", title:learningBlogMeta.en.title, slug:learningBlogSlug, excerpt:learningBlogMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:338, author:{name:"Tak Wing Yu"}, date:"2026-10-29T15:00:00+08:00", modified:"2026-10-29T15:00:00+08:00", title:trackingPostMeta.en.title, slug:trackingPostSlug, excerpt:trackingPostMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:337, author:{name:"Tak Wing Yu"}, date:"2026-10-15T22:00:00+08:00", modified:"2026-10-15T22:00:00+08:00", title:debriefMeta.en.title, slug:debriefSlug, excerpt:debriefMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  { ID:336, author:{name:"Tak Wing Yu"}, date:"2026-10-13T18:00:00+08:00", modified:"2026-10-13T18:00:00+08:00", title:summitMeta.en.title, slug:summitSlug, excerpt:summitMeta.en.summary, content:"", categories:{"Health Professional Education Blogs":{name:"Health Professional Education Blogs"}} },
  {
    ID: 332,
    author: { name: "Tak Wing Yu" },
    date: "2026-09-11T10:40:00+08:00",
    modified: "2026-09-11T12:30:00+08:00",
    title: "Enough About Catching AI: A Practical Guide to Using It for Learning",
    slug: "enough-about-catching-ai-a-practical-guide-to-using-it-for-learning",
    excerpt: "A practical guide to using AI as a scaffold for learning while keeping the important thinking, verification and independent performance with the student.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 331,
    author: { name: "Tak Wing Yu" },
    date: "2026-09-10T10:32:00+08:00",
    modified: "2026-09-11T12:00:00+08:00",
    title: "Can You Hear the Song? The Curse of Knowledge in Teaching",
    slug: "can-you-hear-the-song-curse-of-knowledge-in-teaching",
    excerpt: "A reflection on the curse of knowledge, expert blind spots, and how explanation, simulation and responsive feedback can help learners hear more than disconnected taps.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
{"ID": 333, "author": {"name": "Tak Wing Yu"}, "date": "2026-05-22T12:00:00+08:00", "modified": "2026-09-17T15:00:00+08:00", "title": "Thinking with AI, Not Just About AI", "slug": "thinking-with-ai-not-just-about-ai", "excerpt": "A conference reflection on curriculum reform, critical AI literacy and designing education that keeps student judgement central.", "content": "", "categories": {"Health Professional Education Blogs": {"name": "Health Professional Education Blogs"}}},
{"ID": 334, "author": {"name": "Tak Wing Yu"}, "date": "2026-09-15T12:00:00+08:00", "modified": "2026-10-19T12:00:00+08:00", "title": "Why I Allowed AI but Added a Randomised Group Viva in Movement Science", "slug": "movement-science-assessment-redesign-for-generative-ai", "excerpt": "I kept AI in the preparation, then added a structured group viva. Here’s why any member might be asked to defend any part of the analysis.", "content": "", "categories": {"Health Professional Education Blogs": {"name": "Health Professional Education Blogs"}}},
  {
    ID: 330,
    author: { name: "Tak Wing Yu" },
    date: "2026-09-01T12:00:00+08:00",
    modified: "2026-09-01T12:00:00+08:00",
    title: "When Teaching Becomes Boring: Do Educators Need Novelty Too?",
    slug: "when-teaching-becomes-boring-do-educators-need-novelty-too",
    excerpt: "A reflection on repetition, professional curiosity and why experienced educators may sometimes need to become novices again.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 329,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-18T16:30:00+08:00",
    modified: "2026-08-18T16:30:00+08:00",
    title: "Should We Assess Students With AI — or Without It?",
    slug: "should-we-assess-students-with-ai-or-without-it",
    excerpt: "A two-lane approach reframes AI assessment around purpose: support learning with contemporary tools, then assure independent clinical capability where it matters.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 328,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-09T11:30:00+08:00",
    modified: "2026-08-09T11:30:00+08:00",
    title: "A Conference Should Change What Happens on Monday",
    slug: "a-conference-should-change-what-happens-on-monday",
    excerpt: "A reflection on turning conference conversations and notes into sharper questions, small commitments and observable changes in teaching and research.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 327,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-09T11:00:00+08:00",
    modified: "2026-08-09T11:00:00+08:00",
    title: "What a Guest Lecturer Adds That a Slide Cannot",
    slug: "what-a-guest-lecturer-adds-that-a-slide-cannot",
    excerpt: "Guest expertise becomes educational when it is connected to curriculum outcomes, active student participation and purposeful follow-up.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 326,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-09T10:30:00+08:00",
    modified: "2026-08-09T10:30:00+08:00",
    title: "What Group Work Makes Visible Before Assessment",
    slug: "what-group-work-makes-visible-before-assessment",
    excerpt: "Group activity can reveal developing reasoning, participation patterns and misconceptions before formal assessment makes them difficult to address.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 325,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T21:15:00+08:00",
    modified: "2026-08-08T21:15:00+08:00",
    title: "Beyond a Score: What Content-Mastery Quizzes Make Visible",
    slug: "beyond-a-score-what-content-mastery-quizzes-make-visible",
    excerpt: "Content-mastery quizzes can reveal useful patterns in learning and teaching, but a score is evidence to interpret rather than proof of clinical competence.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 324,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T20:45:00+08:00",
    modified: "2026-08-08T20:45:00+08:00",
    title: "A Simulation Room Is Only the Beginning",
    slug: "a-simulation-room-is-only-the-beginning",
    excerpt: "Realistic facilities create possibilities, but simulation becomes educational through purposeful outcomes, participation, facilitation and debriefing.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 323,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T20:15:00+08:00",
    modified: "2026-08-08T20:15:00+08:00",
    title: "A VR Demonstration Is Not Yet a Learning Experience",
    slug: "a-vr-demonstration-is-not-yet-a-learning-experience",
    excerpt: "A headset demonstration can attract attention, but purposeful learning requires a clear problem, active participation, reflection and aligned evidence.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 322,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T18:30:00+08:00",
    modified: "2026-08-08T18:30:00+08:00",
    title: "Why Universities Are Attracted to VR, and Why Novelty Is Not Enough",
    slug: "why-universities-are-attracted-to-vr-and-why-novelty-is-not-enough",
    excerpt: "Virtual reality attracts attention through immersion, visualisation and novelty, but meaningful adoption begins with a learning problem and a sustainable implementation plan.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 321,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T16:30:00+08:00",
    modified: "2026-08-08T16:30:00+08:00",
    title: "The Clinical Education Triangle: Students, Clinical Educators and Visiting Lecturers",
    slug: "clinical-education-triangle-students-clinical-educators-visiting-lecturers",
    excerpt: "A placement visit prompted me to reflect on how students, clinical educators and visiting lecturers can turn three partial perspectives into a useful feedback loop.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 320,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-08T15:30:00+08:00",
    modified: "2026-08-08T15:30:00+08:00",
    title: "Practising What We Teach: Staying Connected to Clinical Practice",
    slug: "practising-what-we-teach-staying-connected-to-clinical-practice",
    excerpt: "Experiencing a cervical traction setup from the other side of the treatment table reminded me why educators should remain curious, clinically connected and attentive to the learner and patient experience.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 319,
    author: { name: "Tak Wing Yu" },
    date: "2026-08-03T12:00:00+08:00",
    modified: "2026-08-03T12:00:00+08:00",
    title: "Beyond the Right Answer: Why We Should Ask Students to Explain",
    slug: "beyond-the-right-answer-why-we-should-ask-students-to-explain",
    excerpt: "Why a correct performance is not enough when the reasoning remains hidden—and how focused explanation can strengthen physiotherapy assessment.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 318,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-29T10:00:00+08:00",
    modified: "2026-07-29T10:00:00+08:00",
    title: "When AI Can Read but Cannot Act: Why a Limitation May Be a Safeguard",
    slug: "when-ai-can-read-but-cannot-act",
    excerpt: "A real calendar task prompted me to reconsider whether an AI assistant's refusal is a failure—or a useful boundary around permission, privacy and accountability.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 317,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-28T09:00:00+08:00",
    modified: "2026-07-28T09:00:00+08:00",
    title: "AI Integration Needs a Theory of Learning",
    slug: "ai-integration-needs-a-theory-of-learning",
    excerpt: "Six design principles for asking whether AI strengthens professional learning—or merely improves the artefact.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 316,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-28T08:00:00+08:00",
    modified: "2026-07-28T08:00:00+08:00",
    title: "Should I Use AI for This? From Personal Choice to Health CARE‑AI",
    slug: "should-i-use-ai-for-this-from-personal-choice-to-health-care-ai",
    excerpt: "A practical bridge from deciding whether to use AI for a task to making its use contextual, accountable, responsible and equitable in health professions education.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 315,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-19T14:00:00+08:00",
    modified: "2026-07-19T14:00:00+08:00",
    title: "The Next AI Problem Is AI Authenticity Fatigue",
    slug: "the-next-ai-problem-is-ai-authenticity-fatigue",
    excerpt: "What happens when genuine human writing is treated as AI-generated before anyone has read it closely?",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 314,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-19T13:00:00+08:00",
    modified: "2026-07-19T13:00:00+08:00",
    title: "From Classroom to Clinic: What Is Healthcare's Equivalent of TRAIN?",
    slug: "from-classroom-to-clinic-what-is-healthcares-equivalent-of-train",
    excerpt: "Competence matters, but readiness also depends on judgement, adaptation, entrustment and support.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 313,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-19T12:00:00+08:00",
    modified: "2026-07-19T12:00:00+08:00",
    title: "The Clinician Is Not the Only Learner: What Role Rotation Might Add to Simulation",
    slug: "the-clinician-is-not-the-only-learner-what-role-rotation-adds-to-simulation",
    excerpt: "A cautious reflection on how learner, peer patient, observer and peer debriefer roles may support different aspects of learning—and what further studies still need to confirm.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 312,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-16T01:00:00+00:00",
    modified: "2026-07-16T01:00:00+00:00",
    title: "Lecturers Need AI Literacy, Not a Computer Science Degree",
    slug: "lecturers-need-ai-literacy-not-a-computer-science-degree",
    excerpt: "Why lecturers need practical pedagogical, ethical and discipline-specific AI literacy to design curricula and assessment—without becoming programmers or IT experts.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 311,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-16T00:00:00+00:00",
    modified: "2026-07-16T00:00:00+00:00",
    title: "Do Not Start with AI: Start with the Curriculum",
    slug: "do-not-start-with-ai-start-with-the-curriculum",
    excerpt: "A curriculum-design reflection on why educators should define graduate competence, human judgement and assessment evidence before deciding where AI belongs.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 310,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-12T08:00:00+00:00",
    modified: "2026-07-12T08:00:00+00:00",
    title: "Waiting for Results: Reflections on Speaking to Hong Kong’s Future Physiotherapy Students",
    slug: "waiting-for-results-reflections-on-speaking-to-hong-kongs-future-physiotherapy-students",
    excerpt: "A reflection on speaking to students and families ahead of the HKDSE results, and what admissions season reveals about uncertainty, aspiration and physiotherapy education in Hong Kong.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 309,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-12T00:00:00+00:00",
    modified: "2026-07-12T00:00:00+00:00",
    title: "When Assessment Invites AI but Does Not Assess AI",
    slug: "when-assessment-invites-ai-but-does-not-assess-ai",
    excerpt: "A reflection on designing, questioning, and abandoning an AI-permitted assignment because AI use was not the intended learning outcome being assessed.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 308,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-11T03:00:00+00:00",
    modified: "2026-07-11T03:00:00+00:00",
    title: "Beyond IQ: What Quotients Do Students Need in the AI Era?",
    slug: "beyond-iq-what-quotients-do-students-need-in-the-ai-era",
    excerpt: "A reflection on why students need adaptability, emotional intelligence, cultural awareness, social judgement, meaning and decency alongside cognitive ability.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 307,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-11T02:00:00+00:00",
    modified: "2026-07-11T02:00:00+00:00",
    title: "Do Not Ask AI for the Answer First",
    slug: "do-not-ask-ai-for-the-answer-first",
    excerpt: "A practical argument for using AI to ask probing questions after learners commit to an initial clinical judgement.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 306,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-11T01:00:00+00:00",
    modified: "2026-07-11T01:00:00+00:00",
    title: "Using ChatGPT Is Not the Same as AI Literacy",
    slug: "using-chatgpt-is-not-the-same-as-ai-literacy",
    excerpt: "A physiotherapy education reflection on why student exposure to ChatGPT does not automatically become safe, critical and professional AI use.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 305,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-11T00:00:00+00:00",
    modified: "2026-07-11T00:00:00+00:00",
    title: "AI Can Draft Exam Questions, But It Cannot Validate Them",
    slug: "ai-can-draft-exam-questions-but-it-cannot-validate-them",
    excerpt: "A reflection on why AI-generated assessment items still need expert review, blueprinting and validity evidence.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 304,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-09T00:00:00+00:00",
    modified: "2026-07-09T00:00:00+00:00",
    title: "Two Years in Hong Kong: Reflecting on Teaching, Innovation, and Receiving a Teaching Excellence Award",
    slug: "two-years-in-hong-kong-reflecting-on-teaching-innovation-and-receiving-a-teaching-excellence-award",
    excerpt:
      "A reflection on being nominated for a faculty teaching excellence award in 2025, receiving it in 2026, and what teaching, innovation and collaboration have meant during the first two years in Hong Kong.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 303,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-07T02:00:00+00:00",
    modified: "2026-07-07T02:00:00+00:00",
    title: "When AI Makes Academia Faster, Who Gets the Time Back?",
    slug: "when-ai-makes-academia-faster-who-gets-the-time-back",
    excerpt: "A reflection on academic acceleration, AI productivity, and why the new bottleneck is judgement rather than production.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 302,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-07T01:00:00+00:00",
    modified: "2026-07-07T01:00:00+00:00",
    title: "Productive Struggle in the Age of AI",
    slug: "productive-struggle-in-the-age-of-ai",
    excerpt: "A reflection on whether students are learning inside too safe a bubble, and how AI can support or bypass productive struggle.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 301,
    author: { name: "Tak Wing Yu" },
    date: "2026-07-07T00:00:00+00:00",
    modified: "2026-07-07T00:00:00+00:00",
    title: "AI Policy Is Not Enough: Students Also Need Help Resisting the Pressure to Misuse AI",
    slug: "ai-policy-is-not-enough-students-need-help-resisting-pressure-to-misuse-ai",
    excerpt: "A reflection on why academic integrity responses to generative AI should address pressure, peer norms, misinformation and verification, not only detection.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
  {
    ID: 300,
    author: { name: "Tak Wing Yu" },
    date: "2026-06-26T00:00:00+00:00",
    modified: "2026-06-26T00:00:00+00:00",
    title: "AI Should Be a Thinking Partner, Not a Clinical Shortcut",
    slug: "ai-should-be-a-thinking-partner-not-a-clinical-shortcut",
    excerpt: "An argument for teaching physiotherapy students to reason first, consult AI second, and remain accountable for clinical judgement.",
    content: "",
    categories: { "Health Professional Education Blogs": { name: "Health Professional Education Blogs" } },
  },
];
const portfolioPostIds = new Set([349,348, 347, 346, 345, 344, 343, 342, 341, 340, 339, 338, 337, 336, 332, 331, 333, 334, 330, 329, 328, 327, 326, 325, 324, 323, 322, 321, 320, 319, 318, 317, 316, 315, 314, 313, 312, 311, 310, 309, 308, 307, 306, 305, 304, 303, 302, 301, 300, 256, 226, 254, 227, 217, 215, 200, 189, 181, 175, 146, 137]);
const posts = [...postsExport.posts, ...draftPosts]
  .filter((post) => portfolioPostIds.has(post.ID))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

validateWritingMetadata(posts);

const decodeEntities = (value = "") =>
  value
    .replace(/&#8211;/g, "-")
    .replace(/&#8220;/g, "\"")
    .replace(/&#8221;/g, "\"")
    .replace(/&#8217;/g, "'")
    .replace(/&#038;/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "...")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));

const stripHtml = (value = "") =>
  decodeEntities(value.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();

const slugify = (post) => {
  const base = decodeURIComponent(post.slug || String(post.ID))
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
  return base && base.length > 2 ? base : `post-${post.ID}`;
};

const postTitles = {
  en: {
    332: "Enough About Catching AI: A Practical Guide to Using It for Learning",
    331: "Can You Hear the Song? The Curse of Knowledge in Teaching",
    333: "Thinking with AI, Not Just About AI",

    330: "When Teaching Becomes Boring: Do Educators Need Novelty Too?",
    329: "Should We Assess Students With AI — or Without It?",
    328: "A Conference Should Change What Happens on Monday",
    327: "What a Guest Lecturer Adds That a Slide Cannot",
    326: "What Group Work Makes Visible Before Assessment",
    325: "Beyond a Score: What Content-Mastery Quizzes Make Visible",
    324: "A Simulation Room Is Only the Beginning",
    323: "A VR Demonstration Is Not Yet a Learning Experience",
    322: "Why Universities Are Attracted to VR, and Why Novelty Is Not Enough",
    321: "The Clinical Education Triangle: Students, Clinical Educators and Visiting Lecturers",
    320: "Practising What We Teach: Staying Connected to Clinical Practice",
    319: "Beyond the Right Answer: Why We Should Ask Students to Explain",
    318: "When AI Can Read but Cannot Act: Why a Limitation May Be a Safeguard",
    317: "AI Integration Needs a Theory of Learning",
    316: "Should I Use AI for This? From Personal Choice to Health CARE‑AI",
    315: "The Next AI Problem Is AI Authenticity Fatigue",
    314: "From Classroom to Clinic: What Is Healthcare's Equivalent of TRAIN?",
    313: "The Clinician Is Not the Only Learner: What Role Rotation Might Add to Simulation",
    312: "Lecturers Need AI Literacy, Not a Computer Science Degree",
    311: "Do Not Start with AI: Start with the Curriculum",
    310: "Waiting for Results: Reflections on Speaking to Hong Kong’s Future Physiotherapy Students",
    256: "Beyond the Chatbot: Using OpenClaw to Reclaim My Academic Life",
    226: "Reflections on a Teaching and Learning Conference",
    254: "A Tale of Two Graduations: From South Africa to Hong Kong",
    227: "The Weight of Decision: My Experience as a University Admissions Interviewer",
    217: "Supporting Students with Special Educational Needs: A Guide for Lecturers",
    215: "Responding to Student Mental Health Crises During Examinations",
    200: "Navigating Virtual Reality: Comparing HTC VIVE, Meta Quest 2, Quest 3 and Quest Pro",
    189: "Embracing Wireless VR: A Guide to Setting Up a Meta VR Headset",
    181: "Setting Up VR: Reflections on the Experience",
    175: "Exploring 3D Organon in Virtual Reality",
    146: "What Do You Need to Succeed?",
    137: "The Road to a PhD",
    309: "When Assessment Invites AI but Does Not Assess AI",
    308: "Beyond IQ: What Quotients Do Students Need in the AI Era?",
    307: "Do Not Ask AI for the Answer First",
    306: "Using ChatGPT Is Not the Same as AI Literacy",
    305: "AI Can Draft Exam Questions, But It Cannot Validate Them",
    304: "Two Years in Hong Kong: Reflecting on Teaching, Innovation, and Receiving a Teaching Excellence Award",
    303: "When AI Makes Academia Faster, Who Gets the Time Back?",
    302: "Productive Struggle in the Age of AI",
    301: "AI Policy Is Not Enough: Students Also Need Help Resisting the Pressure to Misuse AI",
    300: "AI Should Be a Thinking Partner, Not a Clinical Shortcut",
  },
  "zh-hant": {
    332: "別再只顧捉人工智能：運用人工智能促進學習的實用指南",
    331: "你聽到那首歌嗎？教學中的知識詛咒",
    333: "與人工智能一起思考，而不只是思考人工智能",

    330: "當教學變得沉悶：教育工作者也需要新鮮感嗎？",
    329: "我們應該在有人工智能還是沒有人工智能的情況下評估學生？",
    328: "一場會議應該改變星期一會發生的事",
    327: "客席講者帶來投影片無法提供的價值",
    326: "小組活動在評估前讓我們看見甚麼",
    325: "超越分數：內容掌握小測讓我們看見甚麼",
    324: "模擬教學室只是開始",
    323: "VR 示範尚未成為學習經驗",
    322: "大學為何被虛擬實境吸引，而新奇感為何並不足夠",
    321: "臨床教育三角：學生、臨床導師與到訪導師",
    320: "實踐我們所教：與臨床實務保持連繫",
    319: "超越正確答案：為何我們應請學生解釋思考過程",
    318: "當人工智能能讀取卻不能行動：限制為何可能是一種保障",
    317: "人工智能融入教育，需要學習理論作為基礎",
    316: "我應否在這項工作使用人工智能？從個人選擇走向 Health CARE‑AI",
    315: "下一個人工智能問題：人工智能真實性疲勞",
    314: "從課堂到臨床：醫療專業的 TRAIN 對應概念是甚麼？",
    313: "不只臨床角色在學習：角色輪換可能為模擬教育帶來甚麼？",
    312: "教師需要人工智能素養，而不是電腦科學學位",
    311: "不要從人工智能開始：先從課程開始",
    310: "等待放榜：對香港未來物理治療學生的一次分享與反思",
    256: "超越聊天機械人：我如何運用 OpenClaw 重拾學術生活 - 「隱形課程」的負擔",
    226: "教與學會議反思",
    254: "兩場畢業典禮：從南非到香港",
    227: "決策的重量：擔任大學招生面試官的經驗",
    217: "支援有特殊教育需要的學生：教師指南",
    215: "考試期間處理學生心理健康危機：教師指引",
    200: "探索虛擬世界：HTC VIVE、Meta Quest 2、Quest 3 與 Quest Pro 比較",
    189: "迎接無線 VR 的未來：Meta VR 頭戴裝置設定指南",
    181: "VR 設定：我的看法",
    175: "以 3D Organon 探索虛擬實境",
    146: "成功需要甚麼？",
    137: "博士研究之路",
    309: "當評估邀請學生使用人工智能，卻不評估人工智能",
    308: "超越 IQ：人工智能時代學生還需要哪些能力？",
    307: "不要一開始就向人工智能索取答案",
    306: "使用 ChatGPT 不等於具備人工智能素養",
    305: "人工智能可以草擬試題，但不能驗證試題",
    304: "來港兩年：反思教學、創新與獲頒院級教學卓越獎",
    303: "當人工智能讓學術工作更快，誰取回了時間？",
    302: "人工智能時代的有效掙扎",
    301: "人工智能政策並不足夠：學生也需要學會抵抗濫用人工智能的壓力",
    300: "人工智能應是思考伙伴，而不是臨床捷徑",
  },
  "zh-hans": {
    332: "别再只顾抓人工智能：运用人工智能促进学习的实用指南",
    331: "你听到那首歌吗？教学中的知识诅咒",
    333: "与人工智能一起思考，而不只是思考人工智能",

    330: "当教学变得沉闷：教育工作者也需要新鲜感吗？",
    329: "我们应该在有人工智能还是没有人工智能的情况下评估学生？",
    328: "一场会议应该改变星期一会发生的事",
    327: "客席讲者带来幻灯片无法提供的价值",
    326: "小组活动在评估前让我们看见什么",
    325: "超越分数：内容掌握小测让我们看见什么",
    324: "模拟教学室只是开始",
    323: "VR 示范尚未成为学习体验",
    322: "大学为何被虚拟现实吸引，而新奇感为何并不足够",
    321: "临床教育三角：学生、临床导师与到访导师",
    320: "实践我们所教：与临床实践保持联系",
    319: "超越正确答案：为何我们应请学生解释思考过程",
    318: "当人工智能能读取却不能行动：限制为何可能是一种保障",
    317: "人工智能融入教育，需要学习理论作为基础",
    316: "我是否应在这项工作使用人工智能？从个人选择走向 Health CARE‑AI",
    315: "下一个人工智能问题：人工智能真实性疲劳",
    314: "从课堂到临床：医疗专业的 TRAIN 对应概念是什么？",
    313: "不只临床角色在学习：角色轮换可能为模拟教育带来什么？",
    312: "教师需要人工智能素养，而不是计算机科学学位",
    311: "不要从人工智能开始：先从课程开始",
    310: "等待放榜：对香港未来物理治疗学生的一次分享与反思",
    256: "超越聊天机器人：我如何运用 OpenClaw 重拾学术生活 - “隐形课程”的负担",
    226: "教与学会议反思",
    254: "两场毕业典礼：从南非到香港",
    227: "决策的重量：担任大学招生面试官的经验",
    217: "支持有特殊教育需求的学生：教师指南",
    215: "考试期间应对学生心理健康危机：教师指南",
    200: "探索虚拟世界：HTC VIVE、Meta Quest 2、Quest 3 与 Quest Pro 比较",
    189: "迎接无线 VR 的未来：Meta VR 头戴设备设置指南",
    181: "VR 设置：我的看法",
    175: "以 3D Organon 探索虚拟现实",
    146: "成功需要什么？",
    137: "博士研究之路",
    309: "当评估邀请学生使用人工智能，却不评估人工智能",
    308: "超越 IQ：人工智能时代学生还需要哪些能力？",
    307: "不要一开始就向人工智能索取答案",
    306: "使用 ChatGPT 不等于具备人工智能素养",
    305: "人工智能可以草拟试题，但不能验证试题",
    304: "来港两年：反思教学、创新与获颁院级教学卓越奖",
    303: "当人工智能让学术工作更快，谁取回了时间？",
    302: "人工智能时代的有效挣扎",
    301: "人工智能政策并不足够：学生也需要学会抵抗滥用人工智能的压力",
    300: "人工智能应是思考伙伴，而不是临床捷径",
  },
};
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][347] = hrcMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][346] = phdMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][349] = hkpaMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][348] = expoMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][345] = cohortMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][344] = icfMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][343] = journeyMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][336] = summitMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][337] = debriefMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][338] = trackingPostMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][339] = learningBlogMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][340] = actorBlogMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][341] = vrCellMeta[locale].title;
for (const locale of ["en", "zh-hant", "zh-hans"]) postTitles[locale][342] = retainedMeta[locale].title;

const postSummaries = {
  en: {
    332: "A practical guide to using AI as a scaffold for learning while keeping the important thinking, verification and independent performance with the student.",
    331: "A reflection on the curse of knowledge, expert blind spots, and how explanation, simulation and responsive feedback can help learners hear more than disconnected taps.",
    333: "A conference reflection on curriculum reform, critical AI literacy and designing education that keeps student judgement central.",

    330: "A reflection on repetition, professional curiosity and why experienced educators may sometimes need to become novices again.",
    329: "A two-lane approach reframes AI assessment around purpose: support learning with contemporary tools, then assure independent clinical capability where it matters.",
    328: "A reflection on turning conference conversations and notes into sharper questions, small commitments and observable changes in teaching and research.",
    327: "Guest expertise becomes educational when it is connected to curriculum outcomes, active student participation and purposeful follow-up.",
    326: "Group activity can reveal developing reasoning, participation patterns and misconceptions before formal assessment makes them difficult to address.",
    325: "Content-mastery quizzes can reveal useful patterns in learning and teaching, but a score is evidence to interpret rather than proof of clinical competence.",
    324: "Realistic facilities create possibilities, but simulation becomes educational through purposeful outcomes, participation, facilitation and debriefing.",
    323: "A headset demonstration can attract attention, but purposeful learning requires a clear problem, active participation, reflection and aligned evidence.",
    322: "Virtual reality attracts attention through immersion, visualisation and novelty, but meaningful adoption begins with a learning problem and a sustainable implementation plan.",
    321: "A placement visit prompted me to reflect on how students, clinical educators and visiting lecturers can turn three partial perspectives into a useful feedback loop.",
    320: "Experiencing a cervical traction setup from the other side of the treatment table reminded me why educators should remain curious, clinically connected and attentive to the learner and patient experience.",
    319: "Why a correct performance is not enough when the reasoning remains hidden—and how focused explanation can strengthen physiotherapy assessment.",
    318: "A real calendar task prompted me to reconsider whether an AI assistant's refusal is a failure—or a useful boundary around permission, privacy and accountability.",
    317: "Six design principles for asking whether AI strengthens professional learning—or merely improves the artefact.",
    316: "A practical bridge from deciding whether to use AI for a task to making its use contextual, accountable, responsible and equitable in health professions education.",
    315: "What happens when genuine human writing is treated as AI-generated before anyone has read it closely?",
    314: "Competence matters, but readiness also depends on judgement, adaptation, entrustment and support.",
    313: "A cautious reflection on how learner, peer patient, observer and peer debriefer roles may support different aspects of learning—and what further studies still need to confirm.",
    312: "Why lecturers need practical pedagogical, ethical and discipline-specific AI literacy to design curricula and assessment—without becoming programmers or IT experts.",
    311: "A curriculum-design reflection on why educators should define graduate competence, human judgement and assessment evidence before deciding where AI belongs.",
    310: "A reflection on speaking with students and families ahead of the HKDSE results, and on what admissions season reveals about anxiety, aspiration and the meaning of physiotherapy education in Hong Kong.",
    256: "A controlled exploration of whether agentic AI can reduce administrative workload while preserving privacy, professional judgement and academic accountability.",
    226: "A reflection on moving the higher-education conversation about AI from novelty towards evidence, implementation and educational purpose.",
    254: "Reflections on graduation ceremonies in South Africa and Hong Kong, and the shared pride, sacrifice and hope that they represent.",
    227: "An examination of fairness, bias and responsibility in university admissions interviews.",
    217: "Practical principles for removing barriers and creating an inclusive learning environment for students with special educational needs.",
    215: "A practical guide to responding compassionately and safely to an acute student mental health crisis during an examination.",
    200: "An education-focused comparison of PC-based HTC VIVE systems, Meta Quest 2, Quest 3 and Quest Pro.",
    189: "A practical introduction to setting up a standalone Meta Quest headset safely and purposefully for teaching.",
    181: "Reflections on the time, equipment and technical support required to set up an HTC VIVE Cosmos system.",
    175: "Initial reflections on 3D Organon and the educational questions that should guide evaluation of virtual anatomy tools.",
    146: "A playful word exercise prompts a wider reflection on knowledge, hard work, attitude and the many influences on success.",
    137: "A short reflection on doctoral supervision and the process of turning enthusiasm into feasible, rigorous research.",
    309: "A reflection on designing, questioning, and abandoning an AI-permitted assignment because AI use was not the intended learning outcome being assessed.",
    308: "A reflection on why students need adaptability, emotional intelligence, cultural awareness, social judgement, meaning and decency alongside cognitive ability.",
    307: "A practical argument for using AI to ask probing questions after learners commit to an initial clinical judgement.",
    306: "A physiotherapy education reflection on why student exposure to ChatGPT does not automatically become safe, critical and professional AI use.",
    305: "A reflection on why AI-generated assessment items still need expert review, blueprinting and validity evidence.",
    304: "A reflection on being nominated for a faculty teaching excellence award in 2025, receiving it in 2026, and what teaching, innovation and collaboration have meant during the first two years in Hong Kong.",
    303: "A reflection on academic acceleration, AI productivity, and why the new bottleneck is judgement rather than production.",
    302: "A reflection on whether students are learning inside too safe a bubble, and how AI can support or bypass productive struggle.",
    301: "A reflection on why academic integrity responses to generative AI should address pressure, peer norms, misinformation and verification, not only detection.",
    300: "An argument for teaching physiotherapy students to reason first, consult AI second, and remain accountable for clinical judgement.",
  },
  "zh-hant": {
    332: "一份運用人工智能支援學習的實用指南，同時把重要思考、核實及獨立表現保留給學生。",
    331: "反思知識詛咒與專家盲點，以及解釋、模擬和回應式回饋如何幫助學習者聽見不只是零散的敲擊聲。",
    333: "A conference reflection on curriculum reform, critical AI literacy and designing education that keeps student judgement central.",

    330: "反思重複教學、專業好奇心，以及為何具經驗的教育工作者有時也需要再次成為新手。",
    329: "雙軌評估以目的重新理解人工智能：在學習階段運用當代工具，同時在關鍵時刻確認學生具備獨立臨床能力。",
    328: "反思如何把會議對話及筆記轉化成更準確的問題、細小承諾，以及教學與研究中可觀察的改變。",
    327: "當客席專業知識連結課程成果、學生主動參與及有目的的跟進，它才真正成為教育。",
    326: "小組活動能在正式評估前，呈現正在發展的推理、參與模式及錯誤概念。",
    325: "內容掌握小測能呈現教與學的有用模式，但分數只是需要詮釋的證據，而不是臨床能力的證明。",
    324: "逼真設施能創造可能，但模擬教學需要清晰成果、主動參與、適切引導及解說，才會成為學習。",
    323: "頭戴裝置示範能吸引注意，但有目的的學習仍需要清晰問題、主動參與、反思及配合成果的證據。",
    322: "虛擬實境以沉浸感、視覺化及新奇感吸引注意，但有意義的採用必須由學習問題及可持續的實施計劃開始。",
    321: "一次臨床實習探訪，令我反思學生、臨床導師與到訪導師如何把三個不完整的視角，連結成有用的回饋循環。",
    320: "從治療床的另一端親身體驗頸椎牽引裝置，提醒我教育工作者應保持好奇、緊貼臨床，並關注學習者與病人的體驗。",
    319: "當推理過程仍然隱藏時，正確表現為何仍不足夠，以及聚焦解釋如何加強物理治療評估。",
    318: "一次真實的日曆任務令我重新思考：人工智能拒絕行動究竟是失敗，還是守護權限、私隱與問責的有用界線？",
    317: "六項設計原則，協助我們判斷人工智能是在強化專業學習，還是只改善最終作品。",
    316: "把是否使用人工智能的個人判斷，連結至健康專業教育中的情境、問責、責任與公平。",
    315: "當真正由人撰寫的文字在被仔細閱讀之前，已被視為人工智能生成，會發生甚麼？",
    314: "能力固然重要，但臨床準備度也取決於判斷、適應、託付與支援。",
    313: "審慎反思臨床學習者、同儕病人、觀察者及同儕反思引導者等角色可能支援的不同學習面向，以及仍待研究確認的問題。",
    312: "教師需要實用的教學、倫理與學科人工智能素養來設計課程和評估，但毋須成為程式設計員或資訊科技專家。",
    311: "反思為何課程設計應先界定畢業生能力、人類判斷與評估證據，然後才決定人工智能應扮演的角色。",
    310: "在香港中學文憑試放榜前與學生及家長交流後，反思升學季節中的焦慮、盼望，以及物理治療教育的真正意義。",
    256: "探討自主式人工智能如何減輕大學教師的行政負擔，讓時間重新聚焦於教學、指導與研究。",
    226: "從教與學會議出發，反思人工智能發展對高等教育實踐的影響。",
    254: "回顧南非與香港的兩段畢業經歷，以及它們如何塑造學術與專業身份。",
    227: "反思大學招生面試中的責任、判斷，以及每項決定對申請人的意義。",
    217: "提供具包容性的教學原則，以支援有特殊教育需要的學生。",
    215: "為教師提供考試期間識別及應對學生心理健康危機的實務指引。",
    200: "比較三款 VR 平台的功能，並思考它們在教育環境中的應用。",
    189: "介紹無線 VR 的設定流程，以及其對教學與學習的潛在價值。",
    181: "以實際設備經驗反思 VR 技術的優勢、限制與教育應用。",
    175: "記錄使用 3D Organon 探索解剖學與沉浸式學習的初步經驗。",
    146: "從個人與專業成長角度，思考支持成功所需的習慣與心態。",
    137: "反思博士研究歷程中的挑戰、督導關係與持續學習。",
    309: "反思一份允許學生使用人工智能的評估設計，為何因人工智能並非原定學習成果而沒有實行。",
    308: "反思學生除了認知能力外，為何還需要適應力、情緒智慧、文化意識、社交判斷、意義感和正直。",
    307: "主張在學生先作出初步臨床判斷後，才使用人工智能提出追問。",
    306: "反思物理治療學生接觸 ChatGPT，並不等於能安全、批判和專業地使用人工智能。",
    305: "反思人工智能生成評估題目仍然需要專家審核、藍圖和效度證據。",
    304: "回顧來港兩年的教學旅程，從 2025 年獲提名但未符合資格，到 2026 年再次獲提名並獲頒院級教學卓越獎。",
    303: "反思人工智能提高學術工作效率後，時間是否真的回到研究者手中，以及為何新的瓶頸是判斷而不是產出。",
    302: "反思學生是否在過於安全的學習泡泡中成長，以及人工智能如何支援或繞過有效掙扎。",
    301: "反思大學回應生成式人工智能與學術誠信時，為何不能只依賴偵測與處分，而要處理壓力、同儕規範、錯誤資訊與核實能力。",
    300: "主張物理治療學生應先自行推理，再諮詢人工智能，並繼續為臨床判斷負責。",
  },
  "zh-hans": {
    332: "一份运用人工智能支持学习的实用指南，同时把重要思考、核实及独立表现保留给学生。",
    331: "反思知识诅咒与专家盲点，以及解释、模拟和回应式反馈如何帮助学习者听见不只是零散的敲击声。",
    333: "A conference reflection on curriculum reform, critical AI literacy and designing education that keeps student judgement central.",

    330: "反思重复教学、专业好奇心，以及为何具经验的教育工作者有时也需要再次成为新手。",
    329: "双轨评估以目的重新理解人工智能：在学习阶段运用当代工具，同时在关键时刻确认学生具备独立临床能力。",
    328: "反思如何把会议对话及笔记转化成更准确的问题、小型承诺，以及教学与研究中可观察的改变。",
    327: "当客席专业知识连接课程成果、学生主动参与及有目的的跟进，它才真正成为教育。",
    326: "小组活动能在正式评估前，呈现正在发展的推理、参与模式及错误概念。",
    325: "内容掌握小测能呈现教与学的有用模式，但分数只是需要解释的证据，而不是临床能力的证明。",
    324: "逼真设施能创造可能，但模拟教学需要清晰成果、主动参与、适切引导及复盘，才会成为学习。",
    323: "头戴设备示范能吸引注意，但有目的的学习仍需要清晰问题、主动参与、反思及与成果一致的证据。",
    322: "虚拟现实以沉浸感、可视化及新奇感吸引注意，但有意义的采用必须从学习问题及可持续的实施计划开始。",
    321: "一次临床实习探访，令我反思学生、临床导师与到访导师如何把三个不完整的视角，连接成有用的反馈循环。",
    320: "从治疗床的另一端亲身体验颈椎牵引装置，提醒我教育工作者应保持好奇、紧贴临床，并关注学习者与患者的体验。",
    319: "当推理过程仍然隐藏时，正确表现为何仍不足够，以及聚焦解释如何加强物理治疗评估。",
    318: "一次真实的日历任务令我重新思考：人工智能拒绝行动究竟是失败，还是守护权限、隐私与问责的有用界线？",
    317: "六项设计原则，帮助我们判断人工智能是在强化专业学习，还是只改善最终作品。",
    316: "把是否使用人工智能的个人判断，连接至健康专业教育中的情境、问责、责任与公平。",
    315: "当真正由人撰写的文字在被仔细阅读之前，已被视为人工智能生成，会发生什么？",
    314: "能力固然重要，但临床准备度也取决于判断、适应、委托与支持。",
    313: "审慎反思临床学习者、同伴患者、观察者及同伴复盘引导者等角色可能支持的不同学习面向，以及仍待研究确认的问题。",
    312: "教师需要实用的教学、伦理与学科人工智能素养来设计课程和评估，但无须成为程序员或信息技术专家。",
    311: "反思为何课程设计应先界定毕业生能力、人类判断与评估证据，然后才决定人工智能应扮演的角色。",
    310: "在香港中学文凭试放榜前与学生及家长交流后，反思升学季节中的焦虑、盼望，以及物理治疗教育的真正意义。",
    256: "探讨自主式人工智能如何减轻大学教师的行政负担，让时间重新聚焦于教学、指导与研究。",
    226: "从教与学会议出发，反思人工智能发展对高等教育实践的影响。",
    254: "回顾南非与香港的两段毕业经历，以及它们如何塑造学术与专业身份。",
    227: "反思大学招生面试中的责任、判断，以及每项决定对申请人的意义。",
    217: "提供包容性的教学原则，以支持有特殊教育需求的学生。",
    215: "为教师提供在考试期间识别并应对学生心理健康危机的实用指南。",
    200: "比较三款 VR 平台的功能，并思考它们在教育环境中的应用。",
    189: "介绍无线 VR 的设置流程，以及其对教学与学习的潜在价值。",
    181: "以实际设备经验反思 VR 技术的优势、限制与教育应用。",
    175: "记录使用 3D Organon 探索解剖学与沉浸式学习的初步经验。",
    146: "从个人与专业成长角度，思考支持成功所需的习惯与心态。",
    137: "反思博士研究历程中的挑战、指导关系与持续学习。",
    309: "反思一份允许学生使用人工智能的评估设计，为何因人工智能并非原定学习成果而没有实行。",
    308: "反思学生除了认知能力外，为何还需要适应力、情绪智慧、文化意识、社交判断、意义感和正直。",
    307: "主张在学生先作出初步临床判断后，才使用人工智能提出追问。",
    306: "反思物理治疗学生接触 ChatGPT，并不等于能安全、批判和专业地使用人工智能。",
    305: "反思人工智能生成评估题目仍然需要专家审核、蓝图和效度证据。",
    304: "回顾来港两年的教学旅程，从 2025 年获提名但未符合资格，到 2026 年再次获提名并获颁院级教学卓越奖。",
    303: "反思人工智能提高学术工作效率后，时间是否真的回到研究者手中，以及为何新的瓶颈是判断而不是产出。",
    302: "反思学生是否在过于安全的学习泡泡中成长，以及人工智能如何支持或绕过有效挣扎。",
    301: "反思大学回应生成式人工智能与学术诚信时，为何不能只依赖检测与处分，而要处理压力、同伴规范、错误信息与核实能力。",
    300: "主张物理治疗学生应先自行推理，再咨询人工智能，并继续为临床判断负责。",
  },
};
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][347] = hrcMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][346] = phdMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][349] = hkpaMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][348] = expoMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][345] = cohortMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][344] = icfMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][343] = journeyMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][336] = summitMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][337] = debriefMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][338] = trackingPostMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][339] = learningBlogMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][340] = actorBlogMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][341] = vrCellMeta[locale].summary;
for (const locale of ["en", "zh-hant", "zh-hans"]) postSummaries[locale][342] = retainedMeta[locale].summary;

Object.assign(postSummaries["zh-hant"], {333:"反思課程改革、批判性人工智能素養，以及如何讓學生判斷保持在教育設計的核心。"});
Object.assign(postSummaries["zh-hans"], {333:"反思课程改革、批判性人工智能素养，以及如何让学生判断保持在教育设计的核心。"});
const postImages = {
 349: "hkpa-physiotherapy-education-2026-collage.jpg",
 347:"hrc-2026-tak-wing-yu-report-back.webp",
 346:"phd-completion-hong-kong-2026.jpeg",
 345: "cohort-2023-sfu-graduation-2026.webp",
  344: "icf-symposium-2026-guest-collage.jpg",
  343: "my-journey-with-ai-v2.webp",
  342: "what-learners-keep.svg",
  341: "vr-human-physiology-cell.webp",
  340: "active-listening-empathy-workshop.jpg",
  339: "handwritten-notes-learning.jpeg",
  338: "low-budget-ai-tracking-prototype.webp",
  334: "movement-science-presentation-qa.webp",
  337: "cardio-ii-simulation-15-october-2026.jpg",
  336: "world-physio-ai-summit-taiwan.webp",
  332: "enough-about-catching-ai-learning.webp",
  331: "can-you-hear-the-song-curse-of-knowledge.webp",
  333: "thinking-with-ai-conference.webp",

  330: "when-teaching-becomes-boring.webp",
  329: "ai-assessment-two-lane.webp",
  328: "conference-to-monday-practice.webp",
  327: "guest-lecturer-curriculum.webp",
  326: "group-work-visible-thinking.webp",
  325: "content-mastery-quizzes-visible.webp",
  324: "simulation-room-beginning.webp",
  323: "vr-demonstration-learning-experience.webp",
  322: "vr-novelty-curriculum-integration.webp",
  321: "clinical-education-triangle-reconstruction.webp",
  320: "practising-what-we-teach-traction.webp",
  319: "beyond-right-answer-explanation.webp",
  318: "ai-calendar-boundaries.webp",
  317: "ai-integration-learning-theory.webp",
  316: "should-i-use-ai-health-care-ai.webp",
  315: "ai-authenticity-fatigue.webp",
  314: "classroom-to-clinic-train-readiness.webp",
  313: "role-rotation-simulation-v2.webp",
  312: "lecturer-ai-literacy.webp",
  311: "ai-curriculum-design.webp",
  310: "hkdse-results-reflection.webp",
  309: "assessment-ai-constructive-alignment.svg",
  308: "student-quotients-ai-era.webp",
  307: "ai-questioning-clinical-reasoning.webp",
  306: "physio-chatgpt-literacy.webp",
  305: "ai-assessment-review.webp",
  304: "teaching-excellence-award.webp",
  303: "ai-academic-acceleration.webp",
  302: "productive-struggle-ai.webp",
  301: "ai-policy-integrity.webp",
  300: "ai-thinking-partner.webp",
  256: "academic-ai-agent.webp",
  226: "teaching-learning-conference.webp",
  254: "two-graduations.webp",
  227: "admissions-interview.webp",
  217: "inclusive-student-support.webp",
  215: "student-mental-health-support.webp",
  200: "vr-platform-comparison.webp",
  189: "wireless-vr-setup.webp",
  181: "vr-setup-reflection.webp",
  175: "virtual-anatomy.webp",
  146: "student-success.webp",
  137: "phd-journey.webp",
};

const usedPostImages = new Map();
const usedPostImageHashes = new Map();
for (const post of posts) {
  // This essay deliberately has no feature photograph; social cards use the authentic author portrait.
  if (post.ID === 348) continue;
  const image = postImages[post.ID];
  if (!image) {
    throw new Error(`Post ${post.ID} does not have a feature image.`);
  }
  if (usedPostImages.has(image)) {
    throw new Error(`Posts ${usedPostImages.get(image)} and ${post.ID} reuse feature image "${image}".`);
  }
  const imagePath = path.join(root, "assets", "post-images", image);
  const imageHash = createHash("sha256").update(fs.readFileSync(imagePath)).digest("hex");
  if (usedPostImageHashes.has(imageHash)) {
    throw new Error(`Posts ${usedPostImageHashes.get(imageHash)} and ${post.ID} use identical feature-image files.`);
  }
  usedPostImages.set(image, post.ID);
  usedPostImageHashes.set(imageHash, post.ID);
}

const postImageAlts = {
  en: {
    332: "A university educator supports three students using laptops and tablets to learn with AI in a collaborative classroom overlooking Hong Kong.",
    331: "A university educator taps a rhythm on a table while a student listens thoughtfully in a teaching room overlooking Hong Kong.",
    333: "An audience watches two presenters discuss teaching and learning in the age of generative AI on a conference stage.",

    330: "Tak Wing Yu presents on curriculum alignment and virtual reality in health professions education.",
    329: "A student raises a hand during a classroom presentation on shoulder mobility in health professions education.",
    328: "Tak Wing Yu stands at the welcome display for the World Physiotherapy Congress 2025 in Tokyo.",
    327: "A cropped lecture slide introduces a Movement Science guest session on sport analysis and baseball throwing.",
    326: "Students' hands, tablets and learning materials arranged around a table during a group activity, with faces excluded from the frame.",
    325: "Tak Wing Yu presents work on end-of-lecture content-mastery quizzes in physiotherapy education.",
    324: "An empty clinical simulation teaching room with hospital beds, patient simulators and space for group debriefing.",
    323: "Tak Wing Yu demonstrates a virtual reality activity beside a mirrored display and several headsets in a teaching room.",
    322: "Tak Wing Yu presents the seven-step VRILO design pathway and a session on moving virtual reality from novelty to curriculum integration at IPCRF 2026.",
    321: "An illustrative reconstruction of physiotherapy students speaking with a clinical educator and visiting lecturer in a generic placement setting.",
    320: "Tak Wing Yu experiences a cervical traction setup while the equipment is adjusted in a physiotherapy teaching room.",
    319: "A physiotherapy student measures elbow extension while an educator uses follow-up questions to make the learner's anatomical and clinical reasoning visible.",
    318: "An educator compares two AI-assisted calendar pathways: one completes verified updates while the other pauses at a permission boundary.",
    317: "A health professions educator and students build knowledge through dialogue, reflection, authentic context and connected professional perspectives.",
    316: "A health professions educator and students make an accountable AI-supported decision while considering context, shared responsibility and equity.",
    315: "A writer preserving a distinctive personal draft while many uniform polished pages flow through an academic workspace.",
    314: "Physiotherapy learners moving from classroom and simulation towards supervised clinical participation and increasing autonomy.",
    313: "Physiotherapy students rotating between clinician, peer patient, observer and peer debriefer roles in a psychologically safe simulation laboratory.",
    312: "A diverse group of health professions lecturers developing practical AI literacy together in a faculty workshop.",
    311: "Educators collaboratively designing a human-centred health professions curriculum with AI as one supporting component.",
    310: "A photo collage showing Tak Wing Yu at a Hong Kong student information session, including speaking on stage and programme materials for prospective applicants.",
    309: "An editorial illustration of constructive alignment, AI use and assessment design in higher education.",
    308: "An editorial illustration of student development quotients surrounding learning in the AI era.",
    307: "An editorial illustration of AI asking clinical reasoning questions before providing answers.",
    306: "An editorial illustration of physiotherapy students learning critical AI literacy with ChatGPT.",
    305: "An editorial illustration of an educator reviewing AI-generated assessment questions for validity.",
    304: "A stylised cartoon Chinese male academic educator holding a teaching excellence award in a university teaching and innovation setting.",
    256: "An academic at a desk using a carefully structured AI-assisted workflow.",
    226: "Educators discussing artificial intelligence and teaching practice at a conference.",
    254: "Graduates connected across university settings in South Africa and Hong Kong.",
    227: "A university admissions interviewer in a thoughtful conversation with an applicant.",
    217: "An inclusive health-sciences classroom offering varied ways to participate and learn.",
    215: "A lecturer discreetly supporting a distressed student during an examination.",
    200: "Virtual reality headsets presented alongside a spatial anatomy learning environment.",
    189: "A wireless VR headset prepared within a safe health-sciences teaching space.",
    181: "An educator testing a virtual reality system in a simulation classroom.",
    175: "A learner exploring virtual anatomy with a headset and anatomical teaching models.",
    146: "Physiotherapy students collaborating around a patient case and learning resources.",
    137: "A researcher following a long path of books and manuscript pages towards a study.",
    303: "A researcher directing fast AI-assisted academic workflows while protecting reflective judgement.",
    302: "A student stepping beyond a protective learning bubble while using AI as support rather than a shortcut.",
    301: "A lecturer reviewing an AI-assisted university policy draft while students discuss academic integrity and responsible use.",
    300: "A physiotherapy educator and student using AI as a secondary thinking aid during clinical reasoning.",
  },
  "zh-hant": {
    332: "大學教師在俯瞰香港的協作課堂中，支援三名學生運用手提電腦及平板電腦與人工智能學習。",
    331: "大學教師在桌面敲出節奏，學生在俯瞰香港景色的教學室內細心聆聽。",
    333: "An audience watches two presenters discuss teaching and learning in the age of generative AI on a conference stage.",

    330: "庾德榮分享健康專業教育中的課程配合及虛擬實境。",
    329: "健康專業教育課堂上，一名學生在肩關節活動度簡報期間舉手提問。",
    328: "庾德榮站在東京 2025 世界物理治療大會的歡迎展板前。",
    327: "經裁切的課堂投影片，介紹一節以運動分析及棒球投擲為題的運動科學客席課堂。",
    326: "小組活動期間，學生的雙手、平板電腦及學習材料放在桌上，畫面沒有包含任何臉孔。",
    325: "庾德榮分享物理治療教育中課堂結束內容掌握小測的工作。",
    324: "空置臨床模擬教學室，設有病床、病人模擬器及小組解說空間。",
    323: "庾德榮在教學室內，於同步顯示屏及多部頭戴裝置旁示範虛擬實境活動。",
    322: "庾德榮於 IPCRF 2026 介紹七步 VRILO 設計路徑，以及如何把虛擬實境由新奇體驗推進至課程整合。",
    321: "重構插圖：物理治療學生在通用臨床實習環境中，與臨床導師及到訪導師交流。",
    320: "庾德榮在物理治療教學室內體驗頸椎牽引裝置，設備正在接受調校。",
    319: "物理治療學生量度肘關節伸展角度，教師以追問使學生的解剖及臨床推理過程變得可見。",
    318: "教育工作者比較兩種人工智能輔助日曆工作流程：一種完成經核實的更新，另一種在權限界線前暫停。",
    317: "健康專業教師與學生透過對話、反思、真實情境及相互連結的專業視角共同建構知識。",
    316: "健康專業教師與學生在考慮情境、共同責任及公平的同時，作出可問責的人工智能輔助決定。",
    315: "一位寫作者在大量格式一致的精修文章之中，保留具個人特色的初稿。",
    314: "物理治療學生由課堂和模擬學習，逐步走向受督導的臨床參與及更高自主性。",
    313: "物理治療學生在具心理安全感的模擬實驗室中，輪流擔任臨床學習者、同儕病人、觀察者及同儕反思引導者。",
    312: "一群多元健康專業教師在工作坊中共同發展實用人工智能素養。",
    311: "教育工作者共同設計以人為本的健康專業課程，人工智能只是其中一個支援部分。",
    310: "Tak Wing Yu 於香港學生資訊講座中的照片拼貼，包括台上分享及課程資訊畫面。",
    309: "關於建構性配合、人工智能使用與高等教育評估設計的編輯插圖。",
    308: "人工智能時代學生發展能力框架的編輯插圖。",
    307: "人工智能在提供答案前先提出臨床推理問題的編輯插圖。",
    306: "物理治療學生學習批判性人工智能素養的編輯插圖。",
    305: "教師審核人工智能生成評估題目效度的編輯插圖。",
    304: "一位卡通風格的華人男性大學教師在教學與創新場景中手持教學卓越獎。",
    256: "大學教師在書桌前運用經審慎規劃的人工智能輔助工作流程。",
    226: "教育工作者在會議上討論人工智能與教學實踐。",
    254: "南非與香港兩個大學場景中的畢業生彼此連繫。",
    227: "大學招生面試官與申請人進行審慎而平等的對話。",
    217: "提供多元參與及學習方式的共融健康科學課堂。",
    215: "教師在考試期間私下支援情緒受困的學生。",
    200: "虛擬實境頭戴裝置與空間解剖學學習環境。",
    189: "在安全的健康科學教學空間內完成設定的無線 VR 頭戴裝置。",
    181: "教育工作者在模擬課室測試虛擬實境系統。",
    175: "學習者使用頭戴裝置及解剖教學模型探索虛擬解剖學。",
    146: "物理治療學生圍繞病人個案及學習資源協作。",
    137: "研究者沿着由書籍與論文稿件組成的漫長道路前行。",
    303: "研究者引導快速的人工智能輔助學術工作流程，同時保留反思與判斷空間。",
    302: "學生走出受保護的學習泡泡，把人工智能作為支援而不是捷徑。",
    301: "教師審閱人工智能輔助撰寫的大學政策草稿，學生在旁討論學術誠信與負責任使用。",
    300: "物理治療教師與學生在臨床推理中把人工智能作為輔助思考工具。",
  },
  "zh-hans": {
    332: "大学教师在俯瞰香港的协作课堂中，支持三名学生运用笔记本电脑及平板电脑与人工智能学习。",
    331: "大学教师在桌面敲出节奏，学生在俯瞰香港景色的教学室内细心聆听。",
    333: "An audience watches two presenters discuss teaching and learning in the age of generative AI on a conference stage.",

    330: "庾德荣分享健康专业教育中的课程配合及虚拟现实。",
    329: "健康专业教育课堂上，一名学生在肩关节活动度演示期间举手提问。",
    328: "庾德荣站在东京 2025 世界物理治疗大会的欢迎展板前。",
    327: "经裁切的课堂幻灯片，介绍一节以运动分析及棒球投掷为题的运动科学客席课堂。",
    326: "小组活动期间，学生的双手、平板电脑及学习材料放在桌上，画面没有包含任何面孔。",
    325: "庾德荣分享物理治疗教育中课后内容掌握小测的工作。",
    324: "空置临床模拟教学室，设有病床、患者模拟器及小组复盘空间。",
    323: "庾德荣在教学室内，于同步显示屏及多部头戴设备旁示范虚拟现实活动。",
    322: "庾德荣于 IPCRF 2026 介绍七步 VRILO 设计路径，以及如何把虚拟现实从新奇体验推进至课程整合。",
    321: "重构插图：物理治疗学生在通用临床实习环境中，与临床导师及到访导师交流。",
    320: "庾德荣在物理治疗教学室内体验颈椎牵引装置，设备正在接受调校。",
    319: "物理治疗学生测量肘关节伸展角度，教师以追问使学生的解剖及临床推理过程变得可见。",
    318: "教育工作者比较两种人工智能辅助日历工作流程：一种完成经核实的更新，另一种在权限界线前暂停。",
    317: "健康专业教师与学生通过对话、反思、真实情境及相互连接的专业视角共同建构知识。",
    316: "健康专业教师与学生在考虑情境、共同责任及公平的同时，作出可问责的人工智能辅助决定。",
    315: "一位写作者在大量格式一致的精修文章之中，保留具个人特色的初稿。",
    314: "物理治疗学生由课堂和模拟学习，逐步走向受指导的临床参与及更高自主性。",
    313: "物理治疗学生在具心理安全感的模拟实验室中，轮流担任临床学习者、同伴患者、观察者及同伴复盘引导者。",
    312: "一群多元健康专业教师在工作坊中共同发展实用人工智能素养。",
    311: "教育工作者共同设计以人为本的健康专业课程，人工智能只是其中一个支持部分。",
    310: "Tak Wing Yu 于香港学生资讯讲座中的照片拼贴，包括台上分享及课程资讯画面。",
    309: "关于建构性配合、人工智能使用与高等教育评估设计的编辑插图。",
    308: "人工智能时代学生发展能力框架的编辑插图。",
    307: "人工智能在提供答案前先提出临床推理问题的编辑插图。",
    306: "物理治疗学生学习批判性人工智能素养的编辑插图。",
    305: "教师审核人工智能生成评估题目效度的编辑插图。",
    304: "一位卡通风格的华人男性大学教师在教学与创新场景中手持教学卓越奖。",
    256: "大学教师在书桌前运用经过审慎规划的人工智能辅助工作流程。",
    226: "教育工作者在会议上讨论人工智能与教学实践。",
    254: "南非与香港两个大学场景中的毕业生彼此连接。",
    227: "大学招生面试官与申请人进行审慎而平等的对话。",
    217: "提供多元参与及学习方式的包容性健康科学课堂。",
    215: "教师在考试期间私下支持情绪受困的学生。",
    200: "虚拟现实头戴设备与空间解剖学学习环境。",
    189: "在安全的健康科学教学空间内完成设置的无线 VR 头戴设备。",
    181: "教育工作者在模拟教室测试虚拟现实系统。",
    175: "学习者使用头戴设备及解剖教学模型探索虚拟解剖学。",
    146: "物理治疗学生围绕患者个案及学习资源协作。",
    137: "研究者沿着由书籍与论文稿件组成的漫长道路前行。",
    303: "研究者引导快速的人工智能辅助学术工作流程，同时保留反思与判断空间。",
    302: "学生走出受保护的学习泡泡，把人工智能作为支持而不是捷径。",
    301: "教师审阅人工智能辅助撰写的大学政策草稿，学生在旁讨论学术诚信与负责任使用。",
    300: "物理治疗教师与学生在临床推理中把人工智能作为辅助思考工具。",
  },
};
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][347] = hrcMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][346] = phdMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][349] = hkpaImage[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][345] = cohortMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][344] = icfMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][343] = journeyMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][336] = summitMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][337] = debriefMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][338] = trackingPostMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][339] = learningBlogMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][340] = actorBlogMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][341] = vrCellMeta[locale].alt;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageAlts[locale][342] = retainedMeta[locale].alt;

const postImageCaptions = {
  en: {
    332: "AI can support explanation, questioning and feedback, but the important thinking should remain with the learner.",
    331: "The teacher can hear the whole song; the learner receives only the taps. The gap is a useful metaphor for the curse of knowledge in teaching.",
    330: "Presenting on curriculum alignment and VR in health professions education. Familiar expertise still needs curiosity to remain alive in teaching.",
    328: "At the World Physiotherapy Congress 2025 in Tokyo. The lasting value of a conference is what changes after returning home.",
    327: "The opening slide from a guest session on sport analysis and baseball throwing. The photograph is cropped to exclude identifiable participants.",
    326: "A real classroom activity, cropped to focus on learning materials and protect student privacy.",
    325: "Presenting work on end-of-lecture content-mastery quizzes in physiotherapy education.",
    324: "An empty simulation room before learners enter: the facility creates possibilities, while the learning still needs to be designed.",
    323: "Demonstrating a VR activity in a teaching room. The headset provides access; the learning experience requires design around it.",
    322: "Presenting the seven-step VRILO design pathway at the EdUHK International Postgraduate Conference and Research Forum 2026.",
    321: "Illustrative reconstruction based on a clinical education visit. All people and identifying details are synthetic or altered to protect privacy.",
    320: "Experiencing a cervical traction setup from the other side of the treatment table.",
  },
  "zh-hant": {
    332: "人工智能可以支援解釋、提問及回饋，但重要思考仍應由學習者完成。",
    331: "教師聽到完整歌曲，學習者接收到的卻只有敲擊聲；這道差距正好比喻教學中的知識詛咒。",
    330: "分享健康專業教育中的課程配合及虛擬實境。熟悉的專業知識仍需要好奇心，才能在教學中保持活力。",
    328: "攝於東京 2025 世界物理治療大會。會議的持久價值，在於回到日常工作後所帶來的改變。",
    327: "運動分析及棒球投擲客席課堂的開場投影片。照片已裁切，以免出現可識別參與者。",
    326: "真實課堂活動照片，經裁切後聚焦學習材料並保障學生私隱。",
    325: "分享物理治療教育中課堂結束內容掌握小測的工作。",
    324: "學生進場前的空置模擬教學室：設施帶來可能，學習仍需要被設計。",
    323: "在教學室示範 VR 活動：頭戴裝置提供進入環境的途徑，學習經驗仍需要周全設計。",
    322: "於香港教育大學 2026 國際研究生會議暨研究論壇介紹七步 VRILO 設計路徑。",
    321: "根據一次臨床教育探訪重構的示意影像。所有人物及可識別資料均為合成或經過修改，以保障私隱。",
    320: "從治療床的另一端，親身體驗頸椎牽引裝置。",
  },
  "zh-hans": {
    332: "人工智能可以支持解释、提问及反馈，但重要思考仍应由学习者完成。",
    331: "教师听到完整歌曲，学习者接收到的却只有敲击声；这道差距正好比喻教学中的知识诅咒。",
    330: "分享健康专业教育中的课程配合及虚拟现实。熟悉的专业知识仍需要好奇心，才能在教学中保持活力。",
    328: "摄于东京 2025 世界物理治疗大会。会议的持久价值，在于回到日常工作后所带来的改变。",
    327: "运动分析及棒球投掷客席课堂的开场幻灯片。照片已裁切，以免出现可识别参与者。",
    326: "真实课堂活动照片，经裁切后聚焦学习材料并保护学生隐私。",
    325: "分享物理治疗教育中课后内容掌握小测的工作。",
    324: "学生进场前的空置模拟教学室：设施带来可能，学习仍需要被设计。",
    323: "在教学室示范 VR 活动：头戴设备提供进入环境的途径，学习体验仍需要周全设计。",
    322: "于香港教育大学 2026 国际研究生会议暨研究论坛介绍七步 VRILO 设计路径。",
    321: "根据一次临床教育探访重构的示意影像。所有人物及可识别资料均为合成或经过修改，以保护隐私。",
    320: "从治疗床的另一端，亲身体验颈椎牵引装置。",
  },
};
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][347] = hrcMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][346] = phdMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][349] = hkpaImage[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][345] = cohortMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][344] = icfMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][343] = journeyMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][336] = summitMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][337] = debriefMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][338] = trackingPostMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][339] = learningBlogMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][340] = actorBlogMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) postImageCaptions[locale][341] = vrCellMeta[locale].caption;
for (const locale of ["en", "zh-hant", "zh-hans"]) {
  const meta = movementAssessmentMeta[locale];
  postTitles[locale][334] = meta.title;
  postSummaries[locale][334] = meta.summary;
  postImageAlts[locale][334] = meta.alt;
  postImageCaptions[locale][334] = meta.caption;
}

const locales = {
  en: {
    lang: "en",
    displayName: "Tak Wing Yu",
    label: "English",
    shortLabel: "EN",
    languageLabel: "Language",
    navigationLabel: "Main navigation",
    footerLinksLabel: "Footer links",
    markSubtitle: "AI · VR · Clinical Reasoning",
    path: "",
    dateLocale: "en-GB",
    siteName: `${profile.name} | ${profile.headline}`,
    description:
      "Tak Wing Yu researches and designs clinical reasoning and practice-readiness education through artificial intelligence, virtual reality, simulation, and physiotherapy teaching.",
    ogDescription:
      "A public academic laboratory for clinical reasoning, artificial intelligence, virtual reality, simulation, and technology-enhanced physiotherapy education.",
    siteTagline: "Physiotherapy Education, Teaching and Learning, and Innovation.",
    nav: {
      home: "Home",
      about: "About",
      research: "Research",
      publications: "Publications",
      teaching: "Teaching",
      writing: "Writing",
      contact: "Contact",
      notes: "Notes",
    },
    search: "Search",
    searchPlaceholder: "Search Tak Wing Yu's portfolio",
    theme: "Toggle theme",
    menuOpen: "Open navigation",
    menuClose: "Close navigation",
    heroEyebrow: "Physiotherapy education · teaching and learning · innovation",
    profileLabel: "Author profile",
    continueReading: "Continue reading",
    copyright: "Academic portfolio and public notebook.",
    backArchive: "Back to writing",
    categories: { physio: "Physio", ai: "AI", reflection: "Reflection", post: "Writing" },
    contactAction: "Email Tak Wing Yu",
    writingArchiveLabel: "Browse all writing",
    translatedPlaceholderLabel: "Chinese translation pending review",
  },
  "zh-hant": {
    lang: "zh-Hant",
    displayName: "庾德榮",
    label: "繁體中文",
    shortLabel: "繁",
    languageLabel: "語言",
    navigationLabel: "主要導覽",
    footerLinksLabel: "頁尾連結",
    markSubtitle: "人工智能 · 虛擬實境 · 臨床推理",
    path: "zh-hant",
    dateLocale: "zh-HK",
    siteName: "庾德榮的學術專頁",
    description: "庾德榮的公開學術實驗室，探索人工智能、虛擬實境與模擬教學如何支援臨床推理、實踐準備及物理治療教育。",
    ogDescription: "聚焦臨床推理、人工智能、虛擬實境、模擬教學及科技增強物理治療教育的研究、教學與反思寫作。",
    siteTagline: "物理治療教育、教與學及創新",
    nav: {
      home: "主頁",
      about: "關於",
      research: "研究",
      publications: "出版",
      teaching: "教學",
      writing: "寫作",
      contact: "聯絡",
      notes: "筆記",
    },
    search: "搜尋",
    searchPlaceholder: "搜尋庾德榮的學術作品",
    theme: "切換顯示主題",
    menuOpen: "開啟導覽選單",
    menuClose: "關閉導覽選單",
    heroEyebrow: "物理治療教育 · 教育科技 · 反思實踐",
    profileLabel: "作者簡介",
    continueReading: "繼續閱讀",
    copyright: "物理治療學術作品集。",
    backArchive: "返回寫作",
    categories: { physio: "物理治療", ai: "人工智能", reflection: "反思", post: "寫作" },
    contactAction: "電郵聯絡庾德榮",
    writingArchiveLabel: "瀏覽所有文章",
    translatedPlaceholderLabel: "中文頁面待審閱",
  },
  "zh-hans": {
    lang: "zh-Hans",
    displayName: "庾德荣",
    label: "简体中文",
    shortLabel: "简",
    languageLabel: "语言",
    navigationLabel: "主要导航",
    footerLinksLabel: "页尾链接",
    markSubtitle: "人工智能 · 虚拟现实 · 临床推理",
    path: "zh-hans",
    dateLocale: "zh-CN",
    siteName: "庾德荣的学术专页",
    description: "庾德荣的公开学术实验室，探索人工智能、虚拟现实与模拟教学如何支持临床推理、实践准备及物理治疗教育。",
    ogDescription: "聚焦临床推理、人工智能、虚拟现实、模拟教学及技术增强物理治疗教育的研究、教学与反思写作。",
    siteTagline: "物理治疗教育、教与学及创新",
    nav: {
      home: "主页",
      about: "关于",
      research: "研究",
      publications: "出版",
      teaching: "教学",
      writing: "写作",
      contact: "联系",
      notes: "笔记",
    },
    search: "搜索",
    searchPlaceholder: "搜索庾德荣的学术作品",
    theme: "切换显示主题",
    menuOpen: "打开导航菜单",
    menuClose: "关闭导航菜单",
    heroEyebrow: "物理治疗教育 · 教育科技 · 反思实践",
    profileLabel: "作者简介",
    continueReading: "继续阅读",
    copyright: "物理治疗学术作品集。",
    backArchive: "返回写作",
    categories: { physio: "物理治疗", ai: "人工智能", reflection: "反思", post: "写作" },
    contactAction: "发送邮件给庾德荣",
    writingArchiveLabel: "浏览所有文章",
    translatedPlaceholderLabel: "中文页面待审阅",
  },
};

const categories = (post) => Object.keys(post.categories || {});

const localizePersonalName = (value, localeKey) => {
  if (localeKey === "en") return String(value);
  // Preserve source names in structured data, bibliographic text and copied citations.
  return String(value).replaceAll("Yu Tak Wing Physiotherapist","__PRACTICE_NAME__").split(/(<script type="application\/ld\+json">[\s\S]*?<\/script>|data-citation="[^"]*"|<p class="publication-citation">[\s\S]*?<\/p>)/g)
    .map(part => /^(?:<script|data-citation=|<p class="publication-citation">)/.test(part) ? part : part
      .replaceAll("YU Tak Wing", locales[localeKey].displayName)
      .replaceAll("Yu Tak Wing", locales[localeKey].displayName)
      .replaceAll("Tak Wing Yu", locales[localeKey].displayName)
      .replaceAll("Tak Wing", locales[localeKey].displayName)).join("").replaceAll("__PRACTICE_NAME__","Yu Tak Wing Physiotherapist");
};
const categoryCount = posts.reduce((acc, post) => {
  for (const category of categories(post)) acc[category] = (acc[category] || 0) + 1;
  return acc;
}, {});

const aiPostIds = new Set([348, 343, 342, 339, 338, 337, 336, 332, 333, 334, 329, 318, 317, 316, 315, 312, 311, 309, 307, 306, 305, 303, 301, 300, 256, 226]);
const physioPostIds = new Set([344, 341, 340, 331, 327, 326, 325, 324, 323, 322, 321, 320, 319, 314, 313, 217, 215, 200, 189, 181, 175, 146]);
const practiceNotePostIds = new Set([327, 326, 325, 324, 323, 322, 321, 320]);

const postGroupKey = (post) => {
  if (aiPostIds.has(post.ID)) return "ai";
  if (physioPostIds.has(post.ID)) return "physio";
  return "reflection";
};

const titleFor = (post, localeKey) =>
  postTitles[localeKey]?.[post.ID] || decodeEntities(post.title);

const summaryFor = (post, localeKey, length = 190) => {
  if (postSummaries[localeKey]?.[post.ID]) return postSummaries[localeKey][post.ID];
  const text = stripHtml(post?.excerpt || post?.content || "");
  return `${text.slice(0, length)}${text.length > length ? "..." : ""}`;
};

const categoryFor = (post, locale) => locale.categories[postGroupKey(post)] || locale.categories.post;

const groupedPosts = {
  physio: posts.filter((post) => postGroupKey(post) === "physio"),
  ai: posts.filter((post) => postGroupKey(post) === "ai"),
  reflection: posts.filter((post) => postGroupKey(post) === "reflection"),
};

const homepageWritingGroups = [
  {
    key: "physio",
    title: { en: "Physio", "zh-hant": "物理治療", "zh-hans": "物理治疗" },
    description: {
      en: "Clinical teaching, student support, and physiotherapy education.",
      "zh-hant": "聚焦臨床教學、學生支援，以及物理治療教育。",
      "zh-hans": "聚焦临床教学、学生支持，以及物理治疗教育。",
    },
  },
  {
    key: "ai",
    title: { en: "AI", "zh-hant": "人工智能", "zh-hans": "人工智能" },
    description: {
      en: "Artificial intelligence, academic practice, and responsible educational use.",
      "zh-hant": "聚焦人工智能、學術實踐，以及具教育目的的負責任應用。",
      "zh-hans": "聚焦人工智能、学术实践，以及具教育目的的负责任应用。",
    },
  },
  {
    key: "reflection",
    title: { en: "Reflection", "zh-hant": "反思", "zh-hans": "反思" },
    description: {
      en: "Professional reflection, academic milestones, and wider teaching practice.",
      "zh-hant": "聚焦專業反思、學術里程碑，以及更廣泛的教學實踐。",
      "zh-hans": "聚焦专业反思、学术里程碑，以及更广泛的教学实践。",
    },
  },
];

const writingPageContent = {
  en: {
    title: "Writing",
    intro: "A grouped archive of blog posts and reflective essays on physiotherapy education, artificial intelligence, and academic practice.",
    categoryLabel: "Category",
    allLabel: "View all writing",
    latestEyebrow: "Latest writing",
    latestTitle: "New ideas and reflections",
    latestIntro: "The newest work, followed by recent essays from across the public notebook.",
    recentLabel: "Recent writing",
    readArticle: "Read article",
    practiceLabel: "Practice Note",
    practiceEyebrow: "From practice",
    practiceTitle: "Practice Notes",
    practiceIntro: "Short, photograph-led reflections on clinical education, teaching encounters, and what I am learning from practice.",
    archiveEyebrow: "Complete collection",
    archiveTitle: "Browse by subject",
    archiveIntro: "Every article appears once below, organised by its main subject.",
    articlesLabel: "articles",
    minuteRead: "min read",
    groupDescriptions: {
      physio: "Posts on physiotherapy education, clinical reasoning, virtual reality, student support, and health professions teaching.",
      ai: "Posts on artificial intelligence, academic workflows, assessment, policy, and responsible educational use.",
      reflection: "Posts on professional reflection, academic milestones, teaching practice, and wider university life.",
    },
  },
  "zh-hant": {
    title: "寫作",
    intro: "按主題整理的文章與反思，涵蓋物理治療教育、人工智能，以及學術實踐。",
    categoryLabel: "分類",
    allLabel: "瀏覽所有文章",
    latestEyebrow: "最新文章",
    latestTitle: "最新想法與反思",
    latestIntro: "先閱讀最新文章，再探索公開筆記本中近期的文章。",
    recentLabel: "近期文章",
    readArticle: "閱讀文章",
    practiceLabel: "實踐筆記",
    practiceEyebrow: "來自實踐",
    practiceTitle: "實踐筆記",
    practiceIntro: "以照片帶出臨床教育、教學經歷，以及我從實踐中所學的簡短反思。",
    archiveEyebrow: "完整文章庫",
    archiveTitle: "按主題瀏覽",
    archiveIntro: "以下每篇文章只會出現一次，並按主要主題整理。",
    articlesLabel: "篇文章",
    minuteRead: "分鐘閱讀",
    groupDescriptions: {
      physio: "涵蓋物理治療教育、臨床推理、虛擬實境、學生支援及健康專業教學。",
      ai: "涵蓋人工智能、學術工作流程、評估、政策及具教育目的的負責任應用。",
      reflection: "涵蓋專業反思、學術里程碑、教學實踐及更廣泛的大學生活。",
    },
  },
  "zh-hans": {
    title: "写作",
    intro: "按主题整理的文章与反思，涵盖物理治疗教育、人工智能，以及学术实践。",
    categoryLabel: "分类",
    allLabel: "浏览所有文章",
    latestEyebrow: "最新文章",
    latestTitle: "最新想法与反思",
    latestIntro: "先阅读最新文章，再探索公开笔记本中近期的文章。",
    recentLabel: "近期文章",
    readArticle: "阅读文章",
    practiceLabel: "实践笔记",
    practiceEyebrow: "来自实践",
    practiceTitle: "实践笔记",
    practiceIntro: "以照片带出临床教育、教学经历，以及我从实践中所学的简短反思。",
    archiveEyebrow: "完整文章库",
    archiveTitle: "按主题浏览",
    archiveIntro: "以下每篇文章只会出现一次，并按主要主题整理。",
    articlesLabel: "篇文章",
    minuteRead: "分钟阅读",
    groupDescriptions: {
      physio: "涵盖物理治疗教育、临床推理、虚拟现实、学生支持及健康专业教学。",
      ai: "涵盖人工智能、学术工作流程、评估、政策及具教育目的的负责任应用。",
      reflection: "涵盖专业反思、学术里程碑、教学实践及更广泛的大学生活。",
    },
  },
};

const academicPageContent = {
  en: {
    profile: {
      headline: profile.headline,
      secondaryHeadline: profile.secondaryHeadline,
      appointment: profile.appointment,
      school: profile.school,
      institution: profile.institution,
      portraitAlt: "Portrait of Tak Wing Yu.",
    },
    home: {
      heroSummary: homepageContent.heroSummary,
      biography: homepageContent.biography,
      highlights: homepageContent.highlights,
      profileEyebrow: "Profile",
      profileTitle: "Brief academic profile",
      recognitionEyebrow: "Recognition",
      recognitionTitle: "Award and recognition",
      recognitionIntro: "A focused acknowledgement of recent recognition in teaching and educational innovation.",
      awardLabel: "Award",
      award: homepageContent.awardCard,
      writingEyebrow: "Writing",
      writingTitle: "Latest writing",
      writingIntro: "Reflective writing, public scholarship, and blog posts on teaching, learning, AI, VR, and academic work.",
      writingCategoriesLabel: "Writing categories",
      notesEyebrow: "Notes",
      notesTitle: "Browse the academic notes library",
      notesIntro: "This section links to the public notes library rather than the blog archive, so working ideas and notebook entries stay clearly separate from published writing.",
      notesAction: "Open notes library",
    },
    about: {
      description: englishPagePlaceholders.about.description,
      biography: aboutContent.biography,
      imageAlt: "Professional profile card of Tak Wing Yu with academic title and research interests.",
      labels: {
        title: "About", profile: "Profile", appointment: "Current appointment", background: "Background",
        educationRegistration: "Education and registration", education: "Education", registration: "Professional registration",
        research: "Research", interests: "Research interests", service: "Service", leadership: "Selected academic leadership and service",
        award: "Award",
      },
      currentAppointment: aboutContent.currentAppointment,
      secondaryAppointment: ["Research Fellow", "Community and Health Sciences", "University of the Western Cape"],
      researchInterests: aboutContent.researchInterests,
      leadershipService: aboutContent.leadershipService,
    },
    research: {
      description: englishPagePlaceholders.research.description,
      intro: researchContent.intro,
      themes: homepageContent.researchThemes,
      projects: homepageContent.currentProjects,
      labels: {
        title: "Research", profilesEyebrow: "Profiles", profilesTitle: "Research profiles",
        profilesIntro: "External research records linked from this site.", noProfiles: "No external research profiles are currently listed.",
        projectsEyebrow: "Projects", projectsTitle: "Current projects", projectsIntro: "Developing and current work is clearly labelled below.",
        publicationsEyebrow: "Publications", publicationsTitle: "Publications and scholarly outputs",
        preprintsEyebrow: "Preprints", preprintsTitle: "Preprints and open manuscripts",
        preprintsIntro: "Early-stage or openly posted outputs linked from the public research record.",
      },
      publicationsNotice: publicationsContent.notice,
    },
    teaching: {
      description: englishPagePlaceholders.teaching.description,
      intro: teachingContent.intro,
      spotlights: [
        ["Subject areas", "Practice-oriented physiotherapy education", "Teaching across physiology, anatomy, movement science, advanced health technology, acupuncture practice, and clinical reasoning."],
        ["Educational approach", "Active, constructive, and clinically grounded learning", "Using active learning, case work, simulation, structured feedback, and technology-enhanced activities that support safe professional practice."],
        ["Innovation", "Purposeful use of immersive and digital tools", "Integrating AI-supported learning, digital anatomy resources, and immersive virtual reality only where they serve a clear educational purpose."],
      ],
      areas: homepageContent.teachingAreas,
      approaches: homepageContent.educationalApproaches,
      curriculum: homepageContent.curriculumWork,
      innovation: teachingContent.innovation,
      labels: {
        title: "Teaching", areasEyebrow: "Subject areas", areasTitle: "Subject areas", approachEyebrow: "Approach",
        approachTitle: "Educational approaches", curriculumEyebrow: "Curriculum", curriculumTitle: "Curriculum and assessment work",
        innovation: "Teaching innovation", innovationTitle: "Virtual reality acupuncture learning application",
      },
    },
    contact: {
      description: englishPagePlaceholders.contact.description,
      title: "Contact",
      intro: "University and personal contact details, with academic profile links where available.",
      imageAlt: "Stylised portrait of Tak Wing Yu smiling while wearing a mixed-reality headset.",
      details: "Contact details", profiles: "Academic profiles", profilesIntro: "Follow external research and publication records.",
      universityEmail: "University email", personalEmail: "Personal email",
    },
    redirects: {
      publications: "Publication information has been folded into the Research page to keep the site simpler and easier to navigate.",
      publicationsAction: "View Research",
    },
  },
  "zh-hant": {
    profile: {
      headline: "物理治療教育工作者與研究人員",
      secondaryHeadline: "人工智能、虛擬實境、臨床推理與健康專業教育",
      appointment: "物理治療高級講師",
      school: "健康科學院",
      institution: "聖方濟各大學，香港",
      portraitAlt: "庾德榮的專業肖像。",
    },
    home: {
      heroSummary: "研究及設計人工智能、虛擬實境、臨床推理與教育科技在健康專業教育中的有意義應用。",
      biography: [
        "我是香港聖方濟各大學的物理治療教育工作者與研究人員。我的工作聚焦健康專業教育，尤其重視人工智能、虛擬實境、教育科技、評估及臨床推理活動的具明確目的設計與實施。",
        "我的研究與教學建基於一項簡單原則：科技應回應真實的教育需要，而不應只因新穎而引入。我特別關注課程配合、學習設計、無障礙使用、實施方式、學生參與，以及學習成果如何轉移至專業實踐。",
        "這個網站結合我的學術作品集與公開筆記本，記錄我對教學、學習、研究、學術工作及新興科技的反思。",
      ],
      highlights: [["教學卓越獎", "2026"], ["完成物理治療博士學位", "2026"], ["現任職位", "物理治療高級講師"], ["專業註冊", "香港註冊物理治療師"]],
      profileEyebrow: "簡介", profileTitle: "學術簡介", recognitionEyebrow: "肯定", recognitionTitle: "獎項與肯定",
      recognitionIntro: "近期在教學與教育創新方面獲得的肯定。", awardLabel: "獎項",
      award: { title: "教學卓越獎，2026", summary: "表揚以學生為本的教學、教育創新、課程發展，以及在物理治療教育中有目的地運用科技。" },
      writingEyebrow: "寫作", writingTitle: "最新文章", writingIntro: "關於教學、學習、人工智能、虛擬實境及學術工作的反思文章與公共學術寫作。",
      writingCategoriesLabel: "文章分類", notesEyebrow: "筆記", notesTitle: "瀏覽學術筆記庫",
      notesIntro: "此處連結至公開筆記庫，而不是網誌文章存檔，讓發展中的想法與正式文章保持清楚區分。", notesAction: "開啟筆記庫",
    },
    about: {
      description: "庾德榮的專業背景、現任職務與學術簡介。",
      biography: ["我是物理治療教育工作者與研究人員，工作聚焦健康專業教育、教育科技、臨床推理及課程設計。", "我的工作連結物理治療、教學創新與應用學術研究，特別關注人工智能、虛擬實境、評估、無障礙使用，以及具意義學習經驗的設計。"],
      imageAlt: "展示庾德榮學術職銜與研究興趣的專業簡介卡。",
      labels: { title: "關於", profile: "簡介", appointment: "現任職務", background: "背景", educationRegistration: "學歷與專業註冊", education: "學歷", registration: "專業註冊", research: "研究", interests: "研究興趣", service: "服務", leadership: "精選學術領導與服務", award: "獎項" },
      currentAppointment: ["物理治療高級講師", "健康科學院", "聖方濟各大學，香港"],
      secondaryAppointment: ["研究員", "社區與健康科學學院", "西開普大學"],
      education: ["物理治療學士", "物理治療碩士", "物理治療博士，2026 年完成"], registration: ["香港註冊物理治療師", "南非醫療專業委員會（HPCSA）註冊物理治療師", "英國健康與照護專業委員會（HCPC）註冊物理治療師"],
      researchInterests: ["健康專業教育中的人工智能", "虛擬實境與沉浸式學習", "臨床推理與評估", "學習設計與課程配合", "教育科技的實施與無障礙使用", "動作、復康與運動科技"],
      leadershipService: ["物理治療教育的課程與評估設計", "運用虛擬實境及人工智能輔助學習的教學創新", "內部審核、個案設計及實務評估發展", "教與學相關的員工發展及教育交流"],

    },
    research: {
      description: "庾德榮在物理治療與健康專業教育方面的研究主題、現行項目及學術成果。",
      intro: "我研究如何把新興科技融入物理治療和其他健康專業的教學。我關心這些做法能否配合課程、持續推行，以及如何評估它們對學習的幫助。",
      themes: [
        { title: "健康專業教育中的人工智能", summary: "研究如何負責任地運用人工智能支援學習、教學、評估、回饋、臨床推理與課程設計，並特別關注物理治療教育。" },
        { title: "虛擬實境與沉浸式學習", summary: "設計、實施及評估健康專業教育中的虛擬實境，包括課程配合、學習者準備、無障礙使用、技術支援、真實感、認知負荷與評估。" },
        { title: "臨床推理與評估", summary: "發展及評估能呈現臨床推理、支援回饋，並為安全物理治療實踐作準備的學習活動與評估方法。" },
        { title: "健康專業模擬教育", summary: "研究模擬設計、角色輪換、同儕病人、觀察、解說、心理安全與反思，以及不同模擬角色可能如何支援不同的學習面向與臨床準備。" },
        { title: "物理治療教育與學習設計", summary: "關注以學生為本的教學、建構性配合、主動學習、評估設計、教育科技、模擬及共融學習環境。" },
        { title: "動作、復康與運動科技", summary: "發展涉及生物力學、動作分析、反應訓練、復康、運動表現及科技輔助評估的研究。" },
      ],
      projects: [
        { label: "試點研究", title: "物理治療教育中的人工智能輔助臨床推理", summary: "評估人工智能聊天機械人支援物理治療學生安全篩查及臨床推理的可行性、接受程度與教育價值。" },
        { label: "現行項目", title: "健康專業教育的虛擬實境設計原則", summary: "以設計為本的研究，探討虛擬實境如何配合課程成果、獲得院校支援、以無障礙方式實施，並得到具意義的評估。" },
        { label: "現行項目", title: "虛擬實境輔助針灸學習", summary: "發展具訓練、練習及評估模式的虛擬學習應用程式，並將其整合至物理治療課程。" },
        { label: "現行項目", title: "健康專業模擬教育", summary: "探討臨床學習者、同儕病人、觀察者與同儕反思引導者等角色，可能如何支援本科物理治療模擬中的不同學習面向；角色輪換對臨床能力與準備度的影響仍需進一步研究。" },
        { label: "發展中研究", title: "科技增強的動作與運動研究", summary: "發展涉及反應訓練、動作分析、生物力學、復康及運動專項表現的研究。" },
      ],
      labels: { title: "研究", profilesEyebrow: "學術平台", profilesTitle: "研究平台", profilesIntro: "連結至本站以外的研究及出版紀錄。", noProfiles: "目前未有列出外部研究平台。", projectsEyebrow: "項目", projectsTitle: "現行研究項目", projectsIntro: "以下清楚標示現行及發展中的工作。", publicationsEyebrow: "出版", publicationsTitle: "出版與學術成果", preprintsEyebrow: "預印本", preprintsTitle: "預印本與公開手稿", preprintsIntro: "連結至公開研究紀錄中的早期或公開發布成果。" },
      publicationsNotice: "以下精選出版資料來自公開 ORCID 紀錄，並附有 ORCID 與 Google Scholar 外部連結。正式論文題目及引文保留原文。",
    },
    teaching: {
      description: "庾德榮在物理治療教育方面的教學理念、課程工作與教育創新。",
      intro: "我的教學以學生為本、重視實踐，並以建構性配合為基礎。我致力建立共融而具投入感的學習環境，深化概念理解、發展臨床推理，並為安全及具反思能力的物理治療實踐作準備。",
      spotlights: [["教學範疇", "實踐導向的物理治療教育", "涵蓋生理學、解剖學、動作科學、進階健康科技、針灸實務及臨床推理。"], ["教育方法", "主動、建構及臨床為本的學習", "運用主動學習、個案研習、模擬、結構化回饋及科技增強活動，支援安全專業實踐。"], ["創新", "有目的地運用沉浸式與數碼工具", "只在具明確教育目的時，整合人工智能輔助學習、數碼解剖資源與沉浸式虛擬實境。"]],
      areas: ["人體生理學", "功能解剖學", "動作科學與肌動學", "進階健康科技", "物理治療師針灸實務", "物理治療評估與臨床推理"],
      approaches: ["主動及個案為本學習", "虛擬實境與沉浸式學習", "人工智能輔助學習與回饋", "數碼解剖與三維資源", "模擬與實務評估", "內容掌握測驗", "結構化評分準則與評估設計", "學生反思與口頭答辯"],
      curriculum: ["課程統籌", "持續性與總結性評估", "OSPE 與實務評估設計", "內部審核", "評分準則與個案發展", "課程配合", "教與學員工發展"],
      innovation: "目前一項教學創新是發展並整合具訓練、練習及評估模式的虛擬實境針灸學習應用程式。",
      labels: { title: "教學", areasEyebrow: "教學範疇", areasTitle: "教學範疇", approachEyebrow: "方法", approachTitle: "教育方法", curriculumEyebrow: "課程", curriculumTitle: "課程與評估工作", innovation: "教學創新", innovationTitle: "虛擬實境針灸學習應用程式" },
    },
    contact: { description: "庾德榮的大學及個人聯絡資料與學術平台連結。", title: "聯絡", intro: "大學及個人聯絡資料，以及可用的學術平台連結。", imageAlt: "庾德榮戴着混合實境頭戴裝置並微笑的風格化肖像。", details: "聯絡資料", profiles: "學術平台", profilesIntro: "瀏覽外部研究及出版紀錄。", universityEmail: "大學電郵", personalEmail: "個人電郵" },
    redirects: { publications: "出版資料已整合至研究頁面，讓網站更簡潔易用。", publicationsAction: "瀏覽研究", },
  },
  "zh-hans": {
    profile: { headline: "物理治疗教育工作者与研究人员", secondaryHeadline: "人工智能、虚拟现实、临床推理与健康专业教育", appointment: "物理治疗高级讲师", school: "健康科学学院", institution: "圣方济各大学，香港", portraitAlt: "庾德荣的专业肖像。" },
    home: {
      heroSummary: "研究及设计人工智能、虚拟现实、临床推理与教育科技在健康专业教育中的有意义应用。",
      biography: ["我是香港圣方济各大学的物理治疗教育工作者与研究人员。我的工作聚焦健康专业教育，尤其重视人工智能、虚拟现实、教育科技、评估及临床推理活动的有明确目的的设计与实施。", "我的研究与教学基于一项简单原则：科技应回应真实的教育需要，而不应只因新颖而引入。我特别关注课程衔接、学习设计、无障碍使用、实施方式、学生参与，以及学习成果如何迁移至专业实践。", "这个网站结合我的学术作品集与公开笔记本，记录我对教学、学习、研究、学术工作及新兴科技的反思。"],
      highlights: [["教学卓越奖", "2026"], ["完成物理治疗博士学位", "2026"], ["现任职位", "物理治疗高级讲师"], ["专业注册", "香港注册物理治疗师"]],
      profileEyebrow: "简介", profileTitle: "学术简介", recognitionEyebrow: "肯定", recognitionTitle: "奖项与肯定", recognitionIntro: "近期在教学与教育创新方面获得的肯定。", awardLabel: "奖项",
      award: { title: "教学卓越奖，2026", summary: "表彰以学生为本的教学、教育创新、课程发展，以及在物理治疗教育中有目的地运用科技。" },
      writingEyebrow: "写作", writingTitle: "最新文章", writingIntro: "关于教学、学习、人工智能、虚拟现实及学术工作的反思文章与公共学术写作。", writingCategoriesLabel: "文章分类",
      notesEyebrow: "笔记", notesTitle: "浏览学术笔记库", notesIntro: "此处链接至公开笔记库，而不是博客文章存档，让发展中的想法与正式文章保持清楚区分。", notesAction: "打开笔记库",
    },
    about: {
      description: "庾德荣的专业背景、现任职务与学术简介。",
      biography: ["我是物理治疗教育工作者与研究人员，工作聚焦健康专业教育、教育科技、临床推理及课程设计。", "我的工作连接物理治疗、教学创新与应用学术研究，特别关注人工智能、虚拟现实、评估、无障碍使用，以及有意义学习体验的设计。"],
      imageAlt: "展示庾德荣学术职衔与研究兴趣的专业简介卡。",
      labels: { title: "关于", profile: "简介", appointment: "现任职务", background: "背景", educationRegistration: "学历与专业注册", education: "学历", registration: "专业注册", research: "研究", interests: "研究兴趣", service: "服务", leadership: "精选学术领导与服务", award: "奖项" },
      currentAppointment: ["物理治疗高级讲师", "健康科学学院", "圣方济各大学，香港"], secondaryAppointment: ["研究员", "社区与健康科学学院", "西开普大学"], education: ["物理治疗学士", "物理治疗硕士", "物理治疗博士，2026 年完成"], registration: ["香港注册物理治疗师", "南非医疗专业委员会（HPCSA）注册物理治疗师", "英国健康与照护专业委员会（HCPC）注册物理治疗师"],
      researchInterests: ["健康专业教育中的人工智能", "虚拟现实与沉浸式学习", "临床推理与评估", "学习设计与课程衔接", "教育科技的实施与无障碍使用", "动作、康复与运动科技"],
      leadershipService: ["物理治疗教育的课程与评估设计", "运用虚拟现实及人工智能辅助学习的教学创新", "内部审核、案例设计及实践评估发展", "教与学相关的教师发展及教育交流"],

    },
    research: {
      description: "庾德荣在物理治疗与健康专业教育方面的研究主题、当前项目及学术成果。",
      intro: "我研究如何把新兴技术融入物理治疗和其他健康专业的教学。我关注这些做法能否与课程结合、持续实施，以及如何评估它们对学习的帮助。",
      themes: [{ title: "健康专业教育中的人工智能", summary: "研究如何负责任地运用人工智能支持学习、教学、评估、反馈、临床推理与课程设计，并特别关注物理治疗教育。" }, { title: "虚拟现实与沉浸式学习", summary: "设计、实施及评估健康专业教育中的虚拟现实，包括课程衔接、学习者准备、无障碍使用、技术支持、真实性、认知负荷与评估。" }, { title: "临床推理与评估", summary: "发展及评估能呈现临床推理、支持反馈，并为安全物理治疗实践作准备的学习活动与评估方法。" }, { title: "健康专业模拟教育", summary: "研究模拟设计、角色轮换、同伴患者、观察、复盘、心理安全与反思，以及不同模拟角色可能如何支持不同的学习面向与临床准备。" }, { title: "物理治疗教育与学习设计", summary: "关注以学生为本的教学、建构性衔接、主动学习、评估设计、教育科技、模拟及包容性学习环境。" }, { title: "动作、康复与运动科技", summary: "发展涉及生物力学、动作分析、反应训练、康复、运动表现及科技辅助评估的研究。" }],
      projects: [{ label: "试点研究", title: "物理治疗教育中的人工智能辅助临床推理", summary: "评估人工智能聊天机器人支持物理治疗学生安全筛查及临床推理的可行性、接受程度与教育价值。" }, { label: "当前项目", title: "健康专业教育的虚拟现实设计原则", summary: "以设计为本的研究，探讨虚拟现实如何衔接课程成果、获得院校支持、以无障碍方式实施，并得到有意义的评估。" }, { label: "当前项目", title: "虚拟现实辅助针灸学习", summary: "发展具训练、练习及评估模式的虚拟学习应用程序，并将其整合至物理治疗课程。" }, { label: "当前项目", title: "健康专业模拟教育", summary: "探讨临床学习者、同伴患者、观察者与同伴复盘引导者等角色，可能如何支持本科物理治疗模拟中的不同学习面向；角色轮换对临床能力与准备度的影响仍需进一步研究。" }, { label: "发展中研究", title: "科技增强的动作与运动研究", summary: "发展涉及反应训练、动作分析、生物力学、康复及运动专项表现的研究。" }],
      labels: { title: "研究", profilesEyebrow: "学术平台", profilesTitle: "研究平台", profilesIntro: "链接至本站以外的研究及出版记录。", noProfiles: "目前未列出外部研究平台。", projectsEyebrow: "项目", projectsTitle: "当前研究项目", projectsIntro: "以下清楚标示当前及发展中的工作。", publicationsEyebrow: "出版", publicationsTitle: "出版与学术成果", preprintsEyebrow: "预印本", preprintsTitle: "预印本与公开手稿", preprintsIntro: "链接至公开研究记录中的早期或公开发布成果。" },
      publicationsNotice: "以下精选出版资料来自公开 ORCID 记录，并附有 ORCID 与 Google Scholar 外部链接。正式论文题目及引文保留原文。",
    },
    teaching: {
      description: "庾德荣在物理治疗教育方面的教学理念、课程工作与教育创新。", intro: "我的教学以学生为本、重视实践，并以建构性衔接为基础。我致力建立包容而有参与感的学习环境，深化概念理解、发展临床推理，并为安全及具反思能力的物理治疗实践作准备。",
      spotlights: [["教学领域", "实践导向的物理治疗教育", "涵盖生理学、解剖学、动作科学、高级健康科技、针灸实践及临床推理。"], ["教育方法", "主动、建构及临床为本的学习", "运用主动学习、案例研习、模拟、结构化反馈及科技增强活动，支持安全专业实践。"], ["创新", "有目的地运用沉浸式与数字工具", "只在具有明确教育目的时，整合人工智能辅助学习、数字解剖资源与沉浸式虚拟现实。"]],
      areas: ["人体生理学", "功能解剖学", "动作科学与运动学", "高级健康科技", "物理治疗师针灸实践", "物理治疗评估与临床推理"], approaches: ["主动及案例为本学习", "虚拟现实与沉浸式学习", "人工智能辅助学习与反馈", "数字解剖与三维资源", "模拟与实践评估", "内容掌握测验", "结构化评分标准与评估设计", "学生反思与口头答辩"], curriculum: ["课程统筹", "持续性与总结性评估", "OSPE 与实践评估设计", "内部审核", "评分标准与案例发展", "课程衔接", "教与学教师发展"], innovation: "目前一项教学创新是发展并整合具训练、练习及评估模式的虚拟现实针灸学习应用程序。",
      labels: { title: "教学", areasEyebrow: "教学领域", areasTitle: "教学领域", approachEyebrow: "方法", approachTitle: "教育方法", curriculumEyebrow: "课程", curriculumTitle: "课程与评估工作", innovation: "教学创新", innovationTitle: "虚拟现实针灸学习应用程序" },
    },
    contact: { description: "庾德荣的大学及个人联系资料与学术平台链接。", title: "联系", intro: "大学及个人联系资料，以及可用的学术平台链接。", imageAlt: "庾德荣戴着混合现实头戴设备并微笑的风格化肖像。", details: "联系资料", profiles: "学术平台", profilesIntro: "浏览外部研究及出版记录。", universityEmail: "大学邮箱", personalEmail: "个人邮箱" },
    redirects: { publications: "出版资料已整合至研究页面，让网站更简洁易用。", publicationsAction: "浏览研究", },
  },
};

const latest = posts.slice(0, 3);

const formatDate = (iso, locale) =>
  new Intl.DateTimeFormat(locale.dateLocale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

const rootPrefixFor = (localeKey, isPost) =>
  localeKey === "en" ? (isPost ? ".." : ".") : (isPost ? "../.." : "..");

const localeRelativePath = (targetLocaleKey, relativePath) =>
  locales[targetLocaleKey].path ? `${locales[targetLocaleKey].path}/${relativePath}` : relativePath;

const pageHref = (targetLocaleKey, post, currentLocaleKey, isPost) => {
  const prefix = rootPrefixFor(currentLocaleKey, isPost);
  const target = post ? `posts/${slugify(post)}.html` : "index.html";
  return `${prefix}/${localeRelativePath(targetLocaleKey, target)}`;
};

const notesHrefFor = (targetLocaleKey, currentLocaleKey, isPost = false) => {
  const prefix = rootPrefixFor(currentLocaleKey, isPost);
  return `${prefix}/${localeRelativePath(targetLocaleKey, "notes.html")}`;
};

const staticPageHref = (pageName, targetLocaleKey, currentLocaleKey, isPost = false) => {
  const prefix = rootPrefixFor(currentLocaleKey, isPost);
  return `${prefix}/${localeRelativePath(targetLocaleKey, `${pageName}.html`)}`;
};

const postHref = (post, localeKey, isPost = false) =>
  pageHref(localeKey, post, localeKey, isPost);

const imageSrc = (post, localeKey, isPost = false) =>
  post.ID === 348 ? `${rootPrefixFor(localeKey, isPost)}/assets/social-preview-portrait-20261126.jpg` :
  `${rootPrefixFor(localeKey, isPost)}/assets/post-images/${postImages[post.ID]}`;

const postImage = (post, localeKey, isPost = false, className = "post-image", loading = null) => {
  const isFullImagePost = isPost && (post.ID === 349 || post.ID === 347 || post.ID === 346 || post.ID === 345 || post.ID === 344 || post.ID === 341 || post.ID === 340 || post.ID === 339 || post.ID === 338 || post.ID === 337 || post.ID === 336 || post.ID === 331 || post.ID === 332 || post.ID === 333 || post.ID === 334 || post.ID === 310 || post.ID === 320 || post.ID === 322);
  const isPortraitArticleImage = isPost && (post.ID === 340 || post.ID === 339 || post.ID === 320);
  const imageClass = isFullImagePost ? `${className} post-image--contain` : className;
  const loadingMode = loading || (isPost ? "eager" : "lazy");
  const inlineStyle = isPortraitArticleImage
    ? "display:block;width:min(100%,760px);height:auto;margin-inline:auto;aspect-ratio:auto;object-fit:contain"
    : isFullImagePost
    ? "display:block;width:100%;height:auto;aspect-ratio:auto;object-fit:contain"
    : "display:block;width:100%;height:auto;aspect-ratio:3 / 2;object-fit:cover";
  const width = post.ID === 349 ? 1280 : post.ID === 347 ? 1536 : post.ID === 346 ? 1536 : post.ID === 345 ? 1536 : post.ID === 344 || post.ID === 341 ? 1280 : post.ID === 340 ? 756 : post.ID === 339 ? 1128 : post.ID === 338 ? 1068 : post.ID === 337 ? 1600 : post.ID === 336 ? 4319 : post.ID === 331 || post.ID === 332 ? 1600 : post.ID === 333 ? 1672 : post.ID === 334 ? 1536 : post.ID === 320 ? 900 : 1200;
  const height = post.ID === 349 ? 1280 : post.ID === 347 ? 1024 : post.ID === 346 ? 1152 : post.ID === 345 ? 1536 : post.ID === 344 || post.ID === 341 ? 1280 : post.ID === 340 ? 1280 : post.ID === 339 ? 1600 : post.ID === 338 ? 760 : post.ID === 337 ? 1200 : post.ID === 336 ? 4319 : post.ID === 331 || post.ID === 332 ? 901 : post.ID === 333 ? 941 : post.ID === 334 ? 1024 : post.ID === 320 ? 1199 : post.ID === 322 ? 1200 : 800;
  const image = `<img class="${imageClass}" src="${imageSrc(post, localeKey, isPost)}" alt="${postImageAlts[localeKey][post.ID]}" width="${width}" height="${height}" loading="${loadingMode}"${loadingMode === "eager" ? ' fetchpriority="high"' : ""} decoding="async" style="${inlineStyle}" />`;
  const webp = {349:"hkpa-physiotherapy-education-2026-collage.webp",346:"phd-completion-hong-kong-2026.webp",344:"icf-symposium-2026-guest-collage.webp"}[post.ID];
  return webp ? `<picture><source srcset="${rootPrefixFor(localeKey,isPost)}/assets/post-images/${webp}" type="image/webp">${image}</picture>` : image;
};

const siteBase = "https://yutakwing.github.io/TakWing/";

const absoluteUrlFor = (localeKey, { post = null, pageType = "home", pageName = null } = {}) => {
  const relative = post
    ? localeRelativePath(localeKey, `posts/${slugify(post)}.html`)
    : pageType === "notes"
      ? localeRelativePath(localeKey, "notes.html")
      : pageName
        ? localeRelativePath(localeKey, `${pageName}.html`)
        : localeRelativePath(localeKey, "index.html");
  return new URL(relative === "index.html" ? "" : relative, siteBase).toString();
};

const socialPreviewAbsoluteUrl = new URL("assets/social-preview-portrait-20261126.jpg", siteBase).toString();

const linkOrNull = (value) => (value ? value : null);

const sameAsLinks = Object.values(profile.sameAs).filter(Boolean);

const navItems = (localeKey, isPost = false) => {
  const content = experienceContent[localeKey];
  const locale = locales[localeKey];
  const homeHref = pageHref(localeKey, null, localeKey, isPost);
  return [
    { key: "home", label: content.nav.home, href: homeHref },
    { key: "about", label: content.nav.about, href: staticPageHref("about", localeKey, localeKey, isPost) },
    { key: "research", label: content.nav.research || locale.nav.research, href: staticPageHref("research", localeKey, localeKey, isPost) },
    { key: "teaching", label: content.nav.teaching || locale.nav.teaching, href: staticPageHref("teaching", localeKey, localeKey, isPost) },
    { key: "skills-lab", label: "Skills Lab", href: staticPageHref("skills-lab", localeKey, localeKey, isPost) },
    { key: "writing", label: content.nav.writing, href: staticPageHref("writing", localeKey, localeKey, isPost) },
    { key: "media", label: content.nav.media, href: staticPageHref("media", localeKey, localeKey, isPost) },
    { key: "resources", label: content.nav.resources, href: staticPageHref("resources", localeKey, localeKey, isPost) },
    { key: "collaborate", label: content.nav.collaborate, href: staticPageHref("collaborate", localeKey, localeKey, isPost) },
  ];
};

const languageSelector = (localeKey, post, isPost, pageType = "standard") => `
  <nav class="language-selector" aria-label="${locales[localeKey].languageLabel}">
    ${Object.entries(locales).map(([key, locale]) =>
      `<a href="${post ? pageHref(key, post, localeKey, isPost) : pageType === "notes" ? notesHrefFor(key, localeKey, isPost) : pageType === "home" ? pageHref(key, null, localeKey, isPost) : staticPageHref(pageType, key, localeKey, isPost)}" lang="${locale.lang}" hreflang="${locale.lang}" aria-label="${locale.label}"${key === localeKey ? ' aria-current="page"' : ""}><span class="language-long">${locale.label}</span><span class="language-short" aria-hidden="true">${locale.shortLabel}</span></a>`
    ).join("")}
  </nav>`;

const pageShell = ({
  localeKey,
  title,
  descriptionText,
  body,
  post = null,
  pageType = "home",
  pageName = null,
  extraHead = "",
  extraScripts = "",
  structuredData = "",
  activeNavKey = pageType,
  noIndex = false,
}) => {
  const locale = locales[localeKey];
  if (localeKey === "en" && !post && portfolioMetadata[pageType]) {
    [title, descriptionText] = portfolioMetadata[pageType];
  }
  if (!post) {
    [title,descriptionText]=revampMeta(localeKey,pageType,title,descriptionText);
    body=revampBody({localeKey,pageType,body,post,context:{
      articles:posts.map(p=>({id:p.ID,title:titleFor(p,localeKey),href:postHref(p,localeKey),date:p.date.slice(0,10),dateLabel:formatDate(p.date,locale),summary:summaryFor(p,localeKey,170),collections:writingMetadata[p.ID].collections})),
      publications:journalPublications(),citations:journalPublications().map(publicationCitationHtml),preprints:publications.filter(p=>p.section==='preprint'),grants:developmentCopy[localeKey].grants,grantsIntro:developmentCopy[localeKey].grantsIntro,talks,projects:experienceContent[localeKey].projectsData,
      analyticsEnabled:analyticsConfig.enabled,funding:renderImplementation(localeKey).slice(renderImplementation(localeKey).indexOf('<section class="section-block" id="funded-education"')),
      profileLinks:profileConnections(profile,localeKey,"about"),readingList:renderReadingList(localeKey)
    }});
  }
  body = normaliseEditorialLanguages(translateEditorial(body, localeKey), localeKey);
  const footerPurpose=revampChoose(localeKey,revampCopy.footer);
  const skillsLabLabel = localeKey === "en"
    ? "Student Skills Lab"
    : localeKey === "zh-hant"
      ? "學生技能實驗室"
      : "学生技能实验室";
  const isPost = pageType === "writing" && Boolean(post);
  const prefix = localeKey === "en" ? (isPost ? ".." : ".") : (isPost ? "../.." : "..");
  if (["about", "teaching", "media", "resources"].includes(pageType)) extraHead += `<link rel="stylesheet" href="${prefix}/assets/css/academic-profile.css?v=20260920" />`;
  const homeHref = isPost
    ? pageHref(localeKey, null, localeKey, true)
    : localeKey === "en"
      ? "./index.html"
      : "../" + localeRelativePath(localeKey, "index.html");
  const notesHref = isPost
    ? notesHrefFor(localeKey, localeKey, true)
    : localeKey === "en"
      ? "./notes.html"
      : "../" + localeRelativePath(localeKey, "notes.html");
  const searchIndexPath = isPost ? "../search-index.json" : "./search-index.json";
  const alternateHref = (targetLocaleKey) =>
    post
      ? absoluteUrlFor(targetLocaleKey, { post })
      : pageType === "notes"
        ? absoluteUrlFor(targetLocaleKey, { pageType: "notes" })
        : pageType === "home"
          ? absoluteUrlFor(targetLocaleKey, { pageType: "home" })
          : absoluteUrlFor(targetLocaleKey, { pageType, pageName: pageType });
  const xDefaultHref = post
    ? absoluteUrlFor("en", { post })
    : pageType === "notes"
      ? absoluteUrlFor("en", { pageType: "notes" })
      : pageType === "home"
        ? siteBase
        : absoluteUrlFor("en", { pageType, pageName: pageType });
  const canonicalUrl = post
    ? absoluteUrlFor(localeKey, { post })
    : pageType === "notes"
      ? absoluteUrlFor(localeKey, { pageType: "notes" })
      : pageType === "home"
        ? absoluteUrlFor(localeKey, { pageType: "home" })
        : absoluteUrlFor(localeKey, { pageType, pageName: pageType });
  const ogImage = [346,348].includes(post?.ID) ? new URL("assets/social-preview-portrait-20261126.jpg", siteBase).toString() : post
    ? new URL(`assets/post-images/${postImages[post.ID]}`, siteBase).toString()
    : socialPreviewAbsoluteUrl;
  const nav = navItems(localeKey, isPost).sort((a,b)=>['home','about','teaching','research','skills-lab','writing','collaborate','media','resources'].indexOf(a.key)-['home','about','teaching','research','skills-lab','writing','collaborate','media','resources'].indexOf(b.key));
  activeNavKey=['contributions','professional-learning'].includes(pageType)?'teaching':pageType==='cv'?'about':pageType==='contact'?'collaborate':activeNavKey;
  const analyticsMarkup = renderSiteAnalytics({prefix, pageType, isActivity: extraScripts.includes("progress-client.js")});
  const html = `<!DOCTYPE html>
<html lang="${locale.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
${noIndex ? '    <meta name="robots" content="noindex,follow" />\n' : ""}    <title>${title}</title>
    <meta name="description" content="${descriptionText.replace(/"/g, "&quot;")}" />
    <meta property="og:title" content="${(pageType === "home" ? locale.siteName : title).replace(/"/g, "&quot;")}" />
    <meta property="og:description" content="${descriptionText.replace(/"/g, "&quot;")}" />
    <meta property="og:type" content="${post ? "article" : "website"}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:alt" content="${([346,348].includes(post?.ID) ? revampChoose(localeKey,revampCopy.portrait) : post ? postImageAlts[localeKey][post.ID] : revampChoose(localeKey,revampCopy.portrait)).replace(/"/g,"&quot;")}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${(pageType === "home" ? locale.siteName : title).replace(/"/g, "&quot;")}" />
    <meta name="twitter:description" content="${descriptionText.replace(/"/g, "&quot;")}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="${locale.siteName}" href="${new URL(localeRelativePath(localeKey, "feed.xml"), siteBase)}" />
    <link rel="alternate" hreflang="en" href="${alternateHref("en")}" />
    <link rel="alternate" hreflang="zh-Hant" href="${alternateHref("zh-hant")}" />
    <link rel="alternate" hreflang="zh-Hans" href="${alternateHref("zh-hans")}" />
    <link rel="alternate" hreflang="x-default" href="${xDefaultHref}" />
    <link rel="icon" href="${prefix}/favicon.ico?v=${assetVersion}" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="${prefix}/assets/favicon-32x32.png?v=${assetVersion}" />
    <link rel="icon" type="image/png" sizes="16x16" href="${prefix}/assets/favicon-16x16.png?v=${assetVersion}" />
    <link rel="apple-touch-icon" sizes="180x180" href="${prefix}/assets/apple-touch-icon.png?v=${assetVersion}" />
    <link rel="manifest" href="${prefix}/site.webmanifest?v=${assetVersion}" />
    <meta name="theme-color" content="#080c0c" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${prefix}/styles.css?v=${assetVersion}" />
    <link rel="stylesheet" href="${prefix}/academic.css?v=${assetVersion}" />
    <link rel="stylesheet" href="${prefix}/assets/css/skills-lab.css?v=20260918" />
    <link rel="stylesheet" href="${prefix}/assets/css/scholarship.css?v=20260905" />
${extraScripts.includes("progress-client.js") ? "" : `    <link rel="stylesheet" href="${prefix}/assets/css/takwing-mascot.css?v=${mascotAssetVersion}" />`}
${extraHead}
    <link rel="stylesheet" href="${prefix}/assets/css/professional.css?v=20261107-paths" />
    <link rel="stylesheet" href="${prefix}/assets/css/portfolio-revamp.css?v=20261214-review" />
${structuredData ? `    ${structuredData}\n` : ""}  </head>
  <body data-search-index="${searchIndexPath}" data-site-prefix="${new URL(".", canonicalUrl).pathname}">
    <a class="skip-link" href="#main-content">${portfolioUi[localeKey].skip}</a>
    <div class="navigation-progress" aria-hidden="true"></div>
    <header class="site-header">
      <a class="site-mark" href="${homeHref}"${pageType === "home" ? ' aria-current="page"' : ""}>
        <span>${locale.displayName}</span>
        <small>${revampChoose(localeKey,revampCopy.brand)}</small>
      </a>
      <nav class="top-nav" aria-label="${locale.navigationLabel}">
        <ul>
          ${nav.filter((item) => !["home", "media", "resources"].includes(item.key)).map((item) => `<li><a href="${item.key === "collaborate" ? staticPageHref("contact",localeKey,localeKey,isPost) : item.href}"${item.key === activeNavKey ? ' aria-current="page"' : ""}>${navLabel(localeKey,item.key,item.key === "skills-lab" ? portfolioUi[localeKey].lab : item.label)}</a></li>`).join("")}
        </ul>
      </nav>
      <div class="header-actions">
${languageSelector(localeKey, post, isPost, pageType)}
        <a class="student-login-link" href="${prefix}/student/login/">${portfolioUi[localeKey].login}</a>
        <button class="search-button" type="button" aria-label="${locale.search}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.8-4.8M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" /></svg>
          <span>${locale.search}</span>
        </button>
        <button class="icon-button theme-toggle desktop-theme" type="button" aria-label="${locale.theme}"></button>
      </div>
    </header>
    <div class="mobile-nav">
      <a class="mobile-site-mark" href="${homeHref}">${locale.displayName}</a>
      <button class="icon-button theme-toggle" type="button" aria-label="${locale.theme}"></button>
      <button class="icon-button mobile-search-button search-button" type="button" aria-label="${locale.search}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.8-4.8M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" /></svg>
      </button>
      <button class="icon-button menu-toggle" type="button" aria-label="${locale.menuOpen}" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      <div class="mobile-panel" aria-hidden="true" inert>
        <button class="icon-button close-menu" type="button" aria-label="${locale.menuClose}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
${languageSelector(localeKey, post, isPost, pageType)}
        ${nav.filter(item=>!["home","media","resources"].includes(item.key)).map((item) => `<a href="${item.key === "collaborate" ? staticPageHref("contact",localeKey,localeKey,isPost) : item.href}"${item.key === activeNavKey ? ' aria-current="page"' : ""}>${navLabel(localeKey,item.key,item.key === "skills-lab" ? portfolioUi[localeKey].lab : item.label)}</a>`).join("")}
        <a class="student-login-link" href="${prefix}/student/login/">${portfolioUi[localeKey].login}</a>
      </div>
    </div>
    <div class="page academic-page">
      <main class="content" id="main-content" tabindex="-1">${body}</main>
      <footer class="site-footer">
        <nav aria-label="${locale.footerLinksLabel}"><a href="${staticPageHref("contact", localeKey, localeKey, isPost)}">${navLabel(localeKey,"contact",experienceContent[localeKey].nav.collaborate)}</a><a href="${staticPageHref("skills-lab", localeKey, localeKey, isPost)}">${skillsLabLabel}</a><a href="${prefix}/student/login/">${portfolioUi[localeKey].login}</a><a href="${staticPageHref("privacy", localeKey, localeKey, isPost)}">${portfolioUi[localeKey].privacy}</a></nav>
        <nav class="footer-explore" aria-label="${pick(localeKey,'Explore the website','探索網站','探索网站')}">${['about','publications','media','resources','contributions','professional-learning'].map(key=>`<a href="${staticPageHref(key,localeKey,localeKey,isPost)}"${key===activeNavKey?' aria-current="page"':''}>${key==='contributions'?pick(localeKey,'Contributions','貢獻紀錄','贡献记录'):key==='professional-learning'?pick(localeKey,'Professional learning','專業學習','专业学习'):key==='media'?pick(localeKey,'Talks & media','演講與媒體','演讲与媒体'):key==='publications'?pick(localeKey,'Publications','學術出版','学术出版'):key==='contact'?pick(localeKey,'Contact','聯絡','联系'):experienceContent[localeKey].nav[key]}</a>`).join('')}</nav>
        ${renderFooterProfiles(localeKey)}
        <p class="footer-purpose">${footerPurpose}</p>
        <p>© <span data-current-year>2026</span> ${locale.displayName}. ${locale.copyright}</p>
      </footer>
    </div>
    <div class="search-overlay" role="dialog" aria-modal="true" aria-label="${locale.search}">
      <div class="search-modal">
        <input type="search" placeholder="${locale.searchPlaceholder}" aria-label="${locale.searchPlaceholder}" />
        <div class="search-results"></div>
      </div>
    </div>
    <script src="${prefix}/script.js?v=${assetVersion}" defer></script>
    <script src="${prefix}/assets/js/portfolio-revamp.js?v=20261206" defer></script>
${["ai-literacy-check","reasoning-runner","clinical-readiness-lab"].includes(pageType) ? `    <script src="${prefix}/assets/js/takwing-mascot.js?v=${mascotAssetVersion}" defer></script>` : ""}
${extraScripts}${analyticsMarkup ? `
${analyticsMarkup}` : ""}
  </body>
</html>
`.replace(/[ \t]+\n/g, "\n");
  return localizePersonalName(html, localeKey);
};

const archiveItem = (post, localeKey) => {
  const locale = locales[localeKey];
  return `<a class="archive-item" href="${postHref(post, localeKey)}">
    ${postImage(post, localeKey, false, "archive-image")}
    <div class="archive-copy">
      <time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locale)}</time>
      <strong>${titleFor(post, localeKey)}</strong>
      <span class="archive-category">${categoryFor(post, locale)}</span>
    </div>
  </a>`;
};

const readingMinutes = (post, localeKey) => {
  const text = stripHtml(articleBodies[localeKey]?.[post.ID] || post.content || "").trim();
  const units = localeKey === "en" ? text.split(/\s+/).filter(Boolean).length : text.replace(/\s+/g, "").length;
  return Math.max(1, Math.ceil(units / (localeKey === "en" ? 220 : 500)));
};

const writingMeta = (post, localeKey, showType = true) => {
  const locale = locales[localeKey];
  const ui = writingPageContent[localeKey];
  const format = showType ? `<span class="writing-content-type" lang="en">${writingMetadata[post.ID].contentType}</span>` : (practiceNotePostIds.has(post.ID) ? `<span>${ui.practiceLabel}</span>` : "");
  return `<span class="writing-meta"><time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locale)}</time>${format}<span>${categoryFor(post, locale)}</span><span>${readingMinutes(post, localeKey)} ${ui.minuteRead}</span></span>`;
};

const writingLeadItem = (post, localeKey) => {
  const ui = writingPageContent[localeKey];
  return `<article class="writing-lead-article">
    <a class="writing-lead-image" href="${postHref(post, localeKey)}">${postImage(post, localeKey, false, "writing-feature-image", "eager")}</a>
    <div>${writingMeta(post, localeKey)}<h2><a href="${postHref(post, localeKey)}">${titleFor(post, localeKey)}</a></h2><p>${summaryFor(post, localeKey, 240)}</p><a class="secondary-link" href="${postHref(post, localeKey)}">${ui.readArticle}</a></div>
  </article>`;
};

const writingRecentItem = (post, localeKey) => `<a class="writing-recent-item" href="${postHref(post, localeKey)}">
  ${postImage(post, localeKey, false, "writing-recent-image")}
  <span>${writingMeta(post, localeKey)}<strong>${titleFor(post, localeKey)}</strong></span>
</a>`;

const writingArchiveItem = (post, localeKey) => `<a class="writing-archive-item" href="${postHref(post, localeKey)}">
  ${postImage(post, localeKey, false, "writing-archive-image")}
  <span>${writingMeta(post, localeKey)}<strong>${titleFor(post, localeKey)}</strong></span>
</a>`;

const writingPracticeItem = (post, localeKey) => {
  const ui = writingPageContent[localeKey];
  return `<article class="practice-note-card">
    <a class="practice-note-image" href="${postHref(post, localeKey)}">${postImage(post, localeKey, false, "writing-feature-image")}</a>
    <div>${writingMeta(post, localeKey)}<h3><a href="${postHref(post, localeKey)}">${titleFor(post, localeKey)}</a></h3><p>${summaryFor(post, localeKey, 220)}</p><a class="secondary-link" href="${postHref(post, localeKey)}">${ui.readArticle}</a></div>
  </article>`;
};

const author = profile.name || posts[0]?.author?.name || "Tak Wing Yu";

const publicationStatusLabel = (status, localeKey = "en") => {
  const labels = {
    en: {
      published: "Published", preprint: "Preprint", "in-press": "In Press", accepted: "Accepted",
      "under-review": "Under Review", "verification-pending": "Details pending verification",
    },
    "zh-hant": {
      published: "已出版", preprint: "預印本", "in-press": "付印中", accepted: "已接納",
      "under-review": "審閱中", "verification-pending": "書目資料待核實",
    },
    "zh-hans": {
      published: "已出版", preprint: "预印本", "in-press": "付印中", accepted: "已接收",
      "under-review": "审阅中", "verification-pending": "书目资料待核实",
    },
  };
  return labels[localeKey]?.[status] || labels.en[status] || status;
};

const renderList = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const trimTrailingStop = (value = "") => value.replace(/\.+$/, "").trim();

const formatPublicationCitation = (item) => {
  const year = item.year ? `(${item.year})` : "";
  const issue = item.issue ? `(${item.issue})` : "";
  const volumeAndIssue = item.volume ? `${item.volume}${issue}` : "";
  const location = [volumeAndIssue, item.pages].filter(Boolean).join(": ");
  const journalPart = [trimTrailingStop(item.journal), location].filter(Boolean).join(", ");
  return [trimTrailingStop(item.apaAuthors || item.authors), year, trimTrailingStop(item.title), journalPart, item.doi ? `https://doi.org/${item.doi}` : ""]
    .filter(Boolean)
    .join(". ")
    .replace(/\. https:\/\//, ". https://");
};

const renderPublicationActions = (item, localeKey = "en") => {
  const actionLabels = {
    en: { record: "Open record", copy: "Copy citation", copied: "Citation copied" },
    "zh-hant": { record: "開啟紀錄", copy: "複製引文", copied: "已複製引文" },
    "zh-hans": { record: "打开记录", copy: "复制引文", copied: "已复制引文" },
  }[localeKey] || { record: "Open record", copy: "Copy citation", copied: "Citation copied" };
  const links = [
    item.url ? `<a class="secondary-link inline-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.doi && item.url === `https://doi.org/${item.doi}` ? "DOI" : actionLabels.record}</a>` : "",
    item.repositoryUrl ? `<a class="secondary-link inline-link" href="${item.repositoryUrl}" target="_blank" rel="noopener noreferrer">${actionLabels.record}</a>` : "",
  ].filter(Boolean);
  return `<div class="citation-actions">
    ${links.join("")}
    <button type="button" class="icon-button citation-copy" data-citation="${escapeHtml(formatPublicationCitation(item))}" data-copy-label="${actionLabels.copy}" data-copied-label="${actionLabels.copied}" aria-label="${actionLabels.copy}" aria-live="polite">⎘</button>
  </div>`;
};

const publicationSummaryFor = (item, localeKey) => {
  if (localeKey === "en") return item.summary;
  if (item.summaries?.[localeKey]) return item.summaries[localeKey];
  const index = publications.indexOf(item);
  return publicationSummaryTranslations[localeKey]?.[index] || item.summary;
};

const renderProfileLinks = (className = "profile-links", localeKey = "en") => {
  const entries = [
    ["ORCID", profile.sameAs.orcid],
    ["Google Scholar", profile.sameAs.googleScholar],
    ["LinkedIn", profile.sameAs.linkedIn],
    ["Instagram", profile.sameAs.instagram],
    [pick(localeKey, "University staff profile", "大學教職員簡介", "大学教职员简介"), profile.sameAs.staffProfile],
    ["GitHub", profile.sameAs.github],
  ].filter(([, href]) => href);
  if (!entries.length) return "";
  return `<div class="${className}">${entries.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}</div>`;
};

const renderEmailLinks = (localeKey = "en", className = "profile-links") => {
  const contact = academicPageContent[localeKey].contact;
  const entries = [
    [contact.universityEmail, profile.institutionalEmail],
  ].filter(([, email]) => email);
  return `<div class="${className}">${entries.map(([label, email]) => `<span>${label}: ${email}</span>`).join("")}</div>`;
};

const renderFooterProfiles = (localeKey) => renderProfileLinks("footer-profile-links", localeKey);

const searchText = (...parts) =>
  parts
    .flat()
    .filter(Boolean)
    .map((value) => stripHtml(String(value)))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

const buildSearchEntries = (localeKey) => {
  const locale = locales[localeKey];
  const content = experienceContent[localeKey];
  const runner = reasoningRunnerContent[localeKey];
  const readiness = clinicalReadinessContent[localeKey];
  const elbowGame = content.resources.items.find((item) => item[2] === "elbow-goniometry");
  const ankleGame = content.resources.items.find((item) => item[2] === "ankle-goniometry");
  const shoulderGame = content.resources.items.find((item) => item[2] === "shoulder-goniometry");
  const shoulderRotationGame = content.resources.items.find((item) => item[2] === "shoulder-rotation-goniometry");
  const hipGame = content.resources.items.find((item) => item[2] === "hip-goniometry");
  const kneeGame = content.resources.items.find((item) => item[2] === "knee-goniometry");
  const goniometryLab = content.resources.items.find((item) => item[2] === "goniometry");
  const cardioLab = content.resources.items.find((item) => item[2] === "cardiorespiratory");
  const typingGame = content.resources.items.find((item) => item[2] === "typing-test");
  const academic = academicPageContent[localeKey];
  const projectText = content.projectsData.flatMap((item) => [item.title, item.strapline, item.problem, item.design, item.learning, item.role, item.status, item.next]);
  const publicationText = publications.flatMap((item) => [item.authors, item.year, item.titleStatus==='unverified'?'VR in health professions education — EdArXiv preprint record':item.title, item.journal, item.summary]);

  const pageEntries = [
    {title:pick(localeKey,'Simulation debrief worksheet','模擬教學反思工作紙','模拟教学反思工作纸'),href:'./simulation-debrief-guide.html',description:pick(localeKey,'A practical discussion guide for observation, reasoning and the next attempt.','觀察、推理與下一次練習的討論指引。','观察、推理与下一次练习的讨论指引。'),category:'Teaching resource',content:stripHtml(debriefGuide(localeKey))},
    {title:pick(localeKey,'Publications','學術出版','学术出版'),href:'./publications.html',description:pick(localeKey,'Formal scholarly outputs','正式學術成果','正式学术成果'),category:'Publications',content:publicationText.join(' ')},
    {title: "Privacy and website analytics", href: "./privacy.html", description: privacyDescription, category: "Public website", content: privacyDescription},
    {
      title: content.nav.home,
      href: "./index.html",
      description: content.home.identity,
      category: "Public academic laboratory",
      content: searchText(locale.displayName, localeKey === "en" ? profile.alternateNames : [], content.home.role, content.home.disciplines, content.home.title, content.home.identity, content.home.lede, content.home.credibility.flat(), content.home.now.flat(), content.home.experiences.flat(), content.home.impact.flat(), content.home.collaborationThemes),
    },
    {
      title: content.nav.about,
      href: "./about.html",
      description: content.story.intro,
      category: "About",
      content: searchText(localeKey === "en" ? profile.alternateNames : [], content.story.intro, content.story.chapters.flat(), content.story.philosophy, content.story.principles.flat(), academic.about.currentAppointment, academic.about.secondaryAppointment, academic.about.education, academic.about.registration),
    },
    {
      title: content.nav.research,
      href: "./research.html",
      description: content.projects.intro,
      category: "Research",
      content: searchText(content.projects.knownFor, projectText, publicationText),
    },
    {
      title: content.nav.teaching,
      href: "./teaching.html",
      description: academic.teaching.intro,
      category: "Teaching",
      content: searchText(academic.teaching.intro, academic.teaching.spotlights.flat(), academic.teaching.areas, academic.teaching.approaches, academic.teaching.curriculum, academic.teaching.innovation, localeKey === "en" ? [renderTeachingPractice(localeKey), teachingContext.approach, teachingContext.curriculum].join(" ") : ""),
    },
    {
      title: content.nav.writing,
      href: "./writing.html",
      description: writingPageContent[localeKey].intro,
      category: "Writing",
      content: searchText(
        writingPageContent[localeKey].intro,
        homepageWritingGroups.flatMap((group) => [group.title[localeKey], writingPageContent[localeKey].groupDescriptions[group.key]]),
        posts.flatMap((post) => [titleFor(post, localeKey), summaryFor(post, localeKey), categoryFor(post, locale)])
      ),
    },
    {
      title: "Skills Lab",
      href: "./skills-lab.html",
      description: skillsLabDescription,
      category: "Skills Lab",
      content: searchText(skillsLabDescription, skillsLabGroups.flatMap(g => [g.title, g.intro, ...g.activities.map(a => a[0])]), "Mobility & Assistive Devices — In development", trackingUi[localeKey].title, trackingProjects[localeKey].flatMap(p => [p.title, p.short, p.status]), "Public practice activities"),
    },
    {
      title: content.nav.resources,
      href: "./resources.html",
      description: content.resources.intro,
      category: "Resources",
      content: searchText(renderEducatorResources(localeKey), content.resources.items.flat(), content.resources.developingItems.flat(), content.resources.prompt),
    },
    {
      title: content.nav.media,
      href: "./media.html",
      description: mediaShowcase.description,
      category: "Media",
      content: searchText(talks.flatMap(t => [t.title,t.event,t.host,t.role,t.category,t.description]), mediaShowcase.title, mediaShowcase.label, mediaShowcase.sourceTitle, mediaShowcase.intro, mediaShowcase.description, content.media.formats.slice(2).flat(), content.media.firstItems, content.media.instagramTitle, content.media.instagramIntro, content.media.instagramItems.flat()),
    },
    {
      title: content.nav.collaborate,
      href: "./contact.html",
      description: content.collaborate.intro,
      category: "Contact",
      content: searchText(content.collaborate.interests, content.collaborate.invitation, profile.institutionalEmail, "ORCID Google Scholar LinkedIn Instagram yutakwing002"),
    },
    {
      title: aiLiteracyPageContent[localeKey].title,
      href: "./ai-literacy-check.html",
      description: aiLiteracyPageContent[localeKey].description,
      category: aiLiteracyPageContent[localeKey].eyebrow,
      content: searchText(aiLiteracyPageContent[localeKey].heading, aiLiteracyPageContent[localeKey].lede, aiLiteracyPageContent[localeKey].notice, "AI literacy health professions verification hallucinations evidence privacy confidentiality bias fairness responsible use professional accountability learning assessment"),
    },
    {
      title: `${runner.title}: ${runner.subtitle}`,
      href: "./reasoning-runner.html",
      description: runner.description,
      category: runner.eyebrow,
      content: searchText(runner.title, runner.subtitle, runner.description, runner.startText, runner.whyText, runner.legend.flat(), runner.questions.flatMap((item) => [item.question, item.answers, item.explanation]), runner.hazards, "clinical reasoning AI hallucinations evidence red flags verification game"),
    },
    {
      title: `${readiness.title}: ${readiness.subtitle}`,
      href: "./clinical-readiness-lab.html",
      description: readiness.description,
      category: readiness.eyebrow,
      content: searchText(readiness.title, readiness.subtitle, readiness.description, readiness.intro, readiness.whyText, readiness.info.flat(), Object.values(readiness.stations).flatMap((item) => [item.name, item.role, item.intro, item.question, item.answers, item.explanation, item.reward]), "clinical readiness AI virtual reality VR simulation critical thinking practice readiness game"),
    },
    {
      title: elbowGame[0],
      href: localeKey === "en" ? "./elbow-goniometry/index.html" : `../elbow-goniometry/index.html?lang=${localeKey}`,
      description: elbowGame[1],
      category: content.resources.available,
      content: searchText(elbowGame, "elbow goniometry range of motion anatomical landmarks physiotherapy skills game"),
    },
    {
      title: ankleGame[0],
      href: localeKey === "en" ? "./ankle-goniometry/index.html" : `../ankle-goniometry/index.html?lang=${localeKey}`,
      description: ankleGame[1],
      category: content.resources.available,
      content: searchText(ankleGame, "ankle goniometry dorsiflexion plantarflexion range of motion lateral malleolus fibular head fifth metatarsal physiotherapy skills game"),
    },
    {
      title: shoulderGame[0],
      href: localeKey === "en" ? "./shoulder-goniometry/index.html" : `../shoulder-goniometry/index.html?lang=${localeKey}`,
      description: shoulderGame[1],
      category: content.resources.available,
      content: searchText(shoulderGame, "shoulder goniometry flexion extension standing active range of motion lateral humeral head mid-axillary line lateral epicondyle physiotherapy skills game"),
    },
    {
      title: shoulderRotationGame[0],
      href: localeKey === "en" ? "./shoulder-rotation-goniometry/index.html" : `../shoulder-rotation-goniometry/index.html?lang=${localeKey}`,
      description: shoulderRotationGame[1],
      category: content.resources.available,
      content: searchText(shoulderRotationGame, "shoulder goniometry internal rotation external rotation supine range of motion olecranon perpendicular floor ulna ulnar styloid physiotherapy skills game"),
    },
    {
      title: hipGame[0],
      href: localeKey === "en" ? "./hip-goniometry/index.html" : `../hip-goniometry/index.html?lang=${localeKey}`,
      description: hipGame[1],
      category: content.resources.available,
      content: searchText(hipGame, "hip goniometry flexion extension supine prone range of motion greater trochanter lateral pelvic midline femur lateral epicondyle physiotherapy skills game"),
    },
    {
      title: kneeGame[0],
      href: localeKey === "en" ? "./knee-goniometry/index.html" : `../knee-goniometry/index.html?lang=${localeKey}`,
      description: kneeGame[1],
      category: content.resources.available,
      content: searchText(kneeGame, "knee goniometry flexion prone range of motion lateral femoral epicondyle greater trochanter lateral malleolus physiotherapy skills game"),
    },
    ...(goniometryLab ? [{ title: goniometryLab[0], href: localeKey === "en" ? "./goniometry/index.html" : `../goniometry/index.html?lang=${localeKey}`, description: goniometryLab[1], category: content.resources.available, content: searchText(goniometryLab, "goniometry range of motion elbow ankle shoulder hip knee physiotherapy mini OSPE skills") }] : []),
    ...(cardioLab ? [{ title: cardioLab[0], href: localeKey === "en" ? "./cardiorespiratory/index.html" : "../cardiorespiratory/index.html", description: cardioLab[1], category: content.resources.available, content: searchText(cardioLab, "cardiorespiratory auscultation chest expansion percussion breath sounds physiotherapy skills") }] : []),
    {
      title: typingGame[0],
      href: localeKey === "en" ? "./typing-test/index.html" : `../typing-test/index.html?lang=${localeKey}`,
      description: typingGame[1],
      category: content.resources.available,
      content: searchText(typingGame, "typing speed accuracy words per minute WPM keyboard digital literacy foundation skills health professions vocabulary"),
    },
  ];

  return pageEntries
    .concat(posts.map((post) => ({
      title: titleFor(post, localeKey),
      href: `./posts/${slugify(post)}.html`,
      description: summaryFor(post, localeKey),
      date: post.date.slice(0, 10),
      category: categoryFor(post, locale),
      content: searchText(titleFor(post, localeKey), summaryFor(post, localeKey), articleBodies[localeKey]?.[post.ID] || post.content, writingMetadata[post.ID].contentType, collections.filter(c => writingMetadata[post.ID].collections.includes(c.id)).map(c => c.title)),
    })))
    .concat(collections.map(c => ({title: c.title, href: `./writing.html#collection-${c.id}`, description: c.intro, category: "Writing collection", date: "", content: searchText(c.title, c.intro)})))
    .concat(notes.map((item) => ({
      title: item.content[localeKey].title,
      href: `./notes.html#${item.id}`,
      description: stripHtml(item.content[localeKey].body).slice(0, 190),
      date: "",
      category: notesUi[localeKey].libraryEyebrow,
      content: searchText(item.content[localeKey].eyebrow, item.content[localeKey].title, item.content[localeKey].body),
    })));
};

const portfolioSearchContent = (localeKey, pageKey) => {
  const locale = locales[localeKey];
  const academic = academicPageContent[localeKey];

  if (pageKey === "about") {
    return searchText(
      academic.about.biography,
      academic.about.currentAppointment,
      academic.about.researchInterests,
      academic.about.leadershipService
    );
  }

  if (pageKey === "research") {
    return searchText(
      academic.research.intro,
      academic.research.themes.flatMap((item) => [item.title, item.summary]),
      academic.research.projects.flatMap((item) => [item.title, item.summary])
    );
  }

  if (pageKey === "teaching") {
    return searchText(
      academic.teaching.intro,
      academic.teaching.areas,
      academic.teaching.approaches,
      academic.teaching.curriculum,
      academic.teaching.innovation
    );
  }

  if (pageKey === "contact") {
    return searchText(locale.displayName, academic.profile.appointment, academic.profile.school, academic.profile.institution, profile.institutionalEmail);
  }

  return "";
};

const personStructuredData = `<script type="application/ld+json">
${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": new URL("#person", siteBase).href,
  name: profile.name,
  alternateName: profile.alternateNames,
  givenName: "Tak Wing",
  familyName: "Yu",
  image: new URL("assets/profile-tak-wing-yu-portrait.jpg", siteBase).href,
  url: new URL("about.html", siteBase).href,
  jobTitle: profile.appointment,
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "Saint Francis University",
  },
  knowsAbout: [
    "Physiotherapy education",
    "Health professions education",
    "Artificial intelligence in education",
    "Virtual reality",
    "Clinical reasoning",
    "Simulation-based education",
    "Educational technology",
    "Curriculum development",
    "Educational leadership",
    "Assessment design",
    "Learning design",
    "Movement science",
  ],
  sameAs: sameAsLinks,
}, null, 2)}
</script>`;

const buildIndex = (localeKey) => {
  const locale = locales[localeKey];
  const academic = academicPageContent[localeKey];
  const home = academic.home;
  const profileLinksMarkup = renderProfileLinks("profile-links", localeKey);
  const profileLinksSection = profileLinksMarkup ? `\n        ${profileLinksMarkup}` : "";
  const body = `<article class="home-layout portfolio-layout">
    <section id="hero" class="academic-hero portfolio-hero">
      <div class="hero-copy">
        <p class="eyebrow">${locale.heroEyebrow}</p>
        <h1>${locale.displayName}</h1>
        <h2 class="portfolio-headline">${academic.profile.headline}</h2>
        <p class="portfolio-appointment">${academic.profile.appointment}<br>${academic.profile.school}<br>${academic.profile.institution}</p>
        <p class="hero-lede">${home.heroSummary}</p>
        <div class="hero-actions">
          <a class="primary-link" href="${staticPageHref("about", localeKey, localeKey, false)}">${locale.nav.about}</a>
          <a class="secondary-link" href="${staticPageHref("research", localeKey, localeKey, false)}">${locale.nav.research}</a>
          <a class="secondary-link" href="${staticPageHref("teaching", localeKey, localeKey, false)}">${locale.nav.teaching}</a>
          <a class="secondary-link" href="${staticPageHref("writing", localeKey, localeKey, false)}">${locale.nav.writing}</a>
        </div>
      </div>
      <div class="hero-introduction" aria-label="${locale.profileLabel}">
        <img class="profile-image" src="${rootPrefixFor(localeKey, false)}/assets/profile-tak-wing-yu-portrait.jpg" alt="${academic.profile.portraitAlt}" width="900" height="1200" />
        <div class="introduction-copy">
          <h2>${academic.profile.secondaryHeadline}</h2>
          ${home.biography.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <dl class="site-stats academic-highlights">
            ${home.highlights.map(([label, value]) => `<div><dt>${value}</dt><dd>${label}</dd></div>`).join("")}
          </dl>
        </div>
      </div>
    </section>

    <section id="about" class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${home.profileEyebrow}</p>
        <div>
          <h2>${home.profileTitle}</h2>
          <p>${home.biography[0]}</p>
        </div>
      </div>
      <div class="profile-summary-card">
        ${home.biography.slice(1).map((paragraph) => `<p>${paragraph}</p>`).join("")}
${profileLinksSection}
      </div>
    </section>

    <section id="award" class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${home.recognitionEyebrow}</p>
        <div>
          <h2>${home.recognitionTitle}</h2>
          <p>${home.recognitionIntro}</p>
        </div>
      </div>
      <article class="award-card">
        <span>${home.awardLabel}</span>
        <strong>${home.award.title}</strong>
        <p>${home.award.summary}</p>
      </article>
    </section>

    <section id="writing" class="section-block latest-layout">
      <div class="section-heading">
        <p class="eyebrow">${home.writingEyebrow}</p>
        <div>
          <h2>${home.writingTitle}</h2>
          <p>${home.writingIntro}</p>
        </div>
      </div>
      <div class="latest-feature">
        <article class="lead-article">
          <a class="lead-image-link" href="${postHref(posts[0], localeKey)}">${postImage(posts[0], localeKey, false, "lead-image")}</a>
          <div class="lead-copy">
            <span>${categoryFor(posts[0], locale)}</span>
            <h3><a href="${postHref(posts[0], localeKey)}">${titleFor(posts[0], localeKey)}</a></h3>
            <p>${summaryFor(posts[0], localeKey, 240)}</p>
            <a class="read-more" href="${postHref(posts[0], localeKey)}">${locale.continueReading}</a>
          </div>
        </article>
        <div class="latest-list">
          ${latest.slice(1, 3).map((post) => `<a href="${postHref(post, localeKey)}">${postImage(post, localeKey, false, "latest-image")}<span><time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locale)}</time><strong>${titleFor(post, localeKey)}</strong></span></a>`).join("")}
        </div>
      </div>
      <div class="writing-category-panels" aria-label="${home.writingCategoriesLabel}">
        ${homepageWritingGroups.map((group) => `
          <section class="writing-category-panel" aria-labelledby="writing-category-${group.key}">
            <div class="writing-category-header">
              <span>${locale.categories[group.key]}</span>
              <h3 id="writing-category-${group.key}"><a href="${staticPageHref("writing", localeKey, localeKey, false)}#${group.key}">${group.title[localeKey]}</a></h3>
              <p>${group.description[localeKey]}</p>
            </div>
            <div class="writing-category-list">
              ${groupedPosts[group.key].slice(0, 2).map((post) => `<a class="writing-category-item" href="${postHref(post, localeKey)}"><time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locale)}</time><strong>${titleFor(post, localeKey)}</strong></a>`).join("")}
              <a class="writing-category-item writing-category-link" href="${staticPageHref("writing", localeKey, localeKey, false)}#${group.key}"><strong>${locale.writingArchiveLabel}</strong></a>
            </div>
          </section>
        `.trim()).join("")}
      </div>
    </section>

    <section id="archive" class="section-block">
      <div class="section-heading archive-heading">
        <div><p class="eyebrow">${home.notesEyebrow}</p><h2>${home.notesTitle}</h2></div>
        <p>${home.notesIntro}</p>
      </div>
      <div class="archive-links">
        <a class="secondary-link" href="${notesHrefFor(localeKey, localeKey, false)}">${home.notesAction}</a>
      </div>
    </section>

  </article>`;

  return pageShell({
    localeKey,
    title: locale.siteName,
    descriptionText: locale.description,
    body,
    pageType: "home",
    structuredData: localeKey === "en" ? personStructuredData : "",
  });
};

const buildResearchPage = (localeKey) => {
  const locale = locales[localeKey];
  const content = academicPageContent[localeKey].research;
  const labels = content.labels;
  const profileLinksMarkup = renderProfileLinks("profile-links", localeKey);
  const publishedPublications = publications.filter((item) => item.section === "peer-reviewed");
  const preprints = publications.filter((item) => item.section === "preprint");
  const body = `<article class="portfolio-subpage">
    <section class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${labels.title}</p>
        <div><h1>${labels.title}</h1><p>${content.intro}</p></div>
      </div>
      <div class="focus-grid research-grid">${content.themes.map((item) => `<article class="focus-card education"><strong>${item.title}</strong><small>${item.summary}</small></article>`).join("")}</div>
    </section>
    <section class="section-block split-section">
      <div class="section-heading"><p class="eyebrow">${labels.profilesEyebrow}</p><div><h2>${labels.profilesTitle}</h2><p>${labels.profilesIntro}</p></div></div>
      <div class="scholar-list compact"><article class="publication-card">${profileLinksMarkup || `<p>${labels.noProfiles}</p>`}</article></div>
    </section>
    <section class="section-block">
      <div class="section-heading"><p class="eyebrow">${labels.projectsEyebrow}</p><div><h2>${labels.projectsTitle}</h2><p>${labels.projectsIntro}</p></div></div>
      <div class="scholar-list project-list">${content.projects.map((item) => `<article class="project-card"><span>${item.label}</span><strong>${item.title}</strong><small>${item.summary}</small></article>`).join("")}</div>
    </section>
    <section class="section-block">
      <div class="section-heading"><p class="eyebrow">${labels.publicationsEyebrow}</p><div><h2>${labels.publicationsTitle}</h2><p>${content.publicationsNotice}</p></div></div>
      <div class="scholar-list">
        ${publishedPublications.map((item) => `<article class="publication-card"><span>${publicationStatusLabel(item.status, localeKey)}</span><strong>${item.title}</strong><p class="publication-citation">${formatPublicationCitation(item)}</p><small>${item.summary}</small>${renderPublicationActions(item, localeKey)}</article>`).join("")}
      </div>
    </section>
    <section class="section-block">
      <div class="section-heading"><p class="eyebrow">${labels.preprintsEyebrow}</p><div><h2>${labels.preprintsTitle}</h2><p>${labels.preprintsIntro}</p></div></div>
      <div class="scholar-list">
        ${preprints.map((item) => `<article class="publication-card"><span>${publicationStatusLabel(item.status, localeKey)}</span><strong>${item.title}</strong><p class="publication-citation">${formatPublicationCitation(item)}</p><small>${item.summary}</small>${renderPublicationActions(item, localeKey)}</article>`).join("")}
      </div>
    </section>
  </article>`;
  return pageShell({ localeKey, title: `${labels.title} | ${locale.siteName}`, descriptionText: content.description, body, pageType: "research" });
};

const publicationCitationHtml = item => `${escapeHtml(item.apaAuthors || item.authors)} (${item.year}). ${escapeHtml(trimTrailingStop(item.title))}. <em>${escapeHtml(item.journal)}${item.volume ? ', '+item.volume : ''}</em>${item.issue ? '('+item.issue+')' : ''}${item.pages ? ', '+item.pages : ''}.${item.doi ? (item.url === `https://doi.org/${item.doi}` ? ` <a href="${item.url}">https://doi.org/${item.doi}</a>` : ` https://doi.org/${escapeHtml(item.doi)}`) : ""}`;
const journalPublications = () => publications.filter(p=>p.section==='peer-reviewed').sort((a,b)=>(b.publicationDate || b.year).localeCompare(a.publicationDate || a.year));
const publicationCards = (items,localeKey) => `<div class="scholar-list">${items.map(item=>`<article class="publication-card" lang="en"><p class="eyebrow">${item.section==='peer-reviewed'?'Peer reviewed':'Preprint · Not peer reviewed'}${item.openAccess?' · Open access':''} · ${item.authors.startsWith('Tak Wing Yu')?'First author':'Co-author'}</p><h3>${escapeHtml(item.title)}</h3><p class="publication-citation">${publicationCitationHtml(item)}</p><p lang="${locales[localeKey].lang}">${publicationSummaryFor(item,localeKey)}</p>${renderPublicationActions(item,localeKey)}${item.repositoryTitleStatus==='keywords-pending-correction'?`<p>${pick(localeKey,'Title verified against the deposited manuscript (page 1). The repository metadata currently lists keywords instead of this title; its correction is pending.','標題已對照存檔稿件第一頁核實。儲存庫元數據目前仍以關鍵詞代替標題，尚待更正。','标题已对照存档稿件第一页核实。存储库元数据目前仍以关键词代替标题，尚待更正。')}</p>`:''}${item.journalUrl?`<p><a href="${item.journalUrl}">${item.openAccess?'Read open-access article':'Journal record'}</a></p>`:''}${item.earlierVersion?`<p><a href="${item.earlierVersion}">Earlier version available as a preprint.</a></p>`:''}</article>`).join('')}</div>`;
const conferenceRecords = (localeKey) => conferences.map(c=>{
 const formatMap={'Plenary report-back / synthesis':pick(localeKey,'Plenary report-back / synthesis','全體會議綜合匯報','全体会议综合汇报'),'Oral presentation':pick(localeKey,'Oral presentation','口頭報告','口头报告'),'Poster':pick(localeKey,'Poster','海報報告','海报展示')};
 const roleMap={'Report-back presenter':pick(localeKey,'Tak Wing Yu: Report-back presenter','報告角色：庾德榮（綜合匯報講者）','报告角色：庾德荣（综合汇报讲者）'),'Speaker and Panel Chair':pick(localeKey,'Tak Wing Yu: Speaker and Panel Chair','報告角色：庾德榮（講者及分組主持）','报告角色：庾德荣（讲者及分组主持）'),'Presenting author':pick(localeKey,'Tak Wing Yu: Presenting author','報告作者：庾德榮','报告作者：庾德荣')};
 const when=localeKey==='zh-hant'?(c.dateLabelZhHant||c.year):localeKey==='zh-hans'?(c.dateLabelZhHans||c.year):(c.dateLabel||c.year);
 const abstractPart=/^\d+$/.test(String(c.id))?` · ${pick(localeKey,'Abstract','摘要','摘要')} ${c.id}`:'';
 const locPart=c.location?` · <span lang="en">${escapeHtml(c.location)}</span>`:'';
 const linkPart=c.href?`<p><a href="${escapeHtml(c.href)}">${pick(localeKey,'Read related reflection','閱讀相關反思','阅读相关反思')}</a></p>`:'';
 return `<article class="publication-card" lang="${locales[localeKey].lang}"><h3 lang="en">${escapeHtml(c.title)}</h3><p><span lang="en">${escapeHtml(c.event)}</span> · ${when}${abstractPart}${locPart}</p><p>${formatMap[c.format]||escapeHtml(c.format)} · ${roleMap[c.role]||escapeHtml(c.role)}</p>${linkPart}</article>`;
}).join('');
const buildPublicationsPage = localeKey => {
 const t=(...x)=>pick(localeKey,...x);
 const body=`<article class="portfolio-subpage"><section class="pilot-page-hero"><h1>${t('Publications','學術出版','学术出版')}</h1><p>${t('Formal scholarship, distinct from research projects and public writing.','正式學術成果，與研究項目及公開寫作分開呈現。','正式学术成果，与研究项目及公开写作分开呈现。')}</p></section><section class="section-block"><h2>${t('Peer-reviewed journal articles','經同行評審的期刊論文','经同行评审的期刊论文')}</h2>${publicationCards(journalPublications(),localeKey)}</section>${doctoralResearch(localeKey)}<section class="section-block"><h2>${t('Conference presentations','會議報告','会议报告')}</h2>${conferenceRecords(localeKey)}<p><a href="./media.html#talks">${t('Further verified talks and presentations','其他已核實的演講及報告','其他已核实的演讲及报告')}</a></p></section><section class="section-block"><h2>${t('Other scholarly outputs','其他學術成果','其他学术成果')}</h2>${publications.filter(p=>p.section==='preprint').map(p=>p.doi==='10.35542/osf.io/wnx8b_v1'&&p.titleStatus==='unverified'?`<article class="publication-card"><p class="eyebrow">${t('Preprint · Not peer reviewed','預印本 · 未經同行評審','预印本 · 未经同行评审')}</p><h3>${t('VR in health professions education — EdArXiv preprint record','健康專業教育中的虛擬實境 — EdArXiv 預印本紀錄','健康专业教育中的虚拟现实 — EdArXiv 预印本记录')}</h3><p>${t('Deposited on EdArXiv / OSF (2025; repository metadata lists descriptive keywords rather than a formal manuscript title). Listed separately from the peer-reviewed journal articles above.','已存檔於 EdArXiv / OSF（2025年；儲存庫元數據以描述性關鍵詞而非正式論文標題著錄）。與上列同行評審期刊論文分開列出。','已存档于 EdArXiv / OSF（2025年；存储库元数据以描述性关键词而非正式论文标题著录）。与上列同行评审期刊论文分开列出。')}</p><a href="${p.url}">${t('View repository record','查看儲存庫紀錄','查看存储库记录')}</a></article>`:publicationCards([p],localeKey)).join('')}</section><section class="section-block"><h2>${t('Academic profiles','學術平台','学术平台')}</h2>${profileConnections(profile,localeKey,"publications")}</section></article>`;
 const schema={'@context':'https://schema.org','@graph':journalPublications().map(p=>({'@type':'ScholarlyArticle',headline:p.title,author:p.authors.split(', ').map(name=>({'@type':'Person',name})),datePublished:p.publicationDate || p.year,identifier:p.doi,url:p.journalUrl || p.url,isPartOf:{'@type':'Periodical',name:p.journal},...(p.openAccess?{isAccessibleForFree:true}:{})}))};
 return pageShell({localeKey,title:t('Publications | Tak Wing Yu','學術出版 | 庾德榮','学术出版 | 庾德荣'),descriptionText:t('Journal articles and verified scholarly outputs by Tak Wing Yu.','庾德榮的期刊論文及已核實學術成果。','庾德荣的期刊论文及已核实学术成果。'),pageType:'publications',body,structuredData:`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`});
};

const buildTeachingPage = (localeKey) => {
  const locale = locales[localeKey];
  const content = academicPageContent[localeKey].teaching;
  const positioning = experienceContent[localeKey].positioning;
  const labels = content.labels;
  const body = `<article class="portfolio-subpage">
    <section class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${labels.title}</p>
        <div><h1>${labels.title}</h1><p>${content.intro}</p></div>
      </div>
      <nav class="teaching-section-nav" aria-label="${pick(localeKey,"Teaching page sections","教學頁章節","教学页章节")}"><a href="#teaching-approach">${labels.approachTitle}</a><a href="#teaching-in-practice">${pick(localeKey,"Teaching examples","教學案例","教学案例")}</a><a href="#teaching-curriculum">${labels.curriculumTitle}</a><a href="#educational-development">${pick(localeKey,"Leadership","教育發展","教育发展")}</a></nav>
      ${renderMovementFeature(localeKey, staticPageHref("skills-lab", localeKey, localeKey, false))}
    </section>
    <section class="section-block teaching-pathway-section">
      <div class="section-heading"><p class="eyebrow">${positioning.teachingEyebrow}</p><div><h2>${positioning.teachingTitle}</h2><p>${positioning.teachingIntro}</p></div></div>
      <ol class="practice-pathway">${positioning.teachingSteps.map((step, index) => `<li><span>0${index + 1}</span><strong>${step}</strong></li>`).join("")}</ol>
      <p class="pathway-note">${positioning.teachingClosing}</p>
    </section>
    <section class="section-block split-section" id="teaching-approach">
      <div class="section-heading"><p class="eyebrow">${labels.approachEyebrow}</p><h2>${labels.approachTitle}</h2></div>
      <div class="scholar-list compact"><article class="publication-card">${localeKey === "en" ? teachingContext.approach : ""}<details class="teaching-detail"><summary>${pick(localeKey,"Teaching principles","教學原則","教学原则")}</summary>${renderList(content.approaches)}</details></article></div>
    </section>
    <section class="section-block split-section" id="teaching-curriculum">
      <div class="section-heading"><p class="eyebrow">${labels.curriculumEyebrow}</p><h2>${labels.curriculumTitle}</h2></div>
      <div class="scholar-list compact"><article class="publication-card">${localeKey === "en" ? teachingContext.curriculum : ""}<details class="teaching-detail"><summary>${pick(localeKey,"Curriculum and assessment responsibilities","課程與評核工作","课程与评核工作")}</summary>${renderList(content.curriculum)}</details></article></div>
    </section>
    ${renderLeadership(localeKey)}
    ${renderTeachingPractice(localeKey)}
    <section class="section-block">
      <article class="award-card"><span>${labels.innovation}</span><strong>${labels.innovationTitle}</strong><p>${content.innovation}</p></article>
    </section>
  </article>`;
  return pageShell({ localeKey, title: `${labels.title} | ${locale.siteName}`, descriptionText: content.description, body, pageType: "teaching", extraHead: `<link rel="stylesheet" href="${rootPrefixFor(localeKey, false)}/assets/css/teaching-practice.css?v=20260920" /><link rel="stylesheet" href="${rootPrefixFor(localeKey, false)}/assets/css/movement-feature.css?v=20260918" />`, extraScripts: `<script src="${rootPrefixFor(localeKey, false)}/assets/js/movement-feature.js?v=20261004" defer></script>` });
};

const buildContactPage = (localeKey) => {
  const locale = locales[localeKey];
  const academic = academicPageContent[localeKey];
  const content = academic.contact;
  const profileLinksMarkup = profileConnections(profile,localeKey,"contact");
  const profileLinksSection = profileLinksMarkup ? `
        <article class="publication-card contact-profile-card">
          <span>${content.profiles}</span>
          <p>${content.profilesIntro}</p>
          ${profileLinksMarkup}
        </article>` : "";
  const body = `<article class="portfolio-subpage contact-page">
    <section class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${content.title}</p>
        <div><h1>${content.title}</h1><p>${contactFormCopy[localeKey].intro}</p></div>
      </div>
      <div class="contact-section">
        <figure class="contact-figure">
          <img src="${rootPrefixFor(localeKey, false)}/assets/contact-page-vr-portrait.webp" alt="${content.imageAlt}" width="1078" height="1438" loading="lazy" decoding="async" />
        </figure>
        <div class="contact-details-stack">
          ${renderContactForm(localeKey)}
          <article class="publication-card">
            <span>${content.details}</span>
            <p>${locale.displayName}<br>${academic.profile.appointment}<br>${academic.profile.school}<br>${academic.profile.institution}</p>
            ${renderEmailLinks(localeKey)}
          </article>
${profileLinksSection}
        </div>
      </div>
    </section>
  </article>`;
  return pageShell({ localeKey, title: `${content.title} | ${locale.siteName}`, descriptionText: contactFormCopy[localeKey].intro, body, pageType: "contact",
    extraHead: `<link rel="stylesheet" href="${rootPrefixFor(localeKey, false)}/assets/contact-form.css?v=20260920">`,
    extraScripts: `<script src="${rootPrefixFor(localeKey, false)}/assets/contact-form.js?v=20260920" defer></script>` });
};

const writingStyles = (localeKey, isPost = false) => `<link rel="stylesheet" href="${rootPrefixFor(localeKey, isPost)}/assets/writing-architecture.css?v=20260920-academic">`;
const writingTranslationNotice = () => "";
const renderWritingCollections = localeKey => `<section class="section-block" aria-labelledby="writing-collections-title">
  <div class="section-heading" lang="en"><p class="eyebrow">Connected writing</p><div><h2 id="writing-collections-title">Explore by collection</h2><p>Choose a starting point, then explore the articles behind each theme.</p></div></div>
  <div class="writing-collections-grid">${collections.map(c => {
    const members = posts.filter(p => writingMetadata[p.ID].collections.includes(c.id));
    const start = members.find(p => writingMetadata[p.ID].startHere?.includes(c.id));
    return `<section class="writing-collection-card" id="collection-${c.id}"><h3 lang="en">${escapeHtml(c.title)}</h3><p lang="en">${escapeHtml(c.intro)}</p><p class="writing-start"><span lang="en">Start here</span><a href="${postHref(start,localeKey)}">${titleFor(start,localeKey)}</a></p><details><summary lang="en">All ${members.length} articles in this collection</summary><ol class="writing-collection-list">${members.map(p=>`<li><a href="${postHref(p,localeKey)}">${titleFor(p,localeKey)}</a><small><time datetime="${p.date.slice(0,10)}">${formatDate(p.date,locales[localeKey])}</time> · <span lang="en">${writingMetadata[p.ID].contentType}</span></small></li>`).join('')}</ol></details></section>`;
  }).join('')}</div>
</section>`;
const practiceHref = (link, localeKey) => link.page === 'goniometry'
  ? `${rootPrefixFor(localeKey,true)}/goniometry/index.html${localeKey === 'en' ? '' : `?lang=${localeKey}`}`
  : `${staticPageHref(link.page,localeKey,localeKey,true)}${link.fragment ? `#${link.fragment}` : ''}`;
const renderWritingConnections = (post, localeKey) => {
  const m=writingMetadata[post.ID];
  return `${m.practiceLinks?.length ? `<section class="writing-connection" lang="${locales[localeKey].lang}"><h2>From writing to practice</h2>${m.practiceLinks.map(l=>`<p>${escapeHtml(l.text)}</p><a href="${practiceHref(l,localeKey)}">${escapeHtml(l.title)}</a>`).join('')}</section>` : ''}
  ${m.ideaProgression?.length ? `<section class="writing-connection" lang="${locales[localeKey].lang}"><h2>Where this idea went next</h2>${m.ideaProgression.map(l=>{const target=posts.find(p=>p.ID===l.postId); return `<p>${escapeHtml(l.text)}</p><a href="${postHref(target,localeKey,true)}" lang="${locales[localeKey].lang}">${titleFor(target,localeKey)}</a>`;}).join('')}</section>` : ''}
  ${m.officialSources?.length ? `<section class="writing-official-sources" lang="en"><h2>Official sources</h2><p>Supplementary provenance: this official source is already cited elsewhere in the Writing archive. Its inclusion does not indicate a new policy review.</p><ul>${m.officialSources.map(l=>`<li><a href="${escapeHtml(l.url)}">${escapeHtml(l.title)}</a></li>`).join('')}</ul></section>` : ''}`;
};

const renderReadingList = localeKey => {
  const copy = visitorCopy[localeKey];
  return `<section id="start-here" class="section-block reading-start" aria-labelledby="reading-start-title">
    <div class="section-heading"><h2 id="reading-start-title">${copy.reading}</h2><p>${copy.readingIntro}</p></div>
    <ol>${readingPostIds.map((id, i) => {
      const post = posts.find(item => item.ID === id);
      return `<li><a href="${postHref(post, localeKey)}">${escapeHtml(titleFor(post, localeKey))}</a><p>${copy.readingNotes[i]}</p></li>`;
    }).join("")}</ol>
  </section>`;
};

const buildWritingPage = (localeKey) => {
  const locale = locales[localeKey];
  const writingUi = writingPageContent[localeKey];
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);
  const practicePosts = posts.filter((post) => practiceNotePostIds.has(post.ID));
  const body = `<article class="portfolio-subpage writing-page">
    <section class="pilot-page-hero"><p class="eyebrow">${locale.nav.writing}</p><h1>${writingUi.title}</h1><p>${localeKey === "en" ? "Writing about clinical reasoning, AI, simulation, virtual reality and the practical work of teaching physiotherapy. Explore connected themes, start with a guiding question, or browse the complete archive." : writingUi.intro}</p>${writingTranslationNotice(localeKey)}</section>
    ${renderReadingList(localeKey)}
    <section class="section-block writing-latest-section">
      <div class="section-heading"><p class="eyebrow">${writingUi.latestEyebrow}</p><div><h2>${writingUi.latestTitle}</h2><p>${writingUi.latestIntro}</p></div></div>
      <div class="writing-latest-layout">
        ${writingLeadItem(featuredPost, localeKey)}

      </div>
    </section>
    <section class="section-block writing-recent-section"><h2>${writingUi.recentLabel}</h2><div class="writing-recent-list">${recentPosts.map(post=>writingRecentItem(post,localeKey)).join('')}</div></section>
    ${renderWritingCollections(localeKey)}
    <details class="section-block writing-practice-section writing-disclosure"><summary><h2>${writingUi.practiceTitle}</h2><span>${practicePosts.length} ${writingUi.articlesLabel}</span></summary>
      <p>${writingUi.practiceIntro}</p>
      <div class="practice-notes-grid">${practicePosts.map((post) => writingPracticeItem(post, localeKey)).join("")}</div>
    </details>
    <section class="section-block writing-collection">
      <div class="section-heading"><p class="eyebrow">${writingUi.archiveEyebrow}</p><div><h2>${writingUi.archiveTitle}</h2><p>${writingUi.archiveIntro}</p></div></div>
      <div class="writing-archive-sections">
        ${homepageWritingGroups.map((group) => {
          const archivePosts = groupedPosts[group.key];
          return `<details id="${group.key}" class="writing-group-section writing-disclosure">
            <summary><h3>${group.title[localeKey]}</h3><span>${archivePosts.length} ${writingUi.articlesLabel}</span></summary><p>${writingUi.groupDescriptions[group.key]}</p>
            <div class="writing-compact-grid">${archivePosts.map((post) => writingArchiveItem(post, localeKey)).join("")}</div>
          </details>`;
        }).join("")}
      </div>
    </section>
    <details class="writing-all-articles"><summary lang="en">Complete chronological archive · ${posts.length} articles</summary><ol>${posts.map(p=>`<li><a href="${postHref(p,localeKey)}">${titleFor(p,localeKey)}</a><time datetime="${p.date.slice(0,10)}">${formatDate(p.date,locale)}</time></li>`).join('')}</ol></details>
  </article>`;

  return pageShell({
    localeKey,
    title: `${locale.nav.writing} | ${locale.siteName}`,
    descriptionText: englishPagePlaceholders.writing.description,
    body,
    pageType: "writing",
    pageName: "writing",
    extraHead: writingStyles(localeKey),
  });
};

const researchProjectHref = (project, localeKey, isPost = false) =>
  `${staticPageHref("research", localeKey, localeKey, isPost)}#${project.id}`;

const projectImage = (project, localeKey, className = "pilot-project-image") => {
  // Published teaching photographs provide context, not claims of study outcomes.
  const contextId = { "physiology-vr": 323, "simulation-role-rotation": 324 }[project.id];
  const contextPost = posts.find((post) => post.ID === contextId);
  const image = contextPost ? postImages[contextId] : project.image;
  const alt = contextPost ? postImageAlts[localeKey][contextId] : project.imageAlt;
  const caption = contextPost ? `${postImageCaptions[localeKey][contextId]} <a href="${postHref(contextPost, localeKey)}">${writingPageContent[localeKey].readArticle}</a>` : project.imageNote;
  return `<figure class="${className}"><img src="${rootPrefixFor(localeKey, false)}/assets/post-images/${image}" alt="${alt}" width="1200" height="800" loading="lazy" decoding="async" /><figcaption>${caption}</figcaption></figure>`;
};

const relatedPostIdsByProject = {
  "vr-acupuncture": [175, 181],
  "ai-literacy": [312, 306],
  "reasoning-chatbot": [300, 307],
  "physiology-vr": [341, 175, 200],
  "simulation-role-rotation": [313, 314],
};

const researchRelatedUi = {
  en: { eyebrow: "Connected thinking", title: "Related writing", action: "Read article" },
  "zh-hant": { eyebrow: "延伸思考", title: "相關文章", action: "閱讀文章" },
  "zh-hans": { eyebrow: "延伸思考", title: "相关文章", action: "阅读文章" },
};

const projectStatusLabels = {
  en: {
    "vr-acupuncture": "IMPLEMENTED · EVALUATION ONGOING",
    "ai-literacy": "TEACHING RESOURCE",
    "reasoning-chatbot": "PILOT",
    "physiology-vr": "IMPLEMENTED",
    "simulation-role-rotation": "ONGOING STUDY",
    "ai-ospe-tracking": "PROTOTYPE · IN DEVELOPMENT",
    "badminton-body-tracking": "PROTOTYPE · IN DEVELOPMENT",
  },
  "zh-hant": {
    "vr-acupuncture": "已實施 · 持續評估",
    "ai-literacy": "教學資源",
    "reasoning-chatbot": "試點",
    "physiology-vr": "已實施",
    "simulation-role-rotation": "持續研究",
    "ai-ospe-tracking": "原型 · 發展中",
    "badminton-body-tracking": "原型 · 發展中",
  },
  "zh-hans": {
    "vr-acupuncture": "已实施 · 持续评估",
    "ai-literacy": "教学资源",
    "reasoning-chatbot": "试点",
    "physiology-vr": "已实施",
    "simulation-role-rotation": "持续研究",
    "ai-ospe-tracking": "原型 · 开发中",
    "badminton-body-tracking": "原型 · 开发中",
  },
};

const projectStatusBadge = (project, localeKey) => `<span class="evidence-status">${projectStatusLabels[localeKey][project.id] || projectStatusLabels[localeKey]["vr-acupuncture"]}</span>`;

const projectRelatedWriting = (project, localeKey) => {
  const ui = researchRelatedUi[localeKey];
  const related = (relatedPostIdsByProject[project.id] || []).map((id) => posts.find((post) => post.ID === id)).filter(Boolean);
  if (!related.length) return "";
  return `<section class="project-related-writing" aria-labelledby="related-${project.id}"><div><p class="eyebrow">${ui.eyebrow}</p><h3 id="related-${project.id}">${ui.title}</h3></div><div>${related.map((post) => `<a href="${postHref(post, localeKey)}">${postImage(post, localeKey, false, "project-related-image")}<span><time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locales[localeKey])}</time><strong>${titleFor(post, localeKey)}</strong><small>${ui.action}</small></span></a>`).join("")}</div></section>`;
};

const homeLabContent = {
  en: {
    eyebrow: "Explore the lab",
    title: "Choose a question to follow",
    intro: "Select a thread to see the educational question behind the technology.",
    questionLabel: "Current question",
    topics: [
      ["AI", "How can AI make reasoning visible without becoming a shortcut?", "I examine prompts, verification, disclosure, and the evidence students must still produce themselves.", "research", "ai-literacy", "Explore AI work"],
      ["Virtual reality", "When does immersion genuinely improve learning?", "I look beyond novelty to curriculum fit, learner preparation, accessibility, feedback, and assessment.", "research", "vr-acupuncture", "Explore VR work"],
      ["Clinical reasoning", "How can students show the thinking behind a safe decision?", "I design cases and conversational tools that reveal judgement, uncertainty, safety screening, and professional accountability.", "research", "reasoning-chatbot", "Explore reasoning work"],
      ["Learning design", "What should technology change, and what must remain human?", "I use constructive alignment to decide where technology adds value and where dialogue, practice, and teacher judgement matter most.", "teaching", "", "Explore my teaching"],
    ],
  },
  "zh-hant": {
    eyebrow: "探索學術實驗室",
    title: "選擇一個你想追蹤的問題",
    intro: "選擇一項主題，了解科技背後真正要處理的教育問題。",
    questionLabel: "目前的問題",
    topics: [
      ["人工智能", "人工智能如何讓推理過程變得可見，而不會成為捷徑？", "我關注提示設計、核實、披露，以及學生仍須親自提供的學習證據。", "research", "ai-literacy", "探索人工智能研究"],
      ["虛擬實境", "沉浸式學習在甚麼情況下才能真正改善學習？", "我不只考慮新鮮感，亦會檢視課程配合、學習者準備、無障礙使用、回饋與評估。", "research", "vr-acupuncture", "探索虛擬實境研究"],
      ["臨床推理", "學生如何展示安全決定背後的思考？", "我設計個案與對話工具，讓判斷、不確定性、安全篩查及專業問責變得可見。", "research", "reasoning-chatbot", "探索臨床推理研究"],
      ["學習設計", "科技應該改變甚麼，又有哪些部分必須保留人本元素？", "我運用建構性配合，判斷科技在哪裏能增值，以及對話、實踐與教師判斷在哪裏最為重要。", "teaching", "", "探索我的教學"],
    ],
  },
  "zh-hans": {
    eyebrow: "探索学术实验室",
    title: "选择一个你想追踪的问题",
    intro: "选择一项主题，了解科技背后真正要处理的教育问题。",
    questionLabel: "目前的问题",
    topics: [
      ["人工智能", "人工智能如何让推理过程变得可见，而不会成为捷径？", "我关注提示设计、核实、披露，以及学生仍须亲自提供的学习证据。", "research", "ai-literacy", "探索人工智能研究"],
      ["虚拟现实", "沉浸式学习在什么情况下才能真正改善学习？", "我不只考虑新鲜感，也会检视课程配合、学习者准备、无障碍使用、反馈与评估。", "research", "vr-acupuncture", "探索虚拟现实研究"],
      ["临床推理", "学生如何展示安全决定背后的思考？", "我设计案例与对话工具，让判断、不确定性、安全筛查及专业问责变得可见。", "research", "reasoning-chatbot", "探索临床推理研究"],
      ["学习设计", "科技应该改变什么，又有哪些部分必须保留以人为本的元素？", "我运用建构性配合，判断科技在哪里能增值，以及对话、实践与教师判断在哪里最为重要。", "teaching", "", "探索我的教学"],
    ],
  },
};

const renderHomeLab = (localeKey) => {
  const lab = homeLabContent[localeKey];
  const topicClasses = ["ai", "vr", "reasoning", "design"];
  const topicHref = (page, anchor) => `${staticPageHref(page, localeKey, localeKey, false)}${anchor ? `#${anchor}` : ""}`;
  return `<section class="section-block home-lab-explorer" data-home-lab>
    <div class="section-heading"><p class="eyebrow">${lab.eyebrow}</p><div><h2>${lab.title}</h2><p>${lab.intro}</p></div></div>
    <div class="home-lab-shell">
      <div class="home-lab-tabs" role="tablist" aria-label="${lab.title}">${lab.topics.map(([label], index) => `<button class="home-lab-tab topic-${topicClasses[index]}" id="home-lab-tab-${index}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="home-lab-panel-${index}" tabindex="${index === 0 ? 0 : -1}"><span>0${index + 1}</span>${label}</button>`).join("")}</div>
      <div class="home-lab-panels">${lab.topics.map(([label, question, copy, page, anchor, action], index) => `<article class="home-lab-panel topic-${topicClasses[index]}" id="home-lab-panel-${index}" role="tabpanel" aria-labelledby="home-lab-tab-${index}"${index === 0 ? "" : " hidden"}><span class="home-lab-number" aria-hidden="true">0${index + 1}</span><div><p class="eyebrow">${lab.questionLabel} · ${label}</p><h3>${question}</h3><p>${copy}</p><a class="secondary-link" href="${topicHref(page, anchor)}">${action}</a></div></article>`).join("")}</div>
    </div>
  </section>`;
};

const renderFlagshipWork = (localeKey) => {
  const home = experienceContent[localeKey].home;
  const pageAnchorHref = (page, anchor = "") => `${staticPageHref(page, localeKey, localeKey, false)}${anchor ? `#${anchor}` : ""}`;
  return `<section class="section-block flagship-work" data-reveal>
    <div class="section-heading"><p class="eyebrow">${home.flagshipEyebrow}</p><div><h2>${home.flagshipTitle}</h2><p>${home.flagshipIntro}</p></div></div>
    <div class="flagship-grid">${home.flagships.map(([title, problem, approach, pathway, status, page, anchor, action], index) => `<article class="flagship-card flagship-${index + 1}">
      <header><span>0${index + 1}</span><span class="evidence-status">${status}</span></header>
      <h3>${title}</h3>
      <dl>
        <div><dt>${home.flagshipLabels.problem}</dt><dd>${problem}</dd></div>
        <div><dt>${home.flagshipLabels.approach}</dt><dd>${approach}</dd></div>
        <div><dt>${home.flagshipLabels.pathway}</dt><dd class="flagship-pathway">${pathway}</dd></div>
      </dl>
      <a class="secondary-link" href="${pageAnchorHref(page, anchor)}">${action}</a>
    </article>`).join("")}</div>
  </section>
  <section class="learning-connection" data-reveal>
    <div><p class="eyebrow">${home.connectionEyebrow}</p><h2>${home.connectionTitle}</h2><p>${home.connectionIntro}</p></div>
    <ol>${home.connectionSteps.map(([title, text]) => `<li><strong>${title}</strong><span>${text}</span></li>`).join("")}</ol>
    <p class="connection-closing">${home.connectionClosing}</p>
  </section>`;
};

const renderVisitorPaths = localeKey => {
  const copy = visitorCopy[localeKey];
  const destinations = [["./skills-lab.html"], ["./teaching.html", "./writing.html#start-here"], ["./research.html#case-studies", "./contact.html"]];
  return `<nav class="section-block visitor-paths" aria-labelledby="visitor-paths-title">
    <div class="section-heading"><h2 id="visitor-paths-title">${copy.start}</h2></div>
    <div class="visitor-grid">${copy.paths.map(([title, description, ...links], i) => `<section class="publication-card">
      <h3>${title}</h3><p>${description}</p><div class="visitor-links">${links.map((label, j) => `<a href="${destinations[i][j]}">${label}</a>`).join("")}</div>
    </section>`).join("")}</div>
  </nav>`;
};

const buildMergedIndex = (localeKey) => {
  const locale = locales[localeKey];
  const content = experienceContent[localeKey];
  const home = content.home;
  const projects = content.projectsData.filter((project) => ["vr-acupuncture", "reasoning-chatbot", "simulation-role-rotation"].includes(project.id));
  const pageAnchorHref = (page, anchor = "") => `${staticPageHref(page, localeKey, localeKey, false)}${anchor ? `#${anchor}` : ""}`;
  const impactHref = ([, , page, reference]) => {
    if (page === "writing") {
      const post = posts.find((item) => slugify(item) === reference);
      return post ? postHref(post, localeKey) : staticPageHref("writing", localeKey, localeKey, false);
    }
    return pageAnchorHref(page, reference);
  };
  const body = `<article class="pilot-home">
    <section class="pilot-hero" data-reveal>
      <div class="pilot-hero-copy">
        <p class="eyebrow">${home.eyebrow}</p>
        <h1 class="pilot-name">${home.name}</h1>
        <p class="pilot-role">${home.role}</p>
        <p class="pilot-affiliation">${pick(localeKey,"Saint Francis University, Hong Kong","香港聖方濟各大學","香港圣方济各大学")}</p>

        <h2 class="pilot-title">${pick(localeKey,"Better learning through AI, VR and simulation.","用人工智能、虛擬實境和模擬教學改善學習。","用人工智能、虚拟现实和模拟教学改善学习。")}</h2>
        <p class="pilot-lede">${home.lede}</p>
        <div class="hero-actions hero-actions-primary"><a class="primary-link" href="./research.html">${pick(localeKey,'Explore research','探索研究','探索研究')}</a><a class="secondary-link" href="./writing.html">${pick(localeKey,'Read my writing','閱讀文章','阅读文章')}</a></div>
        <div class="hero-text-links">
          <a href="${staticPageHref("about", localeKey, localeKey, false)}">${home.actions[2]}</a>
          <a href="${staticPageHref("publications", localeKey, localeKey, false)}">${pick(localeKey,"Publications","學術出版","学术出版")}</a>
        </div>
      </div>
      <figure class="pilot-hero-portrait">
        <img src="${rootPrefixFor(localeKey, false)}/assets/profile-tak-wing-yu-portrait.jpg" alt="${academicPageContent[localeKey].profile.portraitAlt}" width="900" height="1200" fetchpriority="high" decoding="async" />
        <figcaption><strong>${locale.displayName}</strong><span>${academicPageContent[localeKey].profile.appointment}</span></figcaption>
      </figure>
    </section>


    ${renderVisitorPaths(localeKey)}
    <section id="featured-work" class="section-block home-featured-work" data-reveal>
      <div class="section-heading"><p class="eyebrow">${home.projectsEyebrow}</p><div><h2>${pick(localeKey,"Selected projects","精選項目","精选项目")}</h2><p>${pick(localeKey,"Research and learning design in practice.","研究與學習設計的實踐。","研究与学习设计的实践。")}</p></div></div>
      <div class="pilot-project-grid">${projects.map((project) => `<article class="pilot-project-card"><a class="project-card-image" href="${researchProjectHref(project, localeKey)}"><img src="${rootPrefixFor(localeKey, false)}/assets/post-images/${project.image}" alt="${project.imageAlt}" width="1200" height="800" loading="lazy" decoding="async" /></a><div>${projectStatusBadge(project, localeKey)}<h3>${project.title}</h3><p class="project-summary">${project.design}</p><a class="secondary-link" href="${researchProjectHref(project, localeKey)}">${home.projectLabels.action}</a></div></article>`).join("")}</div>
    </section>

    <section class="section-block"><h2>${pick(localeKey,'Recent publications','近期出版','近期出版')}</h2><ul class="selected-output-list">${journalPublications().slice(0,3).map(p=>`<li><span>${p.year}</span> <a href="${p.journalUrl||p.url}" lang="en">${escapeHtml(p.title)}</a><small lang="en">${escapeHtml(p.journal)}</small></li>`).join('')}</ul><p><a class="secondary-link" href="./publications.html">${pick(localeKey,'All publications','全部出版','全部出版')}</a></p></section>
    <section class="section-block"><h2>${pick(localeKey,'Teaching','教學','教学')}</h2><p>${pick(localeKey,'Learning design before technology: curriculum alignment, assessment and support for clinical reasoning.','先有學習設計，再選科技：課程對齊、評核與臨床推理支援。','先有学习设计，再选科技：课程对齐、评核与临床推理支持。')}</p><a class="secondary-link" href="./teaching.html">${pick(localeKey,'Explore teaching','探索教學','探索教学')}</a></section>
    <section class="section-block home-writing" data-reveal>
      <div class="section-heading"><p class="eyebrow">${home.writingEyebrow}</p><div><h2>${home.writingTitle}</h2><p>${home.writingIntro}</p></div></div>
      <div class="home-writing-grid">${posts.slice(0, 3).map((post) => `<article><a class="home-writing-image" href="${postHref(post, localeKey)}">${postImage(post, localeKey, false, "latest-image")}</a><div>${writingMeta(post, localeKey, false)}<h3><a href="${postHref(post, localeKey)}">${titleFor(post, localeKey)}</a></h3><p>${summaryFor(post, localeKey, 180)}</p><a class="secondary-link" href="${postHref(post, localeKey)}">${home.writingAction}</a></div></article>`).join("")}</div>
      <p class="section-action"><a class="secondary-link" href="${staticPageHref("writing", localeKey, localeKey, false)}">${home.writingAll}</a></p>
    </section>

    <section class="home-collaboration" data-reveal>
      <div><p class="eyebrow">${home.collaborateEyebrow}</p><h2>${home.collaborateTitle}</h2><p>${home.collaborateIntro}</p><ul>${home.collaborationThemes.map((item) => `<li>${item}</li>`).join("")}</ul></div>
      <aside>${home.collaborationActions.map((label) => `<a href="${staticPageHref("contact", localeKey, localeKey, false)}?subject=${encodeURIComponent(label)}#contact-form"><span>${label}</span><b aria-hidden="true">→</b></a>`).join("")}<a class="collaboration-page-link" href="${staticPageHref("collaborate", localeKey, localeKey, false)}">${content.nav.collaborate}</a></aside>
    </section>
  </article>`;
  return pageShell({
    localeKey,
    title: localeKey === "en" ? "Tak Wing Yu (Tommy) | Physiotherapy Educator & Researcher" : locale.siteName,
    descriptionText: localeKey === "en" ? "Tak Wing Yu (Tommy; Yu Tak Wing) is a physiotherapy educator and researcher at Saint Francis University, Hong Kong, working with AI, VR and simulation." : home.identity,
    body,
    pageType: "home",
    structuredData: localeKey === "en" ? personStructuredData : "",
  });
};

const buildMergedAboutPage = (localeKey) => {
  const locale = locales[localeKey];
  const content = experienceContent[localeKey];
  const story = content.story;
  const academic = academicPageContent[localeKey];
  const about = academic.about;
  const identityBanner = localeKey === "en" ? `<figure class="about-identity-banner">
      <img src="${rootPrefixFor(localeKey, false)}/assets/tak-wing-academic-banner.jpg" alt="Tak Wing Yu, Senior Lecturer, with a Hong Kong skyline and visual references to artificial intelligence, virtual reality, simulation, and clinical reasoning." width="2508" height="627" loading="eager" fetchpriority="high" decoding="async" />
    </figure>` : "";
  const body = `<article class="portfolio-subpage pilot-story-page">
    <section class="pilot-page-hero"><p class="eyebrow">${story.eyebrow}</p><h1>${story.title}</h1>${localeKey === "en" ? `<p>${profile.nameIntroduction}</p>` : ""}<p>${story.intro}</p></section>${identityBanner ? `
    ${identityBanner}` : ""}
    <p class="academic-contact"><a href="mailto:twyu@sfu.edu.hk">twyu@sfu.edu.hk</a></p><section class="section-block" id="academic-profiles"><h2>${portfolioUi[localeKey].profiles}</h2>${profileConnections(profile,localeKey,"about")}</section>
    <section class="story-timeline">${story.chapters.map(([title, text], index) => `<article><span>0${index + 1}</span><div><h2>${title}</h2><p>${text}</p></div></article>`).join("")}</section>
    <section class="pilot-philosophy"><p class="eyebrow">${story.philosophyTitle}</p><blockquote>${story.philosophy}</blockquote></section>
    <section class="section-block"><div class="pilot-principles">${story.principles.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></section>
    <section class="section-block merged-about-profile">
      <figure><img src="${rootPrefixFor(localeKey, false)}/assets/profile-tak-wing-yu-portrait.jpg" alt="${academic.profile.portraitAlt}" width="900" height="1200" loading="lazy" decoding="async" /></figure>
      <div class="about-profile-copy"><img class="about-secondary-portrait" src="${rootPrefixFor(localeKey, false)}/assets/about-tak-wing-yu-illustration.webp" alt="${localeKey === "en" ? "Chibi-style portrait of Tak Wing Yu smiling and waving in a grey blazer." : localeKey === "zh-hant" ? "庾德榮穿着灰色西裝外套、微笑揮手的 Q 版肖像。" : "庾德荣穿着灰色西装外套、微笑挥手的 Q 版肖像。"}" width="1024" height="1024" loading="lazy" decoding="async" />
        <p class="eyebrow">${about.labels.profile}</p>
        <h2>${about.labels.appointment}</h2>
        <p>${pick(localeKey,"Senior Lecturer in Physiotherapy at Saint Francis University, Hong Kong.","香港聖方濟各大學物理治療高級講師。","香港圣方济各大学物理治疗高级讲师。")}</p>
        <p>${pick(localeKey,"My work brings together teaching, clinical reasoning, simulation and educational research.","我的工作結合教學、臨床推理、模擬教學及教育研究。","我的工作结合教学、临床推理、模拟教学及教育研究。")}</p>
        <article class="award-card"><span>${about.labels.award}</span><strong>${academic.home.award.title}</strong><p>${academic.home.award.summary}</p></article>
      </div>
    </section>
  </article>`;
  return pageShell({ localeKey, title: localeKey === "en" ? "About Tak Wing Yu (Tommy) | Physiotherapy Education" : `${content.nav.about} | ${locale.siteName}`, descriptionText: localeKey === "en" ? `${profile.nameIntroduction} Physiotherapy educator and researcher at Saint Francis University, Hong Kong.` : story.intro, body, pageType: "about", structuredData: personStructuredData });
};

const buildMergedResearchPage = (localeKey) => {
  const locale = locales[localeKey];
  const experience = experienceContent[localeKey];
  const content = experience.projects;
  const labels = academicPageContent[localeKey].research.labels;
  const positioning = experience.positioning;
  const home = experience.home;
  const publishedPublications = publications.filter((item) => item.section === "peer-reviewed");
  const preprints = publications.filter((item) => item.section === "preprint");
  const body = `<article class="portfolio-subpage pilot-projects-page">
    <section class="pilot-page-hero"><p class="eyebrow">${experience.nav.research}</p><h1>${experience.nav.research}</h1><p>${academicPageContent[localeKey].research.intro}</p></section>
    ${renderImplementation(localeKey)}
    <section class="section-block research-positioning">
      <div class="section-heading"><p class="eyebrow">${positioning.researchEyebrow}</p><div><h2>${positioning.researchTitle}</h2><p>${positioning.researchIntro}</p></div></div>
      <details class="research-approach-detail"><summary>${pick(localeKey,"AI and VR learning design","人工智能與虛擬實境學習設計","人工智能与虚拟现实学习设计")}</summary><article class="thinking-partner-card"><div><h3>${positioning.aiTitle}</h3><p>${positioning.aiText}</p></div><ol class="reasoning-sequence">${positioning.aiSequence.map((step) => `<li>${step}</li>`).join("")}</ol></article>
      <article class="vrilo-pathway"><header><p class="eyebrow">${positioning.vriloEyebrow}</p><h3>${positioning.vriloTitle}</h3><p>${positioning.vriloIntro}</p></header><ol>${positioning.vriloStages.map((stage, index) => `<li><span>0${index + 1}</span><strong>${stage}</strong></li>`).join("")}</ol></article></details>
    </section>
    <figure class="research-context">
      <img src="${rootPrefixFor(localeKey, false)}/assets/post-images/when-teaching-becomes-boring.webp" alt="${postImageAlts[localeKey][330]}" width="1200" height="800" loading="lazy" decoding="async" />
      <figcaption>${postImageCaptions[localeKey][330]} <a href="${postHref(posts.find((post) => post.ID === 330), localeKey)}">${writingPageContent[localeKey].readArticle}</a></figcaption>
    </figure>
    ${profileConnections(profile,localeKey,"research")}
    <p><a class="secondary-link" href="./simulation-debrief-guide.html">${pick(localeKey,'Use the simulation debrief worksheet','使用模擬教學反思工作紙','使用模拟教学反思工作纸')}</a></p>
    <section id="case-studies" class="section-block"><h2>${pick(localeKey,"Projects and evidence","項目與證據","项目与证据")}</h2><p>${pick(localeKey,"Browse each project’s purpose and status. Open its evidence and design details for the full account.","先了解各項目的目的與進展，再展開證據及設計細節。","先了解各项目的目的与进展，再展开证据及设计细节。")}</p></section>
    <nav class="project-index" aria-label="${content.title}">${experience.projectsData.map((project) => `<a href="#${project.id}"><span>${project.number}</span>${project.title}</a>`).join("")}</nav>
    <div class="project-case-studies">${experience.projectsData.map((project) => `<section id="${project.id}" class="project-case-study">
      <header><span>${project.number}</span><div><p class="eyebrow">${content.eyebrow}</p>${projectStatusBadge(project, localeKey)}<h2>${project.title}</h2><p>${project.strapline}</p></div></header>
      <details class="project-detail"><summary>${pick(localeKey,"Evidence and design details","證據與設計細節","证据与设计细节")}</summary>
      ${projectImage(project, localeKey)}
      ${projectEvidence(project,localeKey)}
      <div class="project-evidence-grid">
        <article><span>${content.labels.problem}</span><p>${project.problem}</p></article>
        <article><span>${content.labels.design}</span><p>${project.design}</p></article>
        <article><span>${content.labels.learning}</span><p>${project.learning}</p></article>
        <article><span>${content.labels.status}</span><p>${project.status}</p></article>
      </div>
      <aside><span>${content.labels.next}</span><strong>${project.next}</strong></aside>
      ${projectRelatedWriting(project, localeKey)}
      ${localeKey === "en" && ["reasoning-chatbot","simulation-role-rotation","vr-acupuncture"].includes(project.id) ? `<p lang="en"><a class="secondary-link" href="./teaching.html#${project.id === "simulation-role-rotation" ? "simulation-learning" : project.id === "vr-acupuncture" ? "technology-learning" : "movement-assessment"}">Explore the related teaching design</a></p>` : ""}
      </details>
    </section>`).join("")}</div>
    <section id="publications" class="section-block"><h2>${pick(localeKey,'Research outputs','研究成果','研究成果')}</h2><p><a class="primary-link" href="./publications.html">${pick(localeKey,'View publications and scholarly outputs','查看出版與學術成果','查看出版与学术成果')}</a></p></section>
  </article>`;
  return pageShell({ localeKey, title: `${experience.nav.research} | ${locale.siteName}`, descriptionText: content.intro, body, pageType: "research" });
};

const buildMergedResourcesPage = (localeKey) => {
  const locale = locales[localeKey];
  const pilot = experienceContent[localeKey];
  const resources = pilot.resources;
  const groupUi = {
    en: {
      purpose: "Purpose", audience: "Learner or audience", practice: "What it practises",
      groups: [
        ["clinical-skills", "Clinical skills practice", "Choose a focused skills laboratory, then select the activity you want to practise."],
        ["clinical-reasoning", "Clinical reasoning", "Activities that make safety checks, evidence use, uncertainty, and professional judgement visible."],
        ["ai-literacy", "AI and digital literacy", "Short activities for responsible AI use and practical digital fluency."],
        ["integrated", "AI + VR + simulation", "Interactive experiences that connect emerging technologies with learning design and practice readiness."],
        ["library", "Academic library", "Connected notes and reflective writing that document the thinking behind the work."],
      ],
      audiences: { skills: "Physiotherapy learners", cardio: "Physiotherapy learners", reasoning: "Health professions learners and educators", ai: "Students and educators using generative AI", digital: "Students developing practical digital fluency", integrated: "Health professions learners and educators", library: "Educators, researchers, and students" },
      practices: { skills: "Anatomical landmark identification and accurate goniometer placement", cardio: "Auscultation placement, chest expansion measurement, percussion-site selection, and breath-sound identification", reasoning: "Red-flag recognition, verification, and defensible clinical decisions", ai: "Verification, privacy, bias awareness, disclosure, and accountability", digital: "Keyboard fluency, speed, accuracy, and focused digital interaction", integrated: "Connecting educational purpose, technology choice, and clinical readiness", library: "Reflection, synthesis, and links between teaching, research, and practice" },
      educatorTitle: "Educator resources", educatorIntro: "Developing tools for planning clinical-reasoning activities, responsible AI tasks, and sustainable VR implementation.",
    },
    "zh-hant": {
      purpose: "目的", audience: "學習者或對象", practice: "練習重點",
      groups: [["clinical-skills", "臨床技能練習", "選擇一個技能實驗室，再挑選你想練習的活動。"], ["clinical-reasoning", "臨床推理", "讓安全篩查、證據運用、不確定性及專業判斷變得可見的活動。"], ["ai-literacy", "人工智能與數碼素養", "培養負責任使用人工智能及實用數碼流暢度的短篇活動。"], ["integrated", "人工智能 + 虛擬實境 + 模擬", "把新興科技與學習設計及實踐準備連結起來的互動體驗。"], ["library", "學術資料庫", "記錄工作背後思考的連結筆記及反思文章。"]],
      audiences: { skills: "物理治療學習者", reasoning: "健康專業學習者及教育工作者", ai: "使用生成式人工智能的學生及教育工作者", digital: "發展實用數碼流暢度的學生", integrated: "健康專業學習者及教育工作者", library: "教育工作者、研究人員及學生" },
      practices: { skills: "辨認解剖標誌及準確放置量角器", reasoning: "辨認紅旗、核實資料及作出可論證的臨床決定", ai: "核實、私隱、偏見意識、披露及問責", digital: "鍵盤流暢度、速度、準確率及專注的數碼互動", integrated: "連結教育目的、科技選擇及實踐準備", library: "反思、整合，以及連結教學、研究與實務" },
      educatorTitle: "教育工作者資源", educatorIntro: "用於規劃臨床推理活動、負責任人工智能任務及可持續虛擬實境實施的發展中工具。",
    },
    "zh-hans": {
      purpose: "目的", audience: "学习者或对象", practice: "练习重点",
      groups: [["clinical-skills", "临床技能练习", "选择一个技能实验室，再挑选你想练习的活动。"], ["clinical-reasoning", "临床推理", "让安全筛查、证据运用、不确定性及专业判断变得可见的活动。"], ["ai-literacy", "人工智能与数字素养", "培养负责任使用人工智能及实用数字流畅度的短篇活动。"], ["integrated", "人工智能 + 虚拟现实 + 模拟", "把新兴技术与学习设计及实践准备连接起来的互动体验。"], ["library", "学术资料库", "记录工作背后思考的关联笔记及反思文章。"]],
      audiences: { skills: "物理治疗学习者", reasoning: "健康专业学习者及教育工作者", ai: "使用生成式人工智能的学生及教育工作者", digital: "发展实用数字流畅度的学生", integrated: "健康专业学习者及教育工作者", library: "教育工作者、研究人员及学生" },
      practices: { skills: "辨认解剖标志及准确放置量角器", reasoning: "辨认红旗、核实资料及作出可论证的临床决策", ai: "核实、隐私、偏见意识、披露及问责", digital: "键盘流畅度、速度、准确率及专注的数字互动", integrated: "连接教育目的、技术选择及实践准备", library: "反思、整合，以及连接教学、研究与实践" },
      educatorTitle: "教育工作者资源", educatorIntro: "用于规划临床推理活动、负责任人工智能任务及可持续虚拟现实实施的开发中工具。",
    },
  }[localeKey];
  const prefix = rootPrefixFor(localeKey, false);
  const resourceHref = (href) => {
    if (href === "notes.html") return notesHrefFor(localeKey, localeKey, false);
    if (href === "writing.html") return staticPageHref("writing", localeKey, localeKey, false);
    if (href === "ai-literacy-check.html") return staticPageHref("ai-literacy-check", localeKey, localeKey, false);
    if (href === "reasoning-runner.html") return staticPageHref("reasoning-runner", localeKey, localeKey, false);
    if (href === "clinical-readiness-lab.html") return staticPageHref("clinical-readiness-lab", localeKey, localeKey, false);
    if (href === "goniometry") return localeKey === "en" ? `${prefix}/goniometry/index.html` : `${prefix}/goniometry/index.html?lang=${localeKey}`;
    if (href === "elbow-goniometry") return localeKey === "en" ? `${prefix}/elbow-goniometry/index.html` : `${prefix}/elbow-goniometry/index.html?lang=${localeKey}`;
    if (href === "ankle-goniometry") return localeKey === "en" ? `${prefix}/ankle-goniometry/index.html` : `${prefix}/ankle-goniometry/index.html?lang=${localeKey}`;
    if (href === "shoulder-goniometry") return localeKey === "en" ? `${prefix}/shoulder-goniometry/index.html` : `${prefix}/shoulder-goniometry/index.html?lang=${localeKey}`;
    if (href === "shoulder-rotation-goniometry") return localeKey === "en" ? `${prefix}/shoulder-rotation-goniometry/index.html` : `${prefix}/shoulder-rotation-goniometry/index.html?lang=${localeKey}`;
    if (href === "hip-goniometry") return localeKey === "en" ? `${prefix}/hip-goniometry/index.html` : `${prefix}/hip-goniometry/index.html?lang=${localeKey}`;
    if (href === "knee-goniometry") return localeKey === "en" ? `${prefix}/knee-goniometry/index.html` : `${prefix}/knee-goniometry/index.html?lang=${localeKey}`;
    if (href === "cardiorespiratory") return `${prefix}/cardiorespiratory/index.html`;
    if (href === "typing-test") return localeKey === "en" ? `${prefix}/typing-test/index.html` : `${prefix}/typing-test/index.html?lang=${localeKey}`;
    return `${prefix}/${href}`;
  };
  const groupFor = (href) => String(href).includes("goniometry") ? ["clinical-skills", "skills"]
    : href === "cardiorespiratory" ? ["clinical-skills", "cardio"]
    : href === "reasoning-runner.html" ? ["clinical-reasoning", "reasoning"]
      : href === "ai-literacy-check.html" ? ["ai-literacy", "ai"]
        : href === "typing-test" ? ["ai-literacy", "digital"]
        : href === "clinical-readiness-lab.html" ? ["integrated", "integrated"]
          : ["library", "library"];
  const groupedItems = Object.fromEntries(groupUi.groups.map(([id]) => [id, []]));
  const individualGoniometryGames = new Set(["elbow-goniometry", "ankle-goniometry", "shoulder-goniometry", "shoulder-rotation-goniometry", "hip-goniometry", "knee-goniometry"]);
  resources.items
    .filter((item) => !individualGoniometryGames.has(item[2]))
    .forEach((item) => groupedItems[groupFor(item[2])[0]].push(item));
  const resourceCards = (items) => items.map(([title, text, href]) => `<article><h3><a href="${resourceHref(href)}">${title}</a></h3><p>${text}</p></article>`).join("");

  const studentAccess = {
    en: ["Have an account?", "Log in here", "Access the Student Skills Lab and track your practice progress."],
    "zh-hant": ["已有帳戶？", "按此登入", "進入學生技能實驗室，記錄你的練習進度。"],
    "zh-hans": ["已有账户？", "点击登录", "进入学生技能实验室，记录你的练习进度。"],
  }[localeKey];
  const body = `<article class="portfolio-subpage pilot-resources-page">
    <section class="pilot-page-hero"><p class="eyebrow">${resources.eyebrow}</p><h1>${resources.title}</h1><p>${resources.intro}</p><p class="student-access"><strong>${studentAccess[0]}</strong> <a class="secondary-link" href="${prefix}/student/login/">${studentAccess[1]}</a><br><span>${studentAccess[2]}</span></p></section>
    <p class="skills-lab-entry"><a class="secondary-link" href="${staticPageHref("skills-lab", localeKey, localeKey, false)}">${portfolioUi[localeKey].explore}</a> — ${portfolioUi[localeKey].browse}</p>
    ${renderEducatorResources(localeKey)}
    <nav class="resource-category-index" aria-label="${pick(localeKey,"Available resources","可用資源","可用资源")}"><h2>${pick(localeKey,"Browse available resources","瀏覽可用資源","浏览可用资源")}</h2><ul>${groupUi.groups.map(([id,title],index)=>`<li><a href="#${index===0?"goniometry":id==="integrated"?"interactive-tools":id}">${title}</a></li>`).join("")}</ul></nav>
    <section class="section-block resource-catalogue"><h2>${portfolioUi[localeKey].existing}</h2>
    ${groupUi.groups.map(([id, title, intro], index) => `<section id="${index === 0 ? "goniometry" : id === "integrated" ? "interactive-tools" : id}" class="section-block resource-group"><div class="section-heading"><div><p class="eyebrow">${resources.available}</p><h2>${title}</h2></div><p>${intro}</p></div><div class="resource-grid">${resourceCards(groupedItems[id])}</div></section>`).join("")}
    </section>
    <section class="design-prompt"><p class="eyebrow">${resources.promptTitle}</p><blockquote>${resources.prompt}</blockquote></section>
  </article>`;
  return pageShell({ localeKey, title: `${resources.title} | ${locale.siteName}`, descriptionText: resources.intro, body, pageType: "resources" });
};

const buildSkillsLabPage = (localeKey) => {
  const ui = portfolioUi[localeKey];
  const copy = skillsCatalogueCopy[localeKey];
  const description = copy?.description || skillsLabDescription;
  const groups = skillsLabGroups.map((group, i) => copy ? {...group, title:copy.groups[i][0], intro:copy.groups[i][1], activities:group.activities.map((activity,j)=>[copy.groups[i][2][j], activity[1]])} : group);
  const prefix = rootPrefixFor(localeKey, false);
  const tracking = trackingUi[localeKey];
  const activityHref = (href) => !href.includes("/")
    ? staticPageHref(href.replace(/\.html$/, ""), localeKey, localeKey, false)
    : `${prefix}/${href}${localeKey !== "en" && !href.startsWith("cardiorespiratory/") ? `?lang=${localeKey}` : ""}`;
  const body = `<article class="portfolio-subpage skills-lab-page" lang="${locales[localeKey].lang}">
    <section class="pilot-page-hero"><p class="eyebrow">${ui.practice}</p><h1>${ui.lab}</h1><p>${description}</p>
      <div class="skills-access"><a class="primary-link" href="${prefix}/student/login/">${ui.login}</a><a class="secondary-link" href="${prefix}/student/dashboard/">${ui.dashboard}</a><p>${ui.recorded}</p><a href="${staticPageHref("student/privacy", localeKey, localeKey, false)}">${pick(localeKey,"Student privacy notice","學生私隱摘要","学生隐私摘要")}</a></div>
    </section>
    <nav class="skills-category-nav" aria-label="${ui.categories}">${groups.map(g => `<a href="#${g.id}">${g.title}</a>`).join("")}<a href="#mobility">${ui.mobility} <small>${ui.development}</small></a><a href="#ai-movement-tracking">${tracking.title} <small>${ui.development}</small></a></nav>
    <div class="skills-category-grid">${groups.map(g => `<section class="skills-category" id="${g.id}" aria-labelledby="${g.id}-title"><p class="eyebrow">${ui.available}</p><h2 id="${g.id}-title">${g.title}</h2><p>${g.intro}</p>${g.hub ? `<a class="secondary-link" href="${activityHref(g.hub)}">${ui.hub}</a>` : ""}<ul>${g.activities.map(([title, href]) => `<li><a data-skills-activity href="${activityHref(href)}">${title}</a></li>`).join("")}</ul>${localeKey !== "en" && g.id === "cardiorespiratory" ? `<p class="skills-language-note">${ui.cardioLanguage}</p>` : ""}</section>`).join("")}
    <section class="skills-category skills-future" id="mobility" aria-labelledby="mobility-title"><p class="eyebrow">${ui.development}</p><h2 id="mobility-title">${ui.mobility}</h2><p>${ui.unavailable}</p><a class="secondary-link" href="${staticPageHref("mobility", localeKey, localeKey, false)}">${ui.overview}</a></section>
    <section class="skills-category skills-future" id="ai-movement-tracking" aria-labelledby="ai-movement-title"><p class="eyebrow">${tracking.status}</p><h2 id="ai-movement-title">${tracking.title}</h2><p>${tracking.intro}</p>${trackingProjects[localeKey].map(project => `<article class="tracking-project-summary"><h3>${project.title}</h3><p>${project.short}</p><a class="secondary-link" href="${staticPageHref("research", localeKey, localeKey, false)}#${project.id}">${tracking.action}: ${project.title}</a></article>`).join("")}</section></div>
  </article>`;
  return pageShell({localeKey, title: `${ui.lab} | ${locales[localeKey].siteName}`, descriptionText: description, body, pageType: "skills-lab"});
};

const buildMobilityPage = (localeKey) => {
  const body = `<article class="portfolio-subpage mobility-lab-page" lang="en">
    <section class="pilot-page-hero"><p class="eyebrow">In development</p><h1>Mobility &amp; Assistive Devices Lab</h1><p>${mobilityLab.description}</p><a class="secondary-link" href="${staticPageHref("skills-lab", localeKey, localeKey, false)}">Back to Skills Lab — available activities</a></section>
    <section class="section-block resource-group" aria-labelledby="mobility-plans"><div class="section-heading"><h2 id="mobility-plans">Planned activities</h2><p>Clinical content and scoring criteria require lecturer verification before any activity can be released.</p></div><div class="resource-grid">${mobilityLab.activities.map(a => `<article data-mobility-proposal="${a.id}"><span>${a.status}</span><h3>${a.title}</h3><p>Not yet available to play.</p></article>`).join("")}</div></section>
  </article>`;
  return pageShell({localeKey, title: `${mobilityLab.title} | ${locales[localeKey].siteName}`, descriptionText: mobilityLab.description, body, pageType: "mobility", activeNavKey: "skills-lab", noIndex: true});
};

const buildMediaPage = (localeKey) => {
  const locale = locales[localeKey];
  const media = experienceContent[localeKey].media;
  const showcase = mediaShowcase;
  const body = `<article class="portfolio-subpage pilot-media-page">
    <section class="pilot-page-hero media-page-hero" lang="en">
      <div><p class="eyebrow">Media</p><h1>Teaching, presentations and professional moments</h1><p>${showcase.intro}</p></div>
      <aside class="media-status"><span aria-hidden="true"></span>Teaching showcase available</aside>
    </section>
    <section class="section-block media-featured" id="featured-video" aria-labelledby="featured-video-title" lang="en">
      <div class="section-heading"><p class="eyebrow">Watch</p><h2 id="featured-video-title">Featured video</h2></div>
      <article class="media-feature-card">
        <div class="media-player"><iframe src="https://www.youtube-nocookie.com/embed/${showcase.id}?playsinline=1&amp;autoplay=0" width="640" height="360" title="${pick(localeKey,showcase.title + ' — ' + showcase.label,'教與學中的科技：教學短片','教与学中的技术：教学短片')}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
        <div class="media-feature-copy"><p class="eyebrow">${showcase.label}</p><h3>${showcase.title}</h3><p>${showcase.description}</p><p class="media-feature-source">YouTube title: ${showcase.sourceTitle}</p><a class="secondary-link" href="${showcase.watchUrl}" target="_blank" rel="noopener noreferrer">Watch on YouTube<span aria-hidden="true"> ↗</span></a></div>
      </article>
    </section>
    ${renderTalks(localeKey)}
    <section class="section-block media-instagram-section">
      <div class="section-heading"><p class="eyebrow">${media.instagramEyebrow}</p><div><h2>${media.instagramTitle}</h2><p>${media.instagramIntro}</p></div></div>
      ${profileConnections(profile,localeKey,"media")}
      <div class="media-instagram-grid">
        ${media.instagramItems.map(([title, text, label, date, href]) => `<article class="media-instagram-card"><span>${label}</span><h3>${title}</h3><p>${text}</p><footer><time>${date}</time><a href="${href}" target="_blank" rel="noopener noreferrer">${media.instagramAction}<span aria-hidden="true"> ↗</span></a></footer></article>`).join("")}
      </div>
      <a class="secondary-link media-instagram-profile" href="https://www.instagram.com/yutakwing002/" target="_blank" rel="noopener noreferrer">${media.instagramProfileAction}<span aria-hidden="true"> ↗</span></a>
    </section>

  </article>`;
  return pageShell({ localeKey, title: `${experienceContent[localeKey].nav.media} | ${locale.siteName}`, descriptionText: showcase.intro, body, pageType: "media", extraHead: `<link rel="stylesheet" href="${rootPrefixFor(localeKey, false)}/assets/css/media-showcase.css?v=20261004">` });
};

const buildMergedCollaboratePage = localeKey => {
 const label=revampChoose(localeKey,revampCopy.contact);
 return `<!doctype html><html lang="${locales[localeKey].lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>${label}</title><meta name="description" content="${label}"><meta http-equiv="refresh" content="0;url=./contact.html"><link rel="canonical" href="${absoluteUrlFor(localeKey,{pageType:'contact',pageName:'contact'})}">${Object.keys(locales).map(key=>`<link rel="alternate" hreflang="${locales[key].lang}" href="${absoluteUrlFor(key,{pageType:'contact',pageName:'contact'})}">`).join('')}<link rel="alternate" hreflang="x-default" href="${absoluteUrlFor('en',{pageType:'contact',pageName:'contact'})}"></head><body><main><h1>${label}</h1><p><a href="./contact.html">${label}</a></p></main><script>location.replace('./contact.html'+location.search+location.hash)</script></body></html>`;
};

const buildMergedRedirectPage = (localeKey, title, message, destination, action) => {
  const locale = locales[localeKey];
  const destHref = staticPageHref(destination, localeKey, localeKey, false);
  const canonical = absoluteUrlFor(localeKey, { pageType: destination, pageName: destination });
  return `<!doctype html><html lang="${locale.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>${title} | ${locale.siteName}</title><meta name="description" content="${message.replace(/"/g, "&quot;")}"><meta http-equiv="refresh" content="0;url=${destHref}"><link rel="canonical" href="${canonical}">${Object.keys(locales).map(key=>`<link rel="alternate" hreflang="${locales[key].lang}" href="${absoluteUrlFor(key,{pageType:destination,pageName:destination})}">`).join('')}<link rel="alternate" hreflang="x-default" href="${absoluteUrlFor('en',{pageType:destination,pageName:destination})}"></head><body><main><h1>${title}</h1><p>${message}</p><p><a href="${destHref}">${action}</a></p></main><script>location.replace('${destHref}'+location.search+location.hash)</script></body></html>`;
};

const buildNotes = (localeKey) => {
  const locale = locales[localeKey];
  const ui = notesUi[localeKey];
  const prefix = rootPrefixFor(localeKey, false);
  const pathwayCategories = ["education", "technology", "physiotherapy", "research"];
  const pathwayColours = {
    education: "#e5963b",
    technology: "#9e77d2",
    physiotherapy: "#45a970",
    research: "#4e9fbd",
  };
  const stationMarker = (categories) => {
    const colours = categories.map((category) => pathwayColours[category]).filter(Boolean);
    if (colours.length < 2) return colours[0] || pathwayColours.education;
    const segment = 100 / colours.length;
    return `conic-gradient(${colours.map((colour, index) => `${colour} ${index * segment}% ${(index + 1) * segment}%`).join(", ")})`;
  };
  const pathwayMap = pathwayCategories.map((category) => {
    const routeNotes = notes.filter((item) => item.group === category);
    return `<section class="pathway-route pathway-${category}" aria-labelledby="pathway-${category}">
      <button type="button" class="pathway-route-label" id="pathway-${category}" data-filter="${category}">
        <span>${ui.filters[category]}</span><small>${routeNotes.length}</small>
      </button>
      <div class="pathway-track">
        <span class="pathway-line" aria-hidden="true"></span>
        <div class="pathway-stations" style="--station-count:${routeNotes.length}">
          ${routeNotes.map((item) => {
            const content = item.content[localeKey];
            const categories = item.categories.split(" ");
            const interchange = categories.length > 1 ? " is-interchange" : "";
            return `<button type="button" class="pathway-station${interchange}" data-note-id="${item.id}" data-filter="${category}" style="--station-marker:${stationMarker(categories)}" aria-label="${ui.openLabel}: ${content.title}">
              <span class="station-dot" aria-hidden="true"></span>
              <span class="station-copy"><strong>${content.label}</strong><small>${content.eyebrow}</small></span>
            </button>`;
          }).join("")}
        </div>
      </div>
    </section>`;
  }).join("");
  const filterButtons = Object.entries(ui.filters)
    .map(([key, label]) => `<button type="button" class="notes-filter${key === "all" ? " is-active" : ""}" data-filter="${key}">${label}</button>`)
    .join("");
  const noteCards = notes
    .map((item) => {
      const content = item.content[localeKey];
      return `<details class="academic-note" id="${item.id}" data-category="${item.categories}">
        <summary><span>${content.eyebrow}</span><strong>${content.title}</strong></summary>
        <div class="note-body">${content.body}</div>
      </details>`;
    })
    .join("");
  const body = `<article class="notes-page">
    <section class="notes-hero">
      <div>
        <p class="eyebrow">${ui.heroEyebrow}</p>
        <h1>${ui.heroTitle}</h1>
        <p>${ui.heroDescription}</p>
      </div>
      <aside class="privacy-note">${ui.privacy}</aside>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <p class="eyebrow">${ui.graphEyebrow}</p>
        <div><h2>${ui.graphTitle}</h2><p>${ui.graphDescription}</p></div>
      </div>
      <div id="notes-graph" class="pathway-map" aria-label="${ui.graphLabel}">
        <div class="pathway-legend"><span><i class="legend-station"></i>${ui.openLabel}</span><span><i class="legend-station is-interchange"></i>${localeKey === "en" ? "Connected themes" : localeKey === "zh-hant" ? "連接多個主題" : "连接多个主题"}</span></div>
        ${pathwayMap}
      </div>
    </section>

    <section class="notes-library">
      <div class="notes-library-intro">
        <p class="eyebrow">${ui.libraryEyebrow}</p>
        <h2>${ui.libraryTitle}</h2>
        <div class="notes-toolbar" role="group" aria-label="${ui.filterLabel}">${filterButtons}</div>
      </div>
      <div class="notes-list">${noteCards}</div>
    </section>

    <a class="notes-back" href="${staticPageHref("resources", localeKey, localeKey, false)}">← ${ui.back}</a>
  </article>`;

  return pageShell({
    localeKey,
    title: `${ui.title} | ${locale.siteName}`,
    descriptionText: ui.description,
    body,
    pageType: "notes",
    extraHead: `    <link rel="stylesheet" href="${prefix}/notes.css?v=${assetVersion}" />`,
    extraScripts: `    <script src="${prefix}/notes.js?v=${assetVersion}"></script>`,
  });
};

const aiLiteracyPageContent = {
  en: {
    title: "AI Literacy Check",
    description: "A 15-question reflective knowledge check on verification, privacy, bias, and responsible AI use for health professions education.",
    eyebrow: "Interactive learning tool",
    heading: "How AI literate are you?",
    lede: "A short knowledge check for health professional students, lecturers, and other learners. Test how well you can use AI critically, safely, and responsibly.",
    meta: ["15 questions", "About 6 minutes", "Instant feedback", "Personal results stay on this device"],
    noticeTitle: "This is a learning activity, not a validated assessment.",
    notice: "It is a simplified knowledge check inspired by common AI literacy themes. Your role, age band, answers, and score remain in this browser so that local group averages can be displayed below. Only anonymous page views, starts, and completions are counted centrally.",
    before: "Before you begin",
    about: "About you",
    role: "Which best describes your role?",
    age: "Age group",
    select: "Select one",
    roles: [["Student", "Student"], ["Lecturer", "Lecturer"], ["Other", "Other"]],
    ages: [["Under 18", "Under 18"], ["18–24", "18–24"], ["25–34", "25–34"], ["35–44", "35–44"], ["45–54", "45–54"], ["55–64", "55–64"], ["65+", "65+"], ["Prefer not to say", "Prefer not to say"]],
    privacy: "Choose ‘Prefer not to say’ if you do not wish to provide your age group. These details remain on this device.",
    progress: "Your progress",
    result: "See my result",
    reset: "Start again",
    savedEyebrow: "Results saved on this device",
    groupResults: "Group results",
    groupSummary: "Complete the quiz to begin building the local results summary.",
    clear: "Clear local results",
    aggregatePrivacy: "These aggregates include attempts completed in this browser only. They are not shared across devices and are not suitable for research or formal comparison.",
    disclaimer: "Designed for reflection and discussion in health professions education. It does not measure clinical competence and should not be used for grading, selection, staff appraisal, or research without validation and appropriate ethical review.",
  },
  "zh-hant": {
    title: "人工智能素養檢查",
    description: "為健康專業教育而設的 15 題反思活動，涵蓋核實、私隱、偏見及負責任使用人工智能。",
    eyebrow: "互動學習工具",
    heading: "你的人工智能素養如何？",
    lede: "這項簡短的知識檢查適合健康專業學生、教師及其他學習者，幫助你檢視自己能否以批判、安全和負責任的方式使用人工智能。",
    meta: ["15 題", "約 6 分鐘", "即時回饋", "個人結果只儲存在此裝置"],
    noticeTitle: "這是一項學習活動，並非經驗證的評估工具。",
    notice: "內容參考常見的人工智能素養主題並加以簡化。你的身分、年齡組別、答案及分數只會儲存在此瀏覽器，以便顯示本機的分組平均結果；網站只會集中統計匿名頁面瀏覽、開始及完成次數。",
    before: "開始之前",
    about: "關於你",
    role: "以下哪一項最能描述你的身分？",
    age: "年齡組別",
    select: "請選擇",
    roles: [["Student", "學生"], ["Lecturer", "教師"], ["Other", "其他"]],
    ages: [["Under 18", "18 歲以下"], ["18–24", "18–24 歲"], ["25–34", "25–34 歲"], ["35–44", "35–44 歲"], ["45–54", "45–54 歲"], ["55–64", "55–64 歲"], ["65+", "65 歲或以上"], ["Prefer not to say", "不願透露"]],
    privacy: "若你不想提供年齡組別，請選擇「不願透露」。這些資料只會保留在此裝置。",
    progress: "作答進度",
    result: "查看結果",
    reset: "重新開始",
    savedEyebrow: "儲存在此裝置的結果",
    groupResults: "分組結果",
    groupSummary: "完成檢查後，此處會開始顯示本機結果摘要。",
    clear: "清除本機結果",
    aggregatePrivacy: "這些摘要只包括在此瀏覽器完成的作答，不會在不同裝置之間共享，也不適合作研究或正式比較。",
    disclaimer: "本工具旨在促進健康專業教育中的反思與討論。它不會量度臨床能力，也不應在未經驗證及適當倫理審查的情況下用於評分、甄選、員工評核或研究。",
  },
  "zh-hans": {
    title: "人工智能素养检查",
    description: "为健康专业教育而设的 15 题反思活动，涵盖核实、隐私、偏见及负责任使用人工智能。",
    eyebrow: "互动学习工具",
    heading: "你的人工智能素养如何？",
    lede: "这项简短的知识检查适合健康专业学生、教师及其他学习者，帮助你检视自己能否以批判、安全和负责任的方式使用人工智能。",
    meta: ["15 题", "约 6 分钟", "即时反馈", "个人结果只储存在此设备"],
    noticeTitle: "这是一项学习活动，并非经过验证的评估工具。",
    notice: "内容参考常见的人工智能素养主题并加以简化。你的身份、年龄组别、答案及分数只会储存在此浏览器，以便显示本地的分组平均结果；网站只会集中统计匿名页面浏览、开始及完成次数。",
    before: "开始之前",
    about: "关于你",
    role: "以下哪一项最能描述你的身份？",
    age: "年龄组别",
    select: "请选择",
    roles: [["Student", "学生"], ["Lecturer", "教师"], ["Other", "其他"]],
    ages: [["Under 18", "18 岁以下"], ["18–24", "18–24 岁"], ["25–34", "25–34 岁"], ["35–44", "35–44 岁"], ["45–54", "45–54 岁"], ["55–64", "55–64 岁"], ["65+", "65 岁或以上"], ["Prefer not to say", "不愿透露"]],
    privacy: "若你不想提供年龄组别，请选择“不愿透露”。这些资料只会保留在此设备。",
    progress: "作答进度",
    result: "查看结果",
    reset: "重新开始",
    savedEyebrow: "储存在此设备的结果",
    groupResults: "分组结果",
    groupSummary: "完成检查后，此处会开始显示本地结果摘要。",
    clear: "清除本地结果",
    aggregatePrivacy: "这些摘要只包括在此浏览器完成的作答，不会在不同设备之间共享，也不适合作研究或正式比较。",
    disclaimer: "本工具旨在促进健康专业教育中的反思与讨论。它不会衡量临床能力，也不应在未经验证及适当伦理审查的情况下用于评分、甄选、员工评核或研究。",
  },
};

const selectOptions = (items) => items.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");

const buildAiLiteracyPage = (localeKey) => {
  const ui = aiLiteracyPageContent[localeKey];
  const prefix = localeKey === "en" ? "." : "..";
  const body = `<div class="quiz-page">
    <section class="quiz-hero"><p class="eyebrow">${ui.eyebrow}</p><h1>${ui.heading}</h1><p>${ui.lede}</p><div class="quiz-meta">${ui.meta.map((item) => `<span>${item}</span>`).join("")}</div></section>
    <aside class="quiz-intro"><strong>${ui.noticeTitle}</strong> ${ui.notice}</aside>
    <form id="literacy-quiz" novalidate>
      <section class="quiz-profile" aria-labelledby="profile-title"><p class="eyebrow">${ui.before}</p><h2 id="profile-title">${ui.about} ${localeKey === "en" ? "(optional)" : localeKey === "zh-hant" ? "（選填）" : "（选填）"}</h2><div class="profile-grid"><label><span>${ui.role}</span><select id="participant-role"><option value="">${ui.select}</option>${selectOptions(ui.roles)}</select></label><label><span>${ui.age}</span><select id="participant-age"><option value="">${ui.select}</option>${selectOptions(ui.ages)}</select></label></div><p class="privacy-note profile-privacy">${ui.privacy}</p></section>
      <div class="quiz-progress-wrap"><div class="quiz-progress-label"><strong>${ui.progress}</strong><span id="quiz-progress-text"></span></div><div class="quiz-progress" id="quiz-progress" role="progressbar" aria-label="${ui.progress}" aria-valuemin="0" aria-valuemax="15" aria-valuenow="0"><span id="quiz-progress-bar"></span></div></div><div id="quiz-questions"></div><p id="quiz-warning" class="quiz-warning" role="alert"></p><div class="quiz-actions"><button class="quiz-button" type="submit">${ui.result}</button><button class="quiz-button secondary" id="quiz-reset" type="button">${ui.reset}</button></div>
    </form>
    <section id="quiz-result" class="quiz-result" aria-live="polite" hidden></section>
    <section class="aggregate-results" aria-labelledby="aggregate-title"><p class="eyebrow">${ui.savedEyebrow}</p><h2 id="aggregate-title">${ui.groupResults}</h2><p id="aggregate-summary">${ui.groupSummary}</p><div id="aggregate-groups" class="aggregate-grid"></div><div class="quiz-actions"><button class="quiz-button danger" id="quiz-clear-results" type="button">${ui.clear}</button></div><p class="privacy-note">${ui.aggregatePrivacy}</p></section>
    <p class="quiz-disclaimer">${ui.disclaimer}</p>
  </div>`;

  return pageShell({
    localeKey,
    title: `${ui.title} | ${locales[localeKey].siteName}`,
    descriptionText: ui.description,
    body,
    pageType: "ai-literacy-check",
    activeNavKey: "resources",
    extraHead: `    <link rel="stylesheet" href="${prefix}/ai-literacy-check.css?v=${aiLiteracyAssetVersion}" />`,
    extraScripts: `    <script src="${prefix}/student/assets/auth.js?v=20260908-results"></script>\n    <script src="${prefix}/student/assets/progress-client.js?v=20260908-results"></script>\n    <script src="${prefix}/game-analytics.js?v=20260730-analytics-v2"></script>\n    <script src="${prefix}/ai-literacy-check.js?v=${aiLiteracyAssetVersion}"></script>`,
  });
};

const buildReasoningRunnerPage = (localeKey) => {
  const locale = locales[localeKey];
  const game = reasoningRunnerContent[localeKey];
  const prefix = rootPrefixFor(localeKey, false);
  const runnerData = JSON.stringify(game)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
  const legendClasses = ["evidence", "hazard", "checkpoint"];
  const body = `<article class="portfolio-subpage runner-game">
    <div class="game-shell">
      <header class="game-header">
        <div><p class="eyebrow">${game.eyebrow}</p><h1>${game.title}</h1><p class="subtitle">${game.subtitle}</p></div>
        <div class="score-panel" aria-live="polite">
          <div><span class="score-label">${game.score}</span><strong id="score">0</strong></div>
          <div><span class="score-label">${game.evidence}</span><strong id="evidence">0</strong></div>
          <div><span class="score-label">${game.best}</span><strong id="bestScore">0</strong></div>
        </div>
      </header>
      <p id="gameStatus" class="visually-hidden" aria-live="polite"></p>
      <section class="game-card" aria-label="${game.title}">
        <canvas id="gameCanvas" width="960" height="420" tabindex="0" role="img" aria-label="${game.canvasLabel}">${game.canvasLabel}</canvas>
        <div id="startOverlay" class="overlay">
          <div class="overlay-card"><div class="runner-mark" aria-hidden="true">CR</div><h2>${game.startTitle}</h2><p>${game.startText}</p>
            <div class="instructions-grid">${game.controls.map(([key, label]) => `<div><span class="key">${key}</span><span>${label}</span></div>`).join("")}</div>
            <button id="startButton" class="primary-button" type="button">${game.start}</button>
          </div>
        </div>
        <div id="gameOverOverlay" class="overlay hidden">
          <div class="overlay-card"><p class="eyebrow">${game.simulationComplete}</p><h2 id="gameOverTitle">${game.interrupted}</h2><p id="finalMessage"></p><div class="final-score"><span>${game.finalScore}</span><strong id="finalScore">0</strong></div><button id="restartButton" class="primary-button" type="button">${game.restart}</button></div>
        </div>
        <div id="questionOverlay" class="overlay hidden">
          <div class="overlay-card question-card"><p class="eyebrow">${game.checkpoint}</p><h2 id="questionText"></h2><div id="answerButtons" class="answer-list"></div><p id="feedbackText" class="feedback" aria-live="polite"></p><button id="continueButton" class="primary-button" type="button" hidden>${game.continue}</button></div>
        </div>
      </section>
      <section class="runner-controls" aria-label="${game.title}"><button id="jumpButton" type="button">${game.jump}</button><button id="duckButton" type="button">${game.duck}</button><button id="pauseButton" type="button" aria-pressed="false">${game.pause}</button></section>
      <section class="legend">${game.legend.map(([symbol, title, text], index) => `<article><span class="legend-symbol ${legendClasses[index]}-symbol" aria-hidden="true">${symbol}</span><div><strong>${title}</strong><p>${text}</p></div></article>`).join("")}</section>
      <div class="runner-support-grid"><section class="about-game"><h2>${game.whyTitle}</h2><p>${game.whyText}</p></section><aside class="runner-disclaimer"><h2>${game.privacyTitle}</h2><p>${game.privacyText}</p></aside></div>
      <a class="runner-back" href="${staticPageHref("resources", localeKey, localeKey, false)}">← ${game.back}</a>
    </div>
  </article>`;

  return pageShell({
    localeKey,
    title: `${game.title}: ${game.subtitle} | ${locale.siteName}`,
    descriptionText: game.description,
    body,
    pageType: "reasoning-runner",
    activeNavKey: "resources",
    extraHead: `    <link rel="stylesheet" href="${prefix}/reasoning-runner.css?v=${reasoningRunnerAssetVersion}" />`,
    extraScripts: `    <script src="${prefix}/student/assets/auth.js?v=20260908-results"></script>\n    <script src="${prefix}/student/assets/progress-client.js?v=20260908-results"></script>\n    <script>window.REASONING_RUNNER_CONTENT=${runnerData};</script>\n    <script src="${prefix}/game-analytics.js?v=20260730-analytics-v2"></script>\n    <script src="${prefix}/reasoning-runner.js?v=${reasoningRunnerAssetVersion}"></script>`,
  });
};

const buildClinicalReadinessPage = (localeKey) => {
  const locale = locales[localeKey];
  const lab = clinicalReadinessContent[localeKey];
  const prefix = rootPrefixFor(localeKey, false);
  const labData = JSON.stringify(lab)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
  const body = `<article class="portfolio-subpage readiness-lab">
    <div class="lab-shell">
      <header class="lab-header">
        <div><p class="eyebrow">${lab.eyebrow}</p><h1>${lab.title}</h1><p class="subtitle">${lab.subtitle}</p><p class="lab-intro">${lab.intro}</p></div>
        <div class="lab-status-panel" aria-live="polite">
          <div><span>${lab.status.ai}</span><strong id="aiStatus">${lab.status.incomplete}</strong></div>
          <div><span>${lab.status.vr}</span><strong id="vrStatus">${lab.status.incomplete}</strong></div>
          <div><span>${lab.status.simulation}</span><strong id="simulationStatus">${lab.status.incomplete}</strong></div>
        </div>
      </header>
      <p id="readinessStatus" class="visually-hidden" aria-live="polite"></p>
      <section class="lab-game-wrap" aria-label="${lab.title}">
        <canvas id="readinessGame" width="960" height="640" tabindex="0" role="img" aria-label="${lab.canvasLabel}">${lab.canvasLabel}</canvas>
        <div id="readinessStart" class="lab-overlay"><div class="lab-card"><p class="eyebrow">${lab.startEyebrow}</p><h2>${lab.startTitle}</h2><p>${lab.startText}</p><div class="lab-keys">${lab.controls.map(([key, action]) => `<div><strong>${key}</strong><span>${action}</span></div>`).join("")}</div><button id="readinessStartButton" class="lab-primary" type="button">${lab.enter}</button></div></div>
        <div id="readinessDialogue" class="lab-overlay hidden"><div class="lab-card left"><div class="lab-speaker"><div id="speakerIcon" class="lab-speaker-icon">AI</div><div><p id="speakerRole" class="eyebrow"></p><h2 id="speakerName"></h2></div></div><p id="dialogueText"></p><div id="dialogueButtons" class="lab-buttons"></div></div></div>
        <div id="readinessQuiz" class="lab-overlay hidden"><div class="lab-card left"><p id="quizLabel" class="eyebrow"></p><h2 id="quizQuestion"></h2><div id="quizAnswers" class="lab-buttons"></div><p id="quizFeedback" class="lab-feedback" aria-live="polite"></p><button id="quizContinue" class="lab-primary" type="button" hidden>${lab.continue}</button><button id="quizRetry" class="lab-primary" type="button" hidden>${lab.tryAgain}</button></div></div>
        <div id="readinessComplete" class="lab-overlay hidden"><div class="lab-card"><p class="eyebrow">${lab.completeEyebrow}</p><h2>${lab.completeTitle}</h2><ul class="lab-completion-list">${lab.profile.map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`).join("")}</ul><blockquote>${lab.completionQuote}</blockquote><button id="readinessRestartButton" class="lab-primary" type="button">${lab.exploreAgain}</button></div></div>
      </section>
      <section class="lab-station-shortcuts" aria-label="${lab.accessTitle}"><strong>${lab.accessTitle}</strong><div>${lab.access.map(([id, label]) => `<button type="button" data-readiness-station="${id}">${label}</button>`).join("")}</div></section>
      <section class="lab-mobile-controls" aria-label="${lab.controls[0][1]}"><button type="button" data-readiness-key="ArrowUp" aria-label="${lab.controls[0][1]} ${localeKey === "en" ? "up" : "上"}">▲</button><div><button type="button" data-readiness-key="ArrowLeft" aria-label="${lab.controls[0][1]} ${localeKey === "en" ? "left" : "左"}">◀</button><button id="readinessInteractButton" type="button">${lab.interact}</button><button type="button" data-readiness-key="ArrowRight" aria-label="${lab.controls[0][1]} ${localeKey === "en" ? "right" : "右"}">▶</button></div><button type="button" data-readiness-key="ArrowDown" aria-label="${lab.controls[0][1]} ${localeKey === "en" ? "down" : "下"}">▼</button></section>
      <section class="lab-stations">${lab.info.map(([symbol, title, text]) => `<article><span aria-hidden="true">${symbol}</span><h2>${title}</h2><p>${text}</p></article>`).join("")}</section>
      <div class="lab-support"><section class="lab-about"><h2>${lab.whyTitle}</h2><p>${lab.whyText}</p></section><aside class="lab-notice"><h2>${lab.noticeTitle}</h2><p>${lab.noticeText}</p></aside></div>
      <a class="lab-back" href="${staticPageHref("resources", localeKey, localeKey, false)}">← ${lab.back}</a>
    </div>
  </article>`;

  return pageShell({
    localeKey,
    title: `${lab.title}: ${lab.subtitle} | ${locale.siteName}`,
    descriptionText: lab.description,
    body,
    pageType: "clinical-readiness-lab",
    activeNavKey: "resources",
    extraHead: `    <link rel="stylesheet" href="${prefix}/clinical-readiness-lab.css?v=${clinicalReadinessAssetVersion}" />`,
    extraScripts: `    <script src="${prefix}/student/assets/auth.js?v=20260908-results"></script>\n    <script src="${prefix}/student/assets/progress-client.js?v=20260908-results"></script>\n    <script>window.CLINICAL_READINESS_CONTENT=${labData};</script>\n    <script src="${prefix}/game-analytics.js?v=20260730-analytics-v2"></script>\n    <script src="${prefix}/clinical-readiness-lab.js?v=${clinicalReadinessAssetVersion}"></script>`,
  });
};

const xmlEscape = (value) => String(value).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]));

const renderPostAudio = (post, localeKey) => {
  const source = postAudio[post.ID]?.[localeKey];
  if (!source) return "";
  if (!source.startsWith("assets/audio/") || source.includes("..") || !/\.mp3$/i.test(source) || !fs.existsSync(path.join(root, source)) || !fs.statSync(path.join(root, source)).isFile()) {
    throw new Error(`Missing or invalid narration file: ${source}`);
  }
  return `<section class="article-audio" lang="en"><h2>Listen to this article</h2><audio controls preload="none" src="${rootPrefixFor(localeKey, true)}/${xmlEscape(source)}"><a href="${rootPrefixFor(localeKey, true)}/${xmlEscape(source)}">Download narration</a></audio></section>`;
};

const articleStructuredData = (post, localeKey) => `<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "BlogPosting",
  headline: stripHtml(titleFor(post, localeKey)), description: summaryFor(post, localeKey, 220),
  datePublished: post.date, dateModified: writingMetadata[post.ID].editorialUpdated || post.modified || post.date,
  genre: writingMetadata[post.ID].contentType,
  ...(post.ID===349 ? {dateCreated:hkpaEventDate,temporalCoverage:hkpaEventDate} : {}),
  ...(post.ID===348 ? {dateCreated:expoEventDate,temporalCoverage:expoEventDate,about:["AI literacy","Professional judgement","Physiotherapy education"]} : {}),
  keywords: post.ID===347 ? ['Community Healthcare','Healthcare Research Conference 2026','Health Informatics','Responsible AI','Saint Francis University','Conference Reflection'] : post.ID===346 ? ['PhD Completion','University of the Western Cape','Physiotherapy Education','Doctoral Research','Virtual Reality','Health Professions Education','Academic Development','Teaching and Learning'] : post.ID===345 ? ['Physiotherapy Education','Cohort 2023','Saint Francis University','Teaching Reflection','Graduation','Learning and Teaching'] : collections.filter(c=>writingMetadata[post.ID].collections.includes(c.id)).map(c=>c.title),
  inLanguage: locales[localeKey].lang, articleSection: post.ID===348 ? ["AI, Learning & Assessment","Life as an Educator"] : categoryFor(post, locales[localeKey]),
  mainEntityOfPage: absoluteUrlFor(localeKey, { post }), url: absoluteUrlFor(localeKey, { post }),
  image: [346,348].includes(post.ID) ? new URL(post.ID===348 ? "assets/post-images/cuhk-expo-2026-participant.jpg" : "assets/social-preview-portrait-20261126.jpg",siteBase).href : new URL(`assets/post-images/${postImages[post.ID]}`, siteBase).href,
  author: { "@type": "Person", "@id": new URL("#person", siteBase).href, name: post.ID===348 ? "Tak Wing Yu" : profile.name, alternateName: profile.alternateNames, url: new URL("about.html", siteBase).href },
}).replaceAll("<", "\\u003c")}</script>`;

const renderArticleDiscovery = (post, localeKey) => {
  const index = posts.indexOf(post);
  const related = post.ID === 348 ? expoRelatedSlugs.map(slug=>posts.find(p=>slugify(p)===slug)).filter(Boolean) : post.ID === 349 ? hkpaRelatedSlugs.map(s=>posts.find(p=>slugify(p)===s)).filter(Boolean) : post.ID === 347 ? ["from-ai-principles-to-everyday-physiotherapy-reflections-from-taipei","thinking-with-ai-not-just-about-ai","if-ai-can-do-it-for-us-what-do-students-still-need-to-learn"].map(slug=>posts.find(p=>slugify(p)===slug)).filter(Boolean) : post.ID === 346 ? ["the-road-of-phd","a-tale-of-two-graduations-from-south-africa-to-hong-kong","cohort-2023-the-first-cohort-i-taught-at-sfu","if-ai-can-do-it-for-us-what-do-students-still-need-to-learn"].map(slug=>posts.find(p=>slugify(p)===slug)).filter(Boolean) : post.ID === 345 ? ["two-years-in-hong-kong-reflecting-on-teaching-innovation-and-receiving-a-teaching-excellence-award","if-ai-can-do-it-for-us-what-do-students-still-need-to-learn","a-tale-of-two-graduations-from-south-africa-to-hong-kong"].map(slug=>posts.find(p=>slugify(p)===slug)).filter(Boolean) : posts.filter((item) => item.ID !== 349 && item.ID !== 347 && item.ID !== 346 && item.ID !== 345 && item.ID !== post.ID && postGroupKey(item) === postGroupKey(post)).slice(0, 3);
  const profiles = [["LinkedIn", profile.sameAs.linkedIn], ["ORCID", profile.sameAs.orcid], ["Google Scholar", profile.sameAs.googleScholar], ["GitHub", profile.sameAs.github]].filter(([, href]) => href);
  profiles.push(["RSS", "../feed.xml"]);
  const chronological = [[posts[index + 1], "Previous article"], [posts[index - 1], "Next article"]].filter(([item]) => item);
  return `<section class="continue-exploring"><h2 lang="en">Continue exploring</h2><div class="scholarship-grid">${related.map((item) => `<article><span class="eyebrow">${categoryFor(item, locales[localeKey])}</span><h3><a href="${postHref(item, localeKey, true)}">${titleFor(item, localeKey)}</a></h3><p>${summaryFor(item, localeKey, 150)}</p></article>`).join("")}</div></section>
    <nav class="post-sequence" aria-label="Chronological articles">${chronological.map(([item, label]) => `<a href="${postHref(item, localeKey, true)}"><small lang="en">${label}</small>${titleFor(item, localeKey)}</a>`).join("")}</nav>
    <section class="follow-work" lang="${locales[localeKey].lang}"><h2>Follow my work</h2><p>I write about clinical reasoning, AI, virtual reality, simulation and health professions education.</p><nav aria-label="Follow my work">${profiles.map(([label, href]) => `<a href="${href}" lang="en">${label}</a>`).join("")}</nav></section>`;
};

const buildPost = (post, localeKey) => {
  const locale = locales[localeKey];
  const title = titleFor(post, localeKey);
  const articleBody = articleBodies[localeKey]?.[post.ID];
  const imageCaption = postImageCaptions[localeKey]?.[post.ID];
  const formatLabel = `<span class="writing-content-type" lang="en">${writingMetadata[post.ID].contentType}</span> · `;
  if (!articleBody) throw new Error(`Missing ${localeKey} article body for post ${post.ID}`);
  const contents = articleContents(articleBody.replaceAll("{{assetRoot}}", rootPrefixFor(localeKey, true)), {headingLang: locale.lang, shortNote: practiceNotePostIds.has(post.ID) && readingMinutes(post, localeKey) < 4});
  const renderedArticleBody = contents.html;
  const breadcrumbItems = [
    {name: locale.nav.home, item: absoluteUrlFor(localeKey, {pageType: "home"})},
    {name: locale.nav.writing, item: new URL(`${locale.path ? locale.path + "/" : ""}writing.html`, siteBase).href},
    {name: stripHtml(title), item: absoluteUrlFor(localeKey, {post})},
  ];
  const breadcrumbSchema = `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:breadcrumbItems.map((b,i)=>({"@type":"ListItem",position:i+1,...b}))}).replaceAll("<","\\u003c")}</script>`;
  const body = `<article class="post-article">
    <nav class="article-breadcrumbs" aria-label="Breadcrumb"><ol>${breadcrumbItems.map((b,i)=>`<li>${i === breadcrumbItems.length-1 ? `<span aria-current="page">${escapeHtml(b.name)}</span>` : `<a href="${i === 0 ? pageHref(localeKey,null,localeKey,true) : staticPageHref("writing",localeKey,localeKey,true)}">${escapeHtml(b.name)}</a>`}</li>`).join("")}</ol></nav>
    <header class="post-header">
      <a class="back-link" href="${staticPageHref("writing", localeKey, localeKey, true)}">${locale.backArchive}</a>
      <p class="content-meta">${locale.displayName} · <time datetime="${post.date.slice(0, 10)}">${formatDate(post.date, locale)}</time> · <span data-reading-time data-reading-label="${writingPageContent[localeKey].minuteRead}">${readingMinutes(post, localeKey)} ${writingPageContent[localeKey].minuteRead}</span> · ${formatLabel}${categoryFor(post, locale)}</p>
      <h1>${title}</h1>${post.ID===349 ? `<p class="subtitle">${escapeHtml(hkpaMeta[localeKey].subtitle)}</p>` : post.ID===348 ? `<p class="subtitle">${escapeHtml(expoMeta[localeKey].subtitle)}</p>` : ""}
      <p class="post-standfirst">${summaryFor(post, localeKey, 220)}</p>

      <div class="article-tools" lang="en"><button type="button" data-copy-link hidden>Copy link</button><a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteUrlFor(localeKey, { post }))}">Share on LinkedIn</a><span role="status" data-copy-status></span></div>
      <nav class="article-collections" aria-label="Writing collections" lang="en">${collections.filter(c=>writingMetadata[post.ID].collections.includes(c.id)).map(c=>`<a href="${staticPageHref('writing',localeKey,localeKey,true)}#collection-${c.id}">${escapeHtml(c.title)}</a>`).join('')}</nav>
      ${writingTranslationNotice(localeKey)}
      ${freshnessMarkup(writingMetadata[post.ID], localeKey)}
      ${renderPostAudio(post, localeKey)}
    </header>
    ${post.ID===348 ? "" : `<figure class="post-figure">
      ${postImage(post, localeKey, true)}
      ${imageCaption ? `<figcaption>${imageCaption}</figcaption>` : ""}
    </figure>`}
    ${contents.toc}
    <div class="post-content" lang="${locale.lang}">${renderedArticleBody}</div>
    ${renderWritingConnections(post,localeKey)}
    ${renderArticleDiscovery(post, localeKey)}
    <nav class="post-nav" aria-label="Post navigation">
      <a href="${staticPageHref("writing", localeKey, localeKey, true)}">${locale.backArchive}</a>
    </nav>
  </article>`;

  return pageShell({
    localeKey,
    title: `${title} | ${locale.siteName}`,
    descriptionText: summaryFor(post, localeKey, 220),
    structuredData: articleStructuredData(post, localeKey) + breadcrumbSchema,
    extraHead: writingStyles(localeKey, true),
    extraScripts: `<script src="${rootPrefixFor(localeKey, true)}/assets/js/article-tools.js?v=20261005" defer></script>`,
    body,
    post,
    pageType: "writing",
  });
};

for (const locale of Object.values(locales)) {
  const localeRoot = locale.path ? path.join(root, locale.path) : root;
  const postsDir = path.join(localeRoot, "posts");
  if (locale.path) fs.rmSync(localeRoot, { recursive: true, force: true });
  else fs.rmSync(postsDir, { recursive: true, force: true });
  fs.mkdirSync(postsDir, { recursive: true });
}

const addExternalLinkTargets = (html) => html.replace(/<a\b[^>]*>/gi, (tag) => {
  const externalHref = tag.match(/\bhref=(["'])(https?:\/\/[^"']+)\1/i);
  if (!externalHref || /\btarget\s*=/i.test(tag)) return tag;
  const normalisedTag = tag.replace(externalHref[0], `href="${externalHref[2]}"`);
  return normalisedTag.replace(/>$/, ' target="_blank" rel="noopener noreferrer">');
});

const writeHtml = (filePath, html) => {
  fs.writeFileSync(filePath, addExternalLinkTargets(filePath.includes(`${path.sep}zh-hans${path.sep}`) ? normaliseSimplifiedCopy(html) : html));
};

for (const [localeKey, locale] of Object.entries(locales)) {
  const localeRoot = locale.path ? path.join(root, locale.path) : root;
  const postsDir = path.join(localeRoot, "posts");
  const content = experienceContent[localeKey];
  writeHtml(path.join(localeRoot, "index.html"), buildMergedIndex(localeKey));
  writeHtml(path.join(localeRoot, "notes.html"), buildNotes(localeKey));
  writeHtml(path.join(localeRoot, "about.html"), buildMergedAboutPage(localeKey));
  fs.mkdirSync(path.join(localeRoot,"student"),{recursive:true});
  writeHtml(path.join(localeRoot,"student/privacy.html"),studentPrivacyPage(localeKey));
  writeHtml(path.join(localeRoot, "simulation-debrief-guide.html"), pageShell({localeKey,title:pick(localeKey,'Simulation debrief worksheet','模擬教學反思工作紙','模拟教学反思工作纸')+' | Tak Wing Yu',descriptionText:pick(localeKey,'An adaptable teaching worksheet for reflection after simulation.','可調整的模擬教學反思工作紙。','可调整的模拟教学反思工作纸。'),pageType:'simulation-debrief-guide',body:debriefGuide(localeKey)}));

  writeHtml(path.join(localeRoot, "research.html"), buildMergedResearchPage(localeKey));
  writeHtml(path.join(localeRoot, "teaching.html"), buildTeachingPage(localeKey));
  writeHtml(path.join(localeRoot, "mobility.html"), buildMobilityPage(localeKey));
  writeHtml(path.join(localeRoot, "skills-lab.html"), buildSkillsLabPage(localeKey));
  writeHtml(path.join(localeRoot, "media.html"), buildMediaPage(localeKey));
  writeHtml(path.join(localeRoot, "resources.html"), buildMergedResourcesPage(localeKey));
  writeHtml(path.join(localeRoot, "collaborate.html"), buildMergedCollaboratePage(localeKey));
  writeHtml(path.join(localeRoot, "writing.html"), buildWritingPage(localeKey));
  writeHtml(path.join(localeRoot, "privacy.html"), pageShell({localeKey, title: `Privacy | ${locale.siteName}`, descriptionText: privacyDescription, body: privacyBody(localeKey), pageType: "privacy"}));
  writeHtml(path.join(localeRoot, "ai-literacy-check.html"), buildAiLiteracyPage(localeKey));
  writeHtml(path.join(localeRoot, "reasoning-runner.html"), buildReasoningRunnerPage(localeKey));
  writeHtml(path.join(localeRoot, "clinical-readiness-lab.html"), buildClinicalReadinessPage(localeKey));
  writeHtml(path.join(localeRoot, "projects.html"), buildMergedRedirectPage(localeKey, content.projects.title, content.projects.intro, "research", content.nav.research));
  writeHtml(path.join(localeRoot, "ideas.html"), buildMergedRedirectPage(localeKey, content.ideas.title, content.ideas.intro, "resources", content.nav.resources));
  writeHtml(path.join(localeRoot, "publications.html"), buildPublicationsPage(localeKey));
  fs.rmSync(path.join(localeRoot, "cv.html"), {force:true});
  writeHtml(path.join(localeRoot, "contact.html"), buildContactPage(localeKey));
  for(const pageType of ['contributions','professional-learning'])writeHtml(path.join(localeRoot,pageType+'.html'),pageShell({localeKey,pageType,title:pageType,descriptionText:'',body:''}));

  for (const post of posts) {
    writeHtml(path.join(postsDir, `${slugify(post)}.html`), buildPost(post, localeKey));
  }

  // Feeds share the exact post order and translated metadata used by Writing.
  const feedUrl = new URL(localeRelativePath(localeKey, "feed.xml"), siteBase).href;
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${xmlEscape(locale.siteName)}</title><link>${absoluteUrlFor(localeKey)}</link>
<description>${xmlEscape(content.home.identity)}</description><language>${locale.lang}</language>
<atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
${posts.map((post) => `<item><title>${xmlEscape(stripHtml(titleFor(post, localeKey)))}</title><link>${absoluteUrlFor(localeKey, { post })}</link><guid isPermaLink="true">${absoluteUrlFor(localeKey, { post })}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${xmlEscape(summaryFor(post, localeKey, 220))}</description><category>${xmlEscape(categoryFor(post, locale))}</category></item>`).join("\n")}
</channel></rss>`;
  fs.writeFileSync(path.join(localeRoot, "feed.xml"), feed);
  const searchIndex = revampSearchIndex(buildSearchEntries(localeKey),localeKey,localeRoot).map(entry=>localeKey==='zh-hans' ? Object.fromEntries(Object.entries(entry).map(([key,value])=>[key,typeof value==='string' ? normaliseSimplifiedCopy(value) : value])) : entry);
  const localizedSearchIndex = localizePersonalName(JSON.stringify(searchIndex, null, 2), localeKey);
  fs.writeFileSync(path.join(localeRoot, "search-index.json"), `${localizedSearchIndex}\n`);
  const inlineSearchIndex = localizePersonalName(JSON.stringify(searchIndex), localeKey)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
  fs.writeFileSync(path.join(localeRoot, "search-index-inline.js"), `window.SEARCH_INDEX=${inlineSearchIndex};\n`);
}

fs.writeFileSync(path.join(root, ".nojekyll"), "");
const sitemapEntries = [
  ...Object.keys(locales).flatMap(localeKey=>["contributions","professional-learning"].map(pageName=>absoluteUrlFor(localeKey,{pageType:pageName,pageName}))),
  ...Object.keys(locales).map(localeKey => absoluteUrlFor(localeKey, {pageType:"contact", pageName:"contact"})),
  new URL("cardiorespiratory/breath-sounds/index.html", siteBase).href,
  ...Object.keys(locales).map(localeKey=>absoluteUrlFor(localeKey,{pageType:'simulation-debrief-guide',pageName:'simulation-debrief-guide'})),
  ...Object.keys(locales).flatMap(localeKey => ["publications"].map(pageName => absoluteUrlFor(localeKey,{pageType:pageName,pageName}))),
  ...Object.keys(locales).map(localeKey=>new URL((localeKey==='en'?'':localeKey+'/')+'student/privacy.html',siteBase).href),
  ...Object.keys(locales).map(localeKey => absoluteUrlFor(localeKey, {pageName: "privacy", pageType: "privacy"})),
  ...Object.keys(locales).map(localeKey => absoluteUrlFor(localeKey, { pageName: "skills-lab", pageType: "skills-lab" })),
  absoluteUrlFor("en", { pageType: "home" }),
  absoluteUrlFor("en", { pageName: "about", pageType: "about" }),
  absoluteUrlFor("en", { pageName: "research", pageType: "research" }),
  absoluteUrlFor("en", { pageName: "teaching", pageType: "teaching" }),
  absoluteUrlFor("en", { pageName: "media", pageType: "media" }),
  absoluteUrlFor("en", { pageName: "resources", pageType: "resources" }),
  absoluteUrlFor("en", { pageName: "writing", pageType: "writing" }),
  absoluteUrlFor("en", { pageType: "notes" }),
  absoluteUrlFor("en", { pageType: "ai-literacy-check", pageName: "ai-literacy-check" }),
  absoluteUrlFor("en", { pageType: "reasoning-runner", pageName: "reasoning-runner" }),
  absoluteUrlFor("en", { pageType: "clinical-readiness-lab", pageName: "clinical-readiness-lab" }),
  new URL("goniometry/index.html", siteBase).toString(),
  new URL("elbow-goniometry/", siteBase).toString(),
  new URL("ankle-goniometry/", siteBase).toString(),
  new URL("shoulder-goniometry/", siteBase).toString(),
  new URL("shoulder-rotation-goniometry/", siteBase).toString(),
  new URL("hip-goniometry/", siteBase).toString(),
  new URL("knee-goniometry/", siteBase).toString(),
  new URL("cardiorespiratory/index.html", siteBase).toString(),
  new URL("cardiorespiratory/anterior-auscultation/index.html", siteBase).toString(),
  new URL("cardiorespiratory/posterior-auscultation/index.html", siteBase).toString(),
  new URL("cardiorespiratory/chest-expansion/index.html", siteBase).toString(),
  new URL("cardiorespiratory/chest-percussion/index.html", siteBase).toString(),
  new URL("typing-test/", siteBase).toString(),
  ...posts.map((post) => absoluteUrlFor("en", { post })),
  ...Object.keys(locales).filter((key) => key !== "en").flatMap((localeKey) => [
    absoluteUrlFor(localeKey, { pageType: "home" }),
    absoluteUrlFor(localeKey, { pageType: "notes" }),
    absoluteUrlFor(localeKey, { pageType: "about", pageName: "about" }),
    absoluteUrlFor(localeKey, { pageType: "research", pageName: "research" }),
    absoluteUrlFor(localeKey, { pageType: "teaching", pageName: "teaching" }),
    absoluteUrlFor(localeKey, { pageType: "media", pageName: "media" }),
    absoluteUrlFor(localeKey, { pageType: "resources", pageName: "resources" }),
    absoluteUrlFor(localeKey, { pageType: "writing", pageName: "writing" }),
    absoluteUrlFor(localeKey, { pageType: "ai-literacy-check", pageName: "ai-literacy-check" }),
    absoluteUrlFor(localeKey, { pageType: "reasoning-runner", pageName: "reasoning-runner" }),
    absoluteUrlFor(localeKey, { pageType: "clinical-readiness-lab", pageName: "clinical-readiness-lab" }),
    ...posts.map((post) => absoluteUrlFor(localeKey, { post })),
  ]),
];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(sitemapEntries)].map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(root, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: https://yutakwing.github.io/TakWing/sitemap.xml\n");
console.log(`Generated merged local site with ${posts.length} posts in ${Object.keys(locales).length} languages`);

publishPublicGames(root);

// Append a translated reasoning prompt to each playable activity after generation.
for(const entry of learningCases){
 const translated=!entry[0].includes('/');
 for(const locale of translated?['en','zh-hant','zh-hans']:['en']){
  const file=path.join(root,locale==='en'?'':locale,entry[0]);
  let html=fs.readFileSync(file,'utf8');
  html=html.replace(/<details class="learning-check"[\s\S]*?<\/details>/g,'');
  const prefix=path.relative(path.dirname(file),root).split(path.sep).join('/')||'.';
  if(!html.includes('mini-game-learning.css'))html=html.replace('</head>',`<link rel="stylesheet" href="${prefix}/assets/css/mini-game-learning.css?v=20261206"></head>`);
  if(!html.includes('mini-game-learning.js'))html=html.replace('</body>',`<script src="${prefix}/assets/js/mini-game-learning.js?v=20261206" defer></script></body>`);
  html=html.replace(/<script[^>]*src="[^"]*skills-game-ui\.js[^>]*><\/script>/g,'');
  html=html.replace('</body>',`<script src="${prefix}/assets/js/skills-game-ui.js?v=20261206-design" defer></script></body>`);
  html=html.replace('</main>',learningMarkup(entry,locale)+'</main>');
  fs.writeFileSync(file,html);
 }
}

for(const entry of learningCases){
 for(const locale of !entry[0].includes('/')?['','zh-hant/','zh-hans/']:['']){
  const file=path.join(root,locale+entry[0]);let html=fs.readFileSync(file,'utf8');
  html=html.replace(/(src="[^"?]*(?:game|common|reasoning-runner|clinical-readiness-lab|ai-literacy-check|goniometry-keyboard)\.js)(?:\?[^" ]*)?"/g,'$1?v=20261206-design"');
  html=html.replace(/(href="[^"?]*\.css)(?:\?[^" ]*)?"/g,'$1?v=20261206-design"');
  fs.writeFileSync(file,html);
 }
}

applyActivityNavigation(root);
