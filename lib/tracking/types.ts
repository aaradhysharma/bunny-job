/**
 * Shape of a single recorded click.
 *
 * Two kinds of "where" are captured:
 *   - where on the page   -> section / target / normalized x,y coordinates
 *   - where in the world  -> coarse geo (country / region / city) + referrer
 *
 * Nothing here identifies a person: no IP address is stored, no cookies are
 * set, and the session id is a random per-tab value that dies with the tab.
 */

/** What the visitor clicked, as sent by the browser. */
export type ClickPayload = {
  /** ms since epoch, taken on the client at click time */
  ts: number;
  /** random per-tab id, so a visit can be read as a sequence */
  sid: string;
  /** pathname of the page that was clicked on */
  path: string;
  /** nearest ancestor section id, e.g. "matrix" - the "where" on the page */
  section: string | null;
  /** short CSS-ish description of the clicked element, e.g. 'a.link-underline' */
  target: string;
  /** trimmed visible text of the element, capped, for readable reports */
  label: string;
  /** href if a link was clicked (mailto:/https:/#anchor), else null */
  href: string | null;
  /** click point as a fraction of the full document, 0..1 - heatmap coords */
  nx: number;
  ny: number;
  /** viewport size, so a heatmap can be split by breakpoint */
  vw: number;
  vh: number;
  /** host only of document.referrer, e.g. "www.linkedin.com" */
  referrer: string | null;
};

/** A stored click: the payload plus what the server could tell about origin. */
export type ClickRecord = ClickPayload & {
  /** ms since epoch, taken on the server when the beacon landed */
  receivedAt: number;
  /** ISO 3166-1 alpha-2, from the CDN edge header, e.g. "US" */
  country: string | null;
  /** region / state code, from the CDN edge header */
  region: string | null;
  city: string | null;
};
