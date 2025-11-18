import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getToday, generateId, getLast7Days } from '../utils/date';
import type { MoodEntry } from '../types';

export function MoodLogger() {
  const { state, dispatch } = useApp();
  const today = getToday();
  const last7Days = getLast7Days();

  const todayEntry = state.moodEntries.find(e => e.date === today);

  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(todayEntry?.mood || 3);
  const [energy, setEnergy] = useState<1 | 2 | 3 | 4 | 5>(todayEntry?.energy || 3);
  const [notes, setNotes] = useState(todayEntry?.notes || '');

  const moodOptions = [
    { value: 1, emoji: '😢', label: 'Very Low' },
    { value: 2, emoji: '😕', label: 'Low' },
    { value: 3, emoji: '😐', label: 'Neutral' },
    { value: 4, emoji: '🙂', label: 'Good' },
    { value: 5, emoji: '😄', label: 'Great' },
  ];

  const saveMoodEntry = () => {
    const entry: MoodEntry = {
      id: todayEntry?.id || generateId(),
      date: today,
      mood,
      energy,
      notes,
    };
    dispatch({ type: 'ADD_MOOD_ENTRY', entry });
  };

  const recentEntries = state.moodEntries
    .filter(e => last7Days.includes(e.date))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="mood-logger">
      <h2>Mood & Energy</h2>

      <div className="mood-form">
        <div className="mood-section">
          <h3>How are you feeling today?</h3>
          <div className="mood-selector">
            {moodOptions.map(option => (
              <button
                key={option.value}
                className={`mood-btn ${mood === option.value ? 'selected' : ''}`}
                onClick={() => setMood(option.value as 1 | 2 | 3 | 4 | 5)}
              >
                <span className="mood-emoji">{option.emoji}</span>
                <span className="mood-label">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="energy-section">
          <h3>Energy Level</h3>
          <div className="energy-slider">
            <input
              type="range"
              min="1"
              max="5"
              value={energy}
              onChange={e => setEnergy(parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5)}
            />
            <div className="energy-labels">
              <span>Low</span>
              <span>{energy}/5</span>
              <span>High</span>
            </div>
          </div>
        </div>

        <div className="notes-section">
          <h3>Notes (optional)</h3>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="How was your day? What affected your mood?"
            rows={3}
          />
        </div>

        <button className="btn-primary btn-save" onClick={saveMoodEntry}>
          {todayEntry ? 'Update Entry' : 'Save Entry'}
        </button>
      </div>

      <h3>Recent Entries</h3>
      <div className="mood-history">
        {recentEntries.length > 0 ? (
          recentEntries.map(entry => (
            <div key={entry.id} className="mood-entry">
              <div className="entry-date">
                {new Date(entry.date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric'
                })}
              </div>
              <div className="entry-mood">
                {moodOptions.find(m => m.value === entry.mood)?.emoji}
              </div>
              <div className="entry-energy">
                Energy: {entry.energy}/5
              </div>
              {entry.notes && (
                <div className="entry-notes">{entry.notes}</div>
              )}
            </div>
          ))
        ) : (
          <p className="empty-message">No recent mood entries</p>
        )}
      </div>
    </div>
  );
}
