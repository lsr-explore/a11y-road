import type { MDXComponents } from 'mdx/types';
import {
  isCriteriaMapHref,
  newTabLinkProps,
} from './src/components/layout/learning-resource-links';

export const useMDXComponents = (components: MDXComponents): MDXComponents => {
  return {
    a: ({ href, children, ...props }) => (
      <a href={href} {...props} {...(isCriteriaMapHref(href) ? newTabLinkProps : undefined)}>
        {children}
      </a>
    ),
    ...components,
  };
};
