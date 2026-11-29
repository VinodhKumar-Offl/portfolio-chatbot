import { siteLinks } from '../siteLinks.js';
import { awards, certifications } from './evidence.js';

export const TOPMATE_URL = siteLinks.topmate;
export const UDEMY_URL = siteLinks.udemy;
export const CONTACT_EMAIL = siteLinks.email;

const resumeCertifications = [
  'AWS Certified Machine Learning Specialty',
  'AWS Certified AI Practitioner',
  'Oracle Cloud Infrastructure 2025 AI Foundations Associate',
  'Snyk Certified Implementation Professional',
  'Google Cloud Associate Cloud Engineer',
  'Microsoft Certified: Azure Administrator Associate',
  'Prisma Certified Cloud Security Engineer (PCCSE)',
];

export function isGuidanceBookingQuestion(question) {
  const text = String(question || '');
  return /\b(book|booking|schedule|reserve|appointment|session|sign up)\b/i.test(text)
    && /(career guidance|career advice|mentor(?:ing|ship)?|r[eé]sum[eé] review|mock interview|topmate)/i.test(text);
}

export function guidanceBookingAnswer() {
  return `Book career guidance with Vinodh on Topmate: ${TOPMATE_URL}\nOpen his profile, choose a session, and select an available time.`;
}

export function getKnownAnswer(question) {
  const text = String(question || '').trim();
  if (!text) return null;

  const mentionsGuidance = /(career guidance|career advice|mentor(?:ing|ship)?|r[eé]sum[eé] review|mock interview|topmate)/i.test(text);
  const mentionsCourses = /\b(udemy|online courses?|video courses?)\b/i.test(text);
  const mentionsGuestLectures = /\b(guest lectures?|guest speaker|speaking session)\b/i.test(text);
  const mentionsAwards = /\b(awards?|recognition)\b/i.test(text);
  const mentionsCertifications = /\b(certifications?|badges?|credentials?)\b/i.test(text);
  if (mentionsGuidance && mentionsCourses && /\b(and|also|both|plus)\b/i.test(text)) {
    return `For career guidance, resume review, or mock interviews, book through Topmate: ${TOPMATE_URL}\nFor courses, see Vinodh's Udemy instructor profile: ${UDEMY_URL}`;
  }
  if (mentionsGuidance && mentionsGuestLectures && /\b(and|also|both|plus)\b/i.test(text)) {
    return `Career guidance and mentoring sessions are available through Topmate: ${TOPMATE_URL}\nFor a guest lecture invitation, email ${CONTACT_EMAIL} with the topic, audience, preferred date, and format.`;
  }
  if (mentionsGuidance && /\b(websites?|web apps?|mobile apps?|AI projects?|freelance)\b/i.test(text)
      && /\b(and|also|both|plus)\b/i.test(text)) {
    return `Vinodh takes freelance website, web app, and AI projects; share your brief through the project enquiry form or email ${CONTACT_EMAIL}. For career guidance or mentoring, book a session on Topmate: ${TOPMATE_URL}`;
  }
  if (/\blinkedin\b/i.test(text) && /\bgithub\b/i.test(text) && /\b(and|also|both|plus)\b/i.test(text)) {
    return `LinkedIn: ${siteLinks.linkedin}\nGitHub: ${siteLinks.github}`;
  }
  if (mentionsCertifications && mentionsAwards && /\b(and|also|both|plus)\b/i.test(text)) {
    return `Vinodh's portfolio shows ${certifications.length} credentials, including the Oracle Cloud Infrastructure Certified Architect Associate, and these awards:\n${awards.map(item => `- ${item.title}`).join('\n')}\nSee the Certifications section for the complete badge list.`;
  }
  if (isGuidanceBookingQuestion(text)) return guidanceBookingAnswer();

  if (/\b(price|pricing|cost|fee|fees|rate|rates)\b/i.test(text)
      && mentionsGuidance) {
    return `Current session prices and available times are shown on Vinodh's Topmate profile: ${TOPMATE_URL}`;
  }

  if (/\b(price|pricing|cost|fee|fees)\b/i.test(text) && /\b(courses?|udemy|classes)\b/i.test(text)) {
    return `Check Vinodh's Udemy instructor profile for current course prices and availability: ${UDEMY_URL}`;
  }

  if (/\btopmate\b/i.test(text) && /\b(link|profile|where|how|find|visit|open)\b/i.test(text)) {
    return `Vinodh's Topmate profile is ${TOPMATE_URL}\nUse it to explore career guidance and other available sessions.`;
  }

  if (/\blinkedin\b/i.test(text) && /\b(link|profile|where|how|find|connect)\b/i.test(text)) {
    return `Connect with Vinodh on LinkedIn: ${siteLinks.linkedin}`;
  }

  if (/\bgithub\b/i.test(text) && /\b(link|profile|where|how|find|code)\b/i.test(text)) {
    return `Explore Vinodh's GitHub profile: ${siteLinks.github}`;
  }

  if (/(career guidance|career advice|mentor(?:ing|ship)?|r[eé]sum[eé] review|mock interview)/i.test(text)
      && /\b(offer|offers|provide|provides|available|help|what|does|can)\b/i.test(text)) {
    return `Vinodh offers career guidance, resume review, and mock interview support through Topmate. Explore the current sessions and availability here: ${TOPMATE_URL}`;
  }

  if (/\b(udemy|online courses?|video courses?)\b/i.test(text) && /\b(where|how|find|watch|enroll|enrol|buy|link|profile|take)\b/i.test(text)) {
    return `Find Vinodh's current courses on his Udemy instructor profile: ${UDEMY_URL}\nCheck the profile for current topics, availability, and pricing.`;
  }

  if (/\budemy\b/i.test(text)) return `Vinodh publishes learning content on Udemy. See his instructor profile for current courses and details: ${UDEMY_URL}`;

  if (/\b(youtube|video channel|channel link)\b/i.test(text) && /\b(link|channel|where|how|find|watch|subscribe|videos?)\b/i.test(text)) {
    return 'Vinodh plans to share teaching videos on YouTube, but a public channel link has not been provided yet. You can explore his guest lectures and learning content on this portfolio.';
  }
  if (/\byoutube\b/i.test(text)) return 'Vinodh plans to publish teaching videos on YouTube, but a public channel link has not been provided yet.';

  if (/(OCI|Oracle Cloud Infrastructure)/i.test(text) && /\b(architect associate|architect certification)\b/i.test(text)
      && /\b(certified|certification|have|has|earned|badge)\b/i.test(text)) {
    return 'Yes. Vinodh has the Oracle Cloud Infrastructure Certified Architect Associate credential. Its 2026 badge is shown in the Certifications section of this portfolio.';
  }

  if (/\b(certifications?|badges?)\b/i.test(text) && /\b(what|which|list|have|has|earned|show|resume)\b/i.test(text)) {
    const onResume = /\b(?:resume|résumé)\b/i.test(text);
    const names = onResume ? resumeCertifications : certifications.map(item => item.title);
    return `${onResume ? 'Certifications listed on Vinodh’s resume' : 'Credentials shown on this portfolio'}:\n${names.map(name => `- ${name}`).join('\n')}`;
  }

  if (/\b(awards?|recognition)\b/i.test(text) && /\b(what|which|list|has|received|won|show)\b/i.test(text)) {
    return `Vinodh's awards and recognition include:\n${awards.map(item => `- ${item.title}`).join('\n')}`;
  }

  if (/\b(website|web app|mobile app|ai project|ai assistant|freelance|hire|project)\b/i.test(text)
      && /\b(hire|contact|enquiry|enquire|inquiry|quote|pricing|price|cost|rate|discuss|start|build for me)\b/i.test(text)) {
    return `Vinodh takes freelance website, web app, and AI projects. To discuss yours, use the project enquiry form on this site or email ${CONTACT_EMAIL}. Share what you want to build and who it is for. Pricing depends on the scope.`;
  }

  if (/\b(guest lecture|guest speaker|speaking session|invite.*(teach|speak))\b/i.test(text)
      && /\b(book|invite|contact|arrange|request|schedule|how|available|availability)\b/i.test(text)) {
    return `To invite Vinodh for a guest lecture or technical session, email ${CONTACT_EMAIL} with the topic, audience, preferred date, and format.`;
  }
  if (/\b(guest lectures?|teaching sessions?)\b/i.test(text) && /\b(does|give|given|what|where|teach|taught)\b/i.test(text)) {
    return `Yes. Vinodh gives guest lectures and has taught C programming at Dr. N.G.P. Institute of Technology. He also mentors students in programming, projects, and career preparation. To invite him for a session, email ${CONTACT_EMAIL}.`;
  }

  if (/\b(contact|email|reach|get in touch)\b/i.test(text) && /\b(vinodh|you|him|his|your)\b/i.test(text)) {
    return `Email Vinodh at ${CONTACT_EMAIL}. For career guidance, book through Topmate: ${TOPMATE_URL}`;
  }

  if (/\b(can|could|will|does)\b/i.test(text) && /\b(build|develop|create|make)\b/i.test(text)
      && /\b(websites?|web apps?)\b/i.test(text)) {
    return `Yes. Vinodh takes freelance website, web app, and AI projects. Share what you need through the project enquiry form on this site or email ${CONTACT_EMAIL}.`;
  }

  if (/\b(what|which|tell me about)\b/i.test(text) && /\b(ai projects?|ai work|ai services?|artificial intelligence)\b/i.test(text)
      && /\b(take on|offer|build|do|work|projects?)\b/i.test(text)) {
    return 'Vinodh takes on useful AI work such as assistants, integrations, and automation for websites and apps. His engineering work also includes Bedrock knowledge retrieval and Oracle SQL model tuning. For a freelance project, share the problem and desired outcome through the enquiry form or by email.';
  }

  if (/\b(how long|how many years|duration|tenure|how much time)\b/i.test(text)
      && /\b(oracle|deloitte)\b/i.test(text)) {
    if (/\boracle\b/i.test(text) && /\bdeloitte\b/i.test(text)) {
      return 'Vinodh worked at Deloitte from October 2024 to April 2026, about 1 year and 6 months. He started at Oracle in May 2026 and remains there; the Oracle duration depends on the current date.';
    }
    if (/\bdeloitte\b/i.test(text)) return 'Vinodh worked at Deloitte from October 2024 to April 2026, about 1 year and 6 months.';
    return 'Vinodh started at Oracle in May 2026 and remains an Associate Advanced Services Engineer there.';
  }

  if (/\b(current|now|present)\b/i.test(text) && /\b(job|role|company|employer|work|working)\b/i.test(text)) {
    return 'Vinodh currently works at Oracle as an Associate Advanced Services Engineer. He previously worked at Deloitte in Cyber – Enterprise Security.';
  }

  if (/\b(primary|main|strongest)\b/i.test(text) && /\b(cloud|platform)\b/i.test(text)) {
    return 'AWS is Vinodh’s primary cloud platform. He also has experience with Oracle Cloud Infrastructure, Google Cloud, and Azure.';
  }

  if (/\b(oracle|deloitte)\b/i.test(text) && /\b(built|build|worked|work|experience|did)\b/i.test(text)
      && !/\b(compare|in detail|detailed|explain|technical|step by step)\b/i.test(text)) {
    if (/\boracle\b/i.test(text) && /\bdeloitte\b/i.test(text)) {
      return 'At Oracle, Vinodh works on Oracle SQL model tuning, telemetry analytics, and OCI network validation. Previously at Deloitte, he built AWS Security Lake pipelines, security automation, dashboards, GCP data pipelines, and Bedrock knowledge retrieval.';
    }
    if (/\bdeloitte\b/i.test(text)) {
      return 'Yes. Vinodh worked at Deloitte in Cyber – Enterprise Security from October 2024 to April 2026. His work included AWS Security Lake pipelines, Prisma Cloud policy migration, GCP security data pipelines, dashboards, and Bedrock knowledge retrieval.';
    }
    return 'Vinodh is an Associate Advanced Services Engineer at Oracle, where he works on Oracle SQL model tuning, telemetry analytics, and OCI network validation.';
  }

  if (/\b(education|degree|college|cgpa)\b/i.test(text) && /\b(what|where|which|his|vinodh|did)\b/i.test(text)) {
    return "Vinodh has a Bachelor's Degree in Computer Science from SNS College of Technology, with a CGPA of 9.37.";
  }

  return null;
}
