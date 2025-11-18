import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getToday, generateId, getLast7Days } from '../utils/date';
import type { WellnessLog } from '../types';

export function WellnessTracker() {
  const { state, dispatch } = useApp();
  const today = getToday();
  const last7Days = getLast7Days();

  const todayLog = state.wellnessLogs.find(l => l.date === today);

  const [waterIntake, setWaterIntake] = useState(todayLog?.waterIntake || 0);
  const [sleepHours, setSleepHours] = useState(todayLog?.sleepHours || 7);
  const [exerciseMinutes, setExerciseMinutes] = useState(todayLog?.exerciseMinutes || 0);

  const saveWellnessLog = () => {
    const log: WellnessLog = {
      id: todayLog?.id || generateId(),
      date: today,
      waterIntake,
      sleepHours,
      exerciseMinutes,
    };
    dispatch({ type: 'ADD_WELLNESS_LOG', log });
  };

  const adjustWater = (amount: number) => {
    setWaterIntake(prev => Math.max(0, prev + amount));
  };

  const recentLogs = state.wellnessLogs
    .filter(l => last7Days.includes(l.date))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="wellness-tracker">
      <h2>Wellness Tracker</h2>

      <div className="wellness-form">
        <div className="wellness-card">
          <h3>💧 Water Intake</h3>
          <div className="water-counter">
            <button className="counter-btn" onClick={() => adjustWater(-1)}>-</button>
            <span className="water-value">{waterIntake}</span>
            <button className="counter-btn" onClick={() => adjustWater(1)}>+</button>
          </div>
          <span className="unit-label">glasses</span>
          <div className="water-glasses">
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className={`glass ${i < waterIntake ? 'filled' : ''}`}
              >
                💧
              </span>
            ))}
          </div>
        </div>

        <div className="wellness-card">
          <h3>😴 Sleep</h3>
          <div className="sleep-input">
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={sleepHours}
              onChange={e => setSleepHours(parseFloat(e.target.value))}
            />
            <span className="sleep-value">{sleepHours} hours</span>
          </div>
          <div className="sleep-quality">
            {sleepHours < 6 && <span className="quality-indicator poor">Need more sleep!</span>}
            {sleepHours >= 6 && sleepHours < 7 && <span className="quality-indicator fair">Fair</span>}
            {sleepHours >= 7 && sleepHours <= 9 && <span className="quality-indicator good">Optimal</span>}
            {sleepHours > 9 && <span className="quality-indicator fair">Maybe too much?</span>}
          </div>
        </div>

        <div className="wellness-card">
          <h3>🏃 Exercise</h3>
          <div className="exercise-input">
            <input
              type="number"
              min="0"
              max="300"
              value={exerciseMinutes}
              onChange={e => setExerciseMinutes(parseInt(e.target.value) || 0)}
            />
            <span className="unit-label">minutes</span>
          </div>
          <div className="exercise-progress">
            <div
              className="progress-bar"
              style={{ width: `${Math.min(100, (exerciseMinutes / 30) * 100)}%` }}
            />
          </div>
          <span className="goal-label">Goal: 30 min/day</span>
        </div>

        <button className="btn-primary btn-save" onClick={saveWellnessLog}>
          {todayLog ? 'Update Log' : 'Save Log'}
        </button>
      </div>

      <h3>Weekly Summary</h3>
      <div className="wellness-history">
        {recentLogs.length > 0 ? (
          <table className="wellness-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>💧 Water</th>
                <th>😴 Sleep</th>
                <th>🏃 Exercise</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map(log => (
                <tr key={log.id}>
                  <td>
                    {new Date(log.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td>{log.waterIntake} glasses</td>
                  <td>{log.sleepHours}h</td>
                  <td>{log.exerciseMinutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty-message">No wellness logs yet</p>
        )}
      </div>
    </div>
  );
}
