import anduril from '../assets/brands/anduril.svg';
import anthropic from '../assets/brands/anthropic.svg';
import atlassian from '../assets/brands/atlassian.svg';
import canva from '../assets/brands/canva.png';
import defaultMark from '../assets/brands/default.svg';
import everlab from '../assets/brands/everlab.png';
import finguide from '../assets/brands/finguide.png';
import google from '../assets/brands/google.svg';
import linear from '../assets/brands/linear.png';
import mitti from '../assets/brands/mitti.svg';
import notion from '../assets/brands/notion.png';
import relevance from '../assets/brands/relevance.png';
import remitly from '../assets/brands/remitly.svg';
import stripe from '../assets/brands/stripe.png';
import uber from '../assets/brands/uber.svg';
import type { ThemeId } from '../types';

/**
 * Company app icons for the theme picker, taken from each company's own site (Default is Jake's
 * monogram; finguide is Jake's own app). Kept apart from registry.ts so Node scripts can import the registry without assets.
 */
export const themeLogos: Record<ThemeId, string> = {
  default: defaultMark,
  atlassian,
  notion,
  canva,
  stripe,
  uber,
  linear,
  relevance,
  everlab,
  remitly,
  anduril,
  anthropic,
  mitti,
  finguide,
  google,
};
