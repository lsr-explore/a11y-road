export const newTabLinkProps = {
  target: '_blank',
  rel: 'noopener',
  'aria-description': 'Opens in a new tab',
};

export const isLearningResourceHref = (href?: string) =>
  href !== undefined && /^\/(?:tutorial|criteria-map)(?:[/?#]|$)/.test(href);
