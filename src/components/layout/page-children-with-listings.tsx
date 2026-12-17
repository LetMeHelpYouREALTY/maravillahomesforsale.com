'use client';

import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import OfficeListingsSection from '@/components/sections/office-listings-section';

function isJsonLdScript(child: ReactNode): boolean {
  return (
    isValidElement(child) &&
    child.type === 'script' &&
    typeof child.props === 'object' &&
    child.props !== null &&
    'type' in child.props &&
    child.props.type === 'application/ld+json'
  );
}

function isArticleWrapper(child: ReactNode): child is ReactElement {
  return isValidElement(child) && child.type === 'article';
}

/**
 * Inserts the office listings widget directly under the page hero on inner routes.
 * Skips leading JSON-LD scripts; for a single `<article>` child, shows listings
 * after PageMediaBanner and before article body.
 */
export default function PageChildrenWithListings({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  if (pathname === '/') {
    return <>{children}</>;
  }

  const nodes = Children.toArray(children);
  if (nodes.length === 0) {
    return <OfficeListingsSection />;
  }

  const nonScriptNodes = nodes.filter((node) => !isJsonLdScript(node));

  if (
    nonScriptNodes.length === 1 &&
    isArticleWrapper(nonScriptNodes[0])
  ) {
    return (
      <>
        <OfficeListingsSection />
        {children}
      </>
    );
  }

  let heroEndIndex = 0;
  for (let i = 0; i < nodes.length; i += 1) {
    if (isJsonLdScript(nodes[i])) {
      continue;
    }
    heroEndIndex = i + 1;
    break;
  }

  return (
    <>
      {nodes.slice(0, heroEndIndex)}
      <OfficeListingsSection />
      {nodes.slice(heroEndIndex)}
    </>
  );
}