import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { mainNav } from '../../content/site';
import { pillars } from '../../content/pillars';
import { cn } from '../../utils/format';
import Button from '../common/Button';
import Logo from './Logo';

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('button')?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg lg:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="frame flex h-16 shrink-0 items-center justify-between border-b border-line">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-md border border-line"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="frame flex-1 py-6">
            <ul>
              {mainNav.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn('flex min-h-14 items-center font-display text-[1.75rem] tracking-[-0.02em]', isActive ? 'text-fg' : 'text-muted')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-1">
              {pillars.map((pillar) => (
                <li key={pillar.id}>
                  <NavLink
                    to={`/what-we-do/${pillar.id}`}
                    onClick={onClose}
                    className="flex min-h-11 items-center gap-2.5 text-muted hover:text-fg"
                  >
                    <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: pillar.color }} />
                    {pillar.title}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Button to="/contact" onClick={onClose} className="mt-10 w-full">
              Let’s talk
            </Button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
