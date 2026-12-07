import type { MDXComponents } from 'mdx/types';
import {
  isLearningResourceHref,
  newTabLinkProps,
} from './src/components/layout/learning-resource-links';

export const useMDXComponents = (components: MDXComponents): MDXComponents => {
  return {
    a: ({ href, children, ...props }) => (
      <a href={href} {...props} {...(isLearningResourceHref(href) ? newTabLinkProps : undefined)}>
        {children}
      </a>
    ),
    ...components,
  };
};
