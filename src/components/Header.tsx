import {useEffect, useState} from 'react';
import type {NavItem} from '../content/siteContent';

interface HeaderProps {
  brandName: string;
  navigation: NavItem[];
  primaryCta: {
    label: string;
    href: string;
  };
}

export function Header({brandName, navigation, primaryCta}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#181818]/95 border-b border-[#424242]/50">
      <div className="site-container h-16 md:h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={closeMenu}
          className="wordmark text-[20px] md:text-[22px] leading-none text-[#FFFFFF] whitespace-nowrap shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center"
        >
          {brandName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden min-[800px]:flex items-center gap-8"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-[15px] leading-none text-[#C9C9C9] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden min-[800px]:flex items-center shrink-0">
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center h-[44px] md:h-[48px] px-6 rounded-full bg-[#FFFFFF] text-[#181818] hover:bg-[#C9C9C9] transition-colors duration-[160ms] text-[15px] font-semibold leading-none whitespace-nowrap shrink-0"
          >
            {primaryCta.label}
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="min-[800px]:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 text-[15px] font-medium text-[#FFFFFF] hover:text-[#C9C9C9] transition-colors duration-[160ms] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="min-[800px]:hidden bg-[#181818] border-t border-[#424242]"
        >
          <ul className="site-container py-4 flex flex-col">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-[#424242]/60 last:border-b-0">
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center min-h-[48px] text-[17px] font-medium text-[#FFFFFF] hover:text-[#C9C9C9] transition-colors duration-[160ms]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4 pb-2">
              <a
                href={primaryCta.href}
                onClick={closeMenu}
                className="inline-flex items-center justify-center h-[52px] px-6 rounded-full bg-[#FFFFFF] text-[#181818] hover:bg-[#C9C9C9] transition-colors duration-[160ms] text-[15px] font-semibold leading-none whitespace-nowrap"
              >
                {primaryCta.label}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
