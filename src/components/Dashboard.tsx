import { useApp } from '../context/AppContext';
import { getToday, getLast7Days } from '../utils/date';

export function Dashboard() {
  const { state } = useApp();
  const today = getToday();
  const last7Days = getLast7Days();

  const todayHabits = state.habits.filter(h => h.completedDates.includes(today));
  const completionRate = state.habits.length > 0
    ? Math.round((todayHabits.length / state.habits.length) * 100)
    : 0;

  const weeklyStats = last7Days.map(date => {
    const completed = state.habits.filter(h => h.completedDates.includes(date)).length;
    return { date, completed, total: state.habits.length };
  });

  const todayMood = state.moodEntries.find(e => e.date === today);
  const todayWellness = state.wellnessLogs.find(l => l.date === today);

  const moodEmojis = ['😢', '😕', '😐', '🙂', '😄'];

  return (
    <div className="dashboard">
      <h2>Today's Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Habits</h3>
          <div className="stat-value">{todayHabits.length}/{state.habits.length}</div>
          <div className="stat-label">{completionRate}% complete</div>
        </div>

        <div className="stat-card">
          <h3>Mood</h3>
          <div className="stat-value">
            {todayMood ? moodEmojis[todayMood.mood - 1] : '—'}
          </div>
          <div className="stat-label">
            {todayMood ? `Energy: ${todayMood.energy}/5` : 'Not logged'}
          </div>
        </div>

        <div className="stat-card">
          <h3>Water</h3>
          <div className="stat-value">
            {todayWellness ? `${todayWellness.waterIntake}` : '—'}
          </div>
          <div className="stat-label">glasses</div>
        </div>

        <div className="stat-card">
          <h3>Sleep</h3>
          <div className="stat-value">
            {todayWellness ? `${todayWellness.sleepHours}h` : '—'}
          </div>
          <div className="stat-label">last night</div>
        </div>
      </div>

      <h3>Weekly Habit Progress</h3>
      <div className="weekly-chart">
        {weeklyStats.map(day => (
          <div key={day.date} className="day-bar">
            <div
              className="bar-fill"
              style={{
                height: day.total > 0 ? `${(day.completed / day.total) * 100}%` : '0%'
              }}
            />
            <span className="day-label">
              {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
            </span>
          </div>
        ))}
      </div>

      <h3>Today's Completed Habits</h3>
      <div className="completed-habits">
        {todayHabits.length > 0 ? (
          todayHabits.map(habit => (
            <span key={habit.id} className="habit-badge">
              {habit.icon} {habit.name}
            </span>
          ))
        ) : (
          <p className="empty-message">No habits completed yet today</p>
        )}
      </div>
    </div>
  );
}
