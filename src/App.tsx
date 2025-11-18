import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { HabitTracker } from './components/HabitTracker';
import { MoodLogger } from './components/MoodLogger';
import { WellnessTracker } from './components/WellnessTracker';
import type { View } from './types';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'habits':
        return <HabitTracker />;
      case 'mood':
        return <MoodLogger />;
      case 'wellness':
        return <WellnessTracker />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="app">
        <header className="app-header">
          <h1>Mind & Body</h1>
          <p className="tagline">Track your wellness journey</p>
        </header>
        <main className="app-main">
          {renderView()}
        </main>
        <Navigation currentView={currentView} onViewChange={setCurrentView} />
      </div>
    </AppProvider>
  );
}

export default App;
