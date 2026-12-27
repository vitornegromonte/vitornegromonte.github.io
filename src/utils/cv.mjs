// Shared CV data, rendered inline on /about and /pt/about. The downloadable version is the
// static public/cv.pdf, which does not update when this data changes.
// Source of truth: src/content/cv.json (English) and src/content/cv.pt.json (Portuguese).
import cvData from '../content/cv.json';
import cvPt from '../content/cv.pt.json';

// getCv('pt') returns the Portuguese CV; anything else returns the English one.
export const getCv = (locale) => (locale === 'pt' ? cvPt : cvData);

export const experience = cvData.experience;
export const education = cvData.education;
export const teaching = cvData.teaching;
export const awards = cvData.awards;
export const extracurricular = cvData.extracurricular;
export const skills = cvData.skills;
