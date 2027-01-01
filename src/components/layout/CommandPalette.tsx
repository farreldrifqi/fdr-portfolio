import {
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  Copy,
  Download,
  FileText,
  Home,
  Languages,
  Layers,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '@/data/profile';
import { useCopyEmail } from '@/hooks/useCopyEmail';
import { useLanguage } from '@/i18n/LanguageContext';
import { scrollToTarget } from '@/lib/scroll';
import { cn } from '@/lib/utils';

interface CommandItem {
  id: string;
  group: 'navigate' | 'actions' | 'external';
  label: string;
  keywords: string;
  icon: ReactNode;
  shortcut?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { copy, locale, toggleLocale } = useLanguage();
  const { copied, copyEmail } = useCopyEmail(PROFILE.email);
  const location = useLocation();
  const navigate = useNavigate();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const optionPrefix = useId();
  const groupPrefix = useId();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const close = useCallback(() => {
    onOpenChange(false);
    setQuery('');
    setActiveIdx(0);
  }, [onOpenChange]);

  const jumpToSection = useCallback(
    (sectionId: string) => {
      close();
      if (location.pathname === '/') {
        scrollToTarget(`#${sectionId}`);
        window.history.replaceState(null, '', `/#${sectionId}`);
      } else {
        navigate(`/#${sectionId}`);
      }
    },
    [close, location.pathname, navigate],
  );

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  // Sync native <dialog> top-layer modal state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'go-home',
        group: 'navigate',
        label: copy.commandPalette.goHome,
        keywords: 'home beranda top hero start',
        icon: <Home className="h-4 w-4" aria-hidden="true" />,
        action: () => {
          close();
          if (location.pathname === '/') {
            scrollToTarget(0);
          } else {
            navigate('/');
          }
        },
      },
      {
        id: 'go-about',
        group: 'navigate',
        label: copy.commandPalette.goAbout,
        keywords: 'about tentang manifesto bio education cv experience',
        icon: <User className="h-4 w-4" aria-hidden="true" />,
        action: () => jumpToSection('about'),
      },
      {
        id: 'go-work',
        group: 'navigate',
        label: copy.commandPalette.goWork,
        keywords: 'work projects karya portfolio javara spotlight',
        icon: <Briefcase className="h-4 w-4" aria-hidden="true" />,
        action: () => jumpToSection('work'),
      },
      {
        id: 'open-javara',
        group: 'navigate',
        label: copy.commandPalette.openJavara,
        keywords: 'javara events culture case study capstone dicoding',
        icon: <FileText className="h-4 w-4" aria-hidden="true" />,
        action: () => {
          close();
          navigate('/work/javara-events');
        },
      },
      {
        id: 'go-capabilities',
        group: 'navigate',
        label: copy.commandPalette.goCapabilities,
        keywords: 'capabilities skills stack tech react typescript figma',
        icon: <Layers className="h-4 w-4" aria-hidden="true" />,
        action: () => jumpToSection('capabilities'),
      },
      {
        id: 'go-contact',
        group: 'navigate',
        label: copy.commandPalette.goContact,
        keywords: 'contact email hire internship freelance message',
        icon: <Mail className="h-4 w-4" aria-hidden="true" />,
        action: () => jumpToSection('contact'),
      },
      {
        id: 'toggle-lang',
        group: 'actions',
        label: copy.commandPalette.toggleLanguage,
        keywords: 'language bahasa indonesia english id en translate',
        icon: <Languages className="h-4 w-4" aria-hidden="true" />,
        shortcut: locale === 'en' ? 'ID' : 'EN',
        action: () => {
          toggleLocale();
          close();
        },
      },
      {
        id: 'copy-email',
        group: 'actions',
        label: copied ? copy.commandPalette.emailCopied : copy.commandPalette.copyEmail,
        keywords: 'copy email address farrelrifqi02 gmail clipboard',
        icon: copied ? (
          <Check className="h-4 w-4 text-success" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        ),
        action: () => {
          void copyEmail();
        },
      },
      {
        id: 'download-cv',
        group: 'actions',
        label: copy.commandPalette.downloadCv,
        keywords: 'cv resume pdf download ats',
        icon: <Download className="h-4 w-4" aria-hidden="true" />,
        action: () => {
          window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer');
          close();
        },
      },
      {
        id: 'open-linkedin',
        group: 'external',
        label: copy.commandPalette.openLinkedin,
        keywords: 'linkedin social profile network',
        icon: <Compass className="h-4 w-4" aria-hidden="true" />,
        action: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          close();
        },
      },
      ...(PROFILE.links.github
        ? [
            {
              id: 'open-github',
              group: 'external' as const,
              label: copy.commandPalette.openGithub,
              keywords: 'github code repository source javara',
              icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
              action: () => {
                window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
                close();
              },
            },
          ]
        : []),
    ],
    [copy, locale, copied, copyEmail, toggleLocale, close, jumpToSection, location.pathname, navigate],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const matches = commands.filter(
      (item) => item.label.toLowerCase().includes(q) || item.keywords.includes(q),
    );
    // Prioritize direct label matches over secondary keyword matches
    return matches.sort((a, b) => {
      const aLabel = a.label.toLowerCase().includes(q) ? 0 : 1;
      const bLabel = b.label.toLowerCase().includes(q) ? 0 : 1;
      return aLabel - bLabel;
    });
  }, [commands, query]);

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const activeCommand = filtered[safeActiveIdx];
  const activeOptionId = activeCommand ? `${optionPrefix}-${activeCommand.id}` : undefined;

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeOptionId]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIdx((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIdx((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (event.key === 'Home' && filtered.length > 0) {
      event.preventDefault();
      setActiveIdx(0);
    } else if (event.key === 'End' && filtered.length > 0) {
      event.preventDefault();
      setActiveIdx(filtered.length - 1);
    } else if (event.key === 'Enter' && activeCommand) {
      event.preventDefault();
      activeCommand.action();
    }
  };

  const groupLabels: Record<CommandItem['group'], string> = {
    navigate: copy.commandPalette.groupNavigate,
    actions: copy.commandPalette.groupActions,
    external: copy.commandPalette.groupExternal,
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={copy.commandPalette.dialogLabel}
      className="command-dialog"
      onClose={close}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          close();
        }
      }}
    >
      <div className="flex max-h-[80dvh] flex-col overflow-hidden rounded-2xl border border-border-hairline bg-bg-surface shadow-2xl">
        {/* Search header (WAI-ARIA 1.2 Combobox) */}
        <div className="flex items-center gap-3 border-b border-border-hairline px-4 py-2.5 focus-within:ring-2 focus-within:ring-inset focus-within:ring-accent">
          <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={copy.commandPalette.placeholder}
            aria-label={copy.commandPalette.placeholder}
            className="min-h-11 w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label={copy.commandPalette.hintClose}
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border-input text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Polite status announcement for clipboard action inside modal */}
        <div role="status" aria-live="polite" className="sr-only">
          {copied ? copy.commandPalette.emailCopied : ''}
        </div>

        {/* Unified ARIA Listbox (no nested interactive elements inside role="option") */}
        <div
          id={listboxId}
          role="listbox"
          aria-label={copy.commandPalette.dialogLabel}
          className="overflow-y-auto p-2"
          data-lenis-prevent
        >
          {filtered.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-text-muted">
              {copy.commandPalette.empty}
            </p>
          ) : (
            (['navigate', 'actions', 'external'] as const).map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;
              const groupLabelId = `${groupPrefix}-${group}`;

              return (
                <div
                  key={group}
                  role="group"
                  aria-labelledby={groupLabelId}
                  className="mb-2 last:mb-0"
                >
                  <p
                    id={groupLabelId}
                    className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-text-muted"
                  >
                    {groupLabels[group]}
                  </p>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const flatIndex = filtered.indexOf(item);
                      const isActive = flatIndex === safeActiveIdx;
                      const optionId = `${optionPrefix}-${item.id}`;

                      return (
                        <div
                          key={item.id}
                          id={optionId}
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIdx(flatIndex)}
                          onClick={item.action}
                          className={cn(
                            'flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors',
                            isActive
                              ? 'bg-accent-soft text-accent'
                              : 'text-text-primary hover:bg-bg-subtle',
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className={isActive ? 'text-accent' : 'text-text-muted'}>
                              {item.icon}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          {item.shortcut ? (
                            <span className="rounded-md border border-border-hairline bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-text-muted">
                              {item.shortcut}
                            </span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard hints footer */}
        <div className="flex items-center justify-between border-t border-border-hairline bg-bg-canvas px-4 py-2.5 font-mono text-[11px] text-text-muted">
          <div className="flex items-center gap-4">
            <span>↑↓ {copy.commandPalette.hintNavigate}</span>
            <span>↵ {copy.commandPalette.hintSelect}</span>
          </div>
          <span>ESC {copy.commandPalette.hintClose}</span>
        </div>
      </div>
    </dialog>
  );
}
