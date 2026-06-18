import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Moon, Sun, Menu, X, LayoutDashboard, Briefcase, Mail, Linkedin, Globe, FileText } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import FuturisticBackground from './FuturisticBackground';
import { useTranslation } from 'react-i18next';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'hi', name: 'हिन्दी' }
  ];

  const currentLang = i18n.language?.substring(0, 2) || 'en';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'm':
          setIsOpen((prev) => !prev);
          break;
        case 'c':
          navigate('/contact');
          break;
        case 'd':
          setTheme(theme === 'dark' ? 'light' : 'dark');
          break;
        case 'h':
          navigate('/');
          break;
        case 'r':
          navigate('/resume');
          break;
        case 'a':
          if (isAdmin) navigate('/admin');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, setTheme, theme, isAdmin]);

  const navLinks = [
    { name: t('portfolio'), path: '/', icon: Briefcase, shortcut: 'H' },
    { name: t('resume'), path: '/resume', icon: FileText, shortcut: 'R' },
    { name: t('contact'), path: '/contact', icon: Mail, shortcut: 'C' },
  ];

  if (isAdmin) {
    navLinks.push({ name: t('admin'), path: '/admin', icon: LayoutDashboard, shortcut: 'A' });
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 relative">
      <FuturisticBackground />
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-[#0a0f1c]/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
               <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                 Saurav.AI
               </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center space-x-1.5 text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400',
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'
                    )
                  }
                  title={`Shortcut: ${link.shortcut}`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.name}</span>
                  <kbd className="hidden lg:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono font-medium rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {link.shortcut}
                  </kbd>
                </NavLink>
              ))}

              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex items-center justify-center p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                title="Toggle Dark Mode (Shortcut: D)"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <kbd className="hidden lg:inline-block ml-2 px-1.5 py-0.5 text-[10px] font-mono font-medium rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0a0f1c] text-slate-500">
                  D
                </kbd>
              </button>

              <div className="relative group/lang">
                <button
                  className="flex items-center justify-center p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  title="Select Language"
                >
                  <Globe className="w-4 h-4" />
                  <span className="ml-2 text-xs font-semibold uppercase">{currentLang}</span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-32 bg-white dark:bg-slate-800 rounded-md shadow-lg overflow-hidden z-20 opacity-0 invisible translate-y-2 group-hover/lang:visible group-hover/lang:opacity-100 group-hover/lang:translate-y-0 transition-all border border-slate-200 dark:border-slate-700">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => i18n.changeLanguage(lang.code)}
                      className={cn(
                        "block w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50",
                        currentLang === lang.code ? "text-blue-600 dark:text-blue-400 font-bold" : "text-slate-700 dark:text-slate-300"
                      )}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:hidden flex items-center space-x-2">
               <div className="relative group/mobile-lang">
                 <button
                   className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                   title="Select Language"
                 >
                   <Globe className="w-4 h-4" />
                 </button>
                 <div className="absolute right-0 top-full mt-2 w-32 bg-white dark:bg-slate-800 rounded-md shadow-lg overflow-hidden z-20 opacity-0 invisible translate-y-2 group-hover/mobile-lang:visible group-hover/mobile-lang:opacity-100 group-hover/mobile-lang:translate-y-0 transition-all border border-slate-200 dark:border-slate-700">
                   {languages.map((lang) => (
                     <button
                       key={lang.code}
                       onClick={() => i18n.changeLanguage(lang.code)}
                       className={cn(
                         "block w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50",
                         currentLang === lang.code ? "text-blue-600 dark:text-blue-400 font-bold" : "text-slate-700 dark:text-slate-300"
                       )}
                     >
                       {lang.name}
                     </button>
                   ))}
                 </div>
               </div>
               <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-600 dark:text-slate-400 focus:outline-none flex items-center"
                title="Toggle Menu (Shortcut: M)"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a0f1c] px-4 pt-2 pb-4 space-y-4"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium',
                    isActive ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  )
                }
              >
                <link.icon className="w-5 h-5" />
                <span>{link.name}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full flex flex-col">
        {children}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 mt-20 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="mailto:sauravmishra7681@gmail.com" className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/saurav-mishra7681" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        <p>© 2026 Saurav Mishra. All rights reserved.</p>
      </footer>
    </div>
  );
}
