import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { buildLocalePath, type RouteId, type SupportedLocale } from '../i18n/config';

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  locale: SupportedLocale;
  routeId: RouteId;
  hash?: string;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

export function AppLink({
  locale,
  routeId,
  hash,
  onNavigate,
  onClick,
  children,
  ...rest
}: AppLinkProps) {
  const href = buildLocalePath(locale, routeId, hash);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onNavigate(routeId, hash, locale);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
