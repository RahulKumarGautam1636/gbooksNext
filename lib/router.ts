'use client';
/**
 * React Router DOM compatibility shim for Next.js App Router.
 * Re-exports Next.js navigation hooks with react-router-dom compatible API.
 */
import { useRouter, useSearchParams as useNextSearchParams, usePathname } from 'next/navigation';
import NextLink from 'next/link';
import React from 'react';
import type { ReadonlyURLSearchParams } from 'next/navigation';

type LinkProps = React.PropsWithChildren<
  Omit<React.ComponentPropsWithoutRef<typeof NextLink>, 'href'> & {
    to?: React.ComponentPropsWithoutRef<typeof NextLink>['href'];
    href?: React.ComponentPropsWithoutRef<typeof NextLink>['href'];
  }
>;

type NavigateOptions = {
  replace?: boolean;
};

/**
 * Link component compatible with react-router-dom's <Link to=...>.
 * Accepts both href and to so migrated code works without changes.
 */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  function Link({ to, href, children, ...props }, ref) {
    return React.createElement(NextLink, { href: (href ?? to ?? '#'), ref, ...props }, children);
  }
);
Link.displayName = 'Link';

export { useParams } from 'next/navigation';

/**
 * useSearchParams returns [searchParams, noop] to match react-router-dom array destructuring.
 */
export function useSearchParams() {
  const nextParams = useNextSearchParams();
  const params: ReadonlyURLSearchParams | URLSearchParams = nextParams ?? new URLSearchParams();
  return [params, () => {}] as const;
}

/** useNavigate compatible with react-router-dom */
export function useNavigate() {
  const router = useRouter();
  return (to: string | number, options?: NavigateOptions) => {
    if (typeof to === 'number') {
      if (to === -1) router.back();
      else if (to === 1) router.forward();
      return;
    }
    if (options?.replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  };
}

/** useLocation compatible with react-router-dom */
export function useLocation() {
  const pathname = usePathname();
  const searchParams = useNextSearchParams();
  return {
    pathname,
    search: searchParams?.toString() ? '?' + searchParams.toString() : '',
    hash: '',
    state: undefined,
    key: 'default',
  };
}

/** Outlet - renders nothing, children are handled by Next.js router */
export function Outlet() {
  return null;
}

/** data is not available in Next.js */
export const data = undefined;