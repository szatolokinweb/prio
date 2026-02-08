import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  Trophy,
  FlaskConical,
  BarChart3,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Обзор' },
  { to: '/collection', icon: FolderOpen, label: 'Коллекция' },
  { to: '/rating', icon: Trophy, label: 'Рейтинг' },
  { to: '/test', icon: FlaskConical, label: 'Тест' },
  { to: '/stats', icon: BarChart3, label: 'Статистика' },
];

export function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-xl font-bold text-accent-600 dark:text-accent-400">
            Prio
          </h1>
          <nav className="flex gap-1 sm:gap-2">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
