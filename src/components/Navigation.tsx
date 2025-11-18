import type { View } from '../types';

interface NavigationProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems: { view: View; label: string; icon: string }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: '📊' },
    { view: 'habits', label: 'Habits', icon: '✅' },
    { view: 'mood', label: 'Mood', icon: '😊' },
    { view: 'wellness', label: 'Wellness', icon: '💧' },
  ];

  return (
    <nav className="navigation">
      {navItems.map(item => (
        <button
          key={item.view}
          className={`nav-item ${currentView === item.view ? 'active' : ''}`}
          onClick={() => onViewChange(item.view)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
