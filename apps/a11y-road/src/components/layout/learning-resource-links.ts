export const newTabLinkProps = {
  target: '_blank',
  rel: 'noopener',
  'aria-description': 'Opens in a new tab',
};

export const isPlaybookHref = (href?: string | null) =>
  href != null && /^\/playbook(?:[/?#]|$)/.test(href);

export const isCriteriaMapHref = (href?: string) =>
  href !== undefined && /^\/criteria-map(?:[/?#]|$)/.test(href);
