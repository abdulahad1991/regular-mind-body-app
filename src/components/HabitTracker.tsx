import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getLast7Days, generateId } from '../utils/date';
import type { Habit } from '../types';

export function HabitTracker() {
  const { state, dispatch } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newHabit, setNewHabit] = useState<{ name: string; icon: string; category: 'mind' | 'body' }>({ name: '', icon: '⭐', category: 'mind' });

  const last7Days = getLast7Days();

  const toggleHabit = (habitId: string, date: string) => {
    dispatch({ type: 'TOGGLE_HABIT', habitId, date });
  };

  const addHabit = () => {
    if (!newHabit.name.trim()) return;

    const habit: Habit = {
      id: generateId(),
      name: newHabit.name.trim(),
      icon: newHabit.icon,
      category: newHabit.category,
      completedDates: [],
    };

    dispatch({ type: 'ADD_HABIT', habit });
    setNewHabit({ name: '', icon: '⭐', category: 'mind' });
    setShowAddForm(false);
  };

  const deleteHabit = (habitId: string) => {
    if (confirm('Delete this habit?')) {
      dispatch({ type: 'DELETE_HABIT', habitId });
    }
  };

  const mindHabits = state.habits.filter(h => h.category === 'mind');
  const bodyHabits = state.habits.filter(h => h.category === 'body');

  const icons = ['⭐', '🧘', '📝', '📚', '💪', '🤸', '🚶', '🏃', '🚴', '🧠', '💤', '🎯'];

  return (
    <div className="habit-tracker">
      <div className="section-header">
        <h2>Habit Tracker</h2>
        <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Habit'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-habit-form">
          <input
            type="text"
            placeholder="Habit name"
            value={newHabit.name}
            onChange={e => setNewHabit({ ...newHabit, name: e.target.value })}
          />
          <div className="icon-selector">
            {icons.map(icon => (
              <button
                key={icon}
                className={`icon-btn ${newHabit.icon === icon ? 'selected' : ''}`}
                onClick={() => setNewHabit({ ...newHabit, icon })}
              >
                {icon}
              </button>
            ))}
          </div>
          <select
            value={newHabit.category}
            onChange={e => setNewHabit({ ...newHabit, category: e.target.value as 'mind' | 'body' })}
          >
            <option value="mind">Mind</option>
            <option value="body">Body</option>
          </select>
          <button className="btn-primary" onClick={addHabit}>Add Habit</button>
        </div>
      )}

      <div className="habit-section">
        <h3>🧠 Mind</h3>
        <div className="habit-grid">
          <div className="habit-header">
            <span className="habit-name-col">Habit</span>
            {last7Days.map(date => (
              <span key={date} className="day-col">
                {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            ))}
            <span className="action-col"></span>
          </div>
          {mindHabits.map(habit => (
            <div key={habit.id} className="habit-row">
              <span className="habit-name-col">
                {habit.icon} {habit.name}
              </span>
              {last7Days.map(date => (
                <button
                  key={date}
                  className={`day-check ${habit.completedDates.includes(date) ? 'checked' : ''}`}
                  onClick={() => toggleHabit(habit.id, date)}
                >
                  {habit.completedDates.includes(date) ? '✓' : ''}
                </button>
              ))}
              <button className="btn-delete" onClick={() => deleteHabit(habit.id)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="habit-section">
        <h3>💪 Body</h3>
        <div className="habit-grid">
          <div className="habit-header">
            <span className="habit-name-col">Habit</span>
            {last7Days.map(date => (
              <span key={date} className="day-col">
                {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            ))}
            <span className="action-col"></span>
          </div>
          {bodyHabits.map(habit => (
            <div key={habit.id} className="habit-row">
              <span className="habit-name-col">
                {habit.icon} {habit.name}
              </span>
              {last7Days.map(date => (
                <button
                  key={date}
                  className={`day-check ${habit.completedDates.includes(date) ? 'checked' : ''}`}
                  onClick={() => toggleHabit(habit.id, date)}
                >
                  {habit.completedDates.includes(date) ? '✓' : ''}
                </button>
              ))}
              <button className="btn-delete" onClick={() => deleteHabit(habit.id)}>×</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
