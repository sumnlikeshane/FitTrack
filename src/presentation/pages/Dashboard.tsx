import { useWorkout } from '../../application/workout/WorkoutContext';
import { usePersonalBest } from '../../application/personalBest/PersonalBestContext';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, Dumbbell, Trophy } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { getRecentWorkouts, computeMetrics: computeWorkoutMetrics } = useWorkout();
  const { computeMetrics: computePersonalBestMetrics } = usePersonalBest();

  const recentWorkouts = getRecentWorkouts(5);

  const workoutMetrics = computeWorkoutMetrics();
  const personalBestMetrics = computePersonalBestMetrics();

  const stats = [
    {
      key: 'workouts',
      label: 'Total Workouts',
      value: workoutMetrics.totalWorkouts,
      icon: Activity,
    },
    {
      key: 'exercises',
      label: 'Total Exercises',
      value: workoutMetrics.totalExercises,
      icon: Dumbbell,
    },
    {
      key: 'personal-bests',
      label: 'Personal Bests',
      value: personalBestMetrics.totalPersonalBests,
      icon: Trophy,
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Track progress with clean, actionable workout insights.</p>
        </div>
        <Link to="/workout" className="button button-primary">
          <ArrowUpRight size={16} aria-hidden="true" />
          Log Workout
        </Link>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article key={stat.key} className="stat-card">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-number">{stat.value}</span>
              <span className="stat-icon" aria-hidden="true">
                <Icon size={24} />
              </span>
            </article>
          );
        })}
      </div>

      <div className="recent-workouts">
        <div className="recent-workouts-header">
          <h2 className="section-title">Recent Workouts</h2>
          <span className="section-meta">Last {recentWorkouts.length} sessions</span>
        </div>

        {recentWorkouts.length > 0 ? (
          <div className="workout-list">
            {recentWorkouts.map((workout) => (
              <article key={workout.id} className="workout-card">
                <div className="workout-timeline-marker" aria-hidden="true" />
                <div className="workout-body">
                  <div className="workout-date">
                    {format(new Date(workout.date), 'MMM d, yyyy')}
                  </div>
                  <h3 className="workout-title">
                    {workout.exercises.length > 0 ? workout.exercises[0].name : 'Workout Session'}
                    {workout.exercises.length > 1 ? ` +${workout.exercises.length - 1} more` : ''}
                  </h3>

                  <div className="workout-exercises">
                    {workout.exercises.slice(0, 3).map((exercise) => (
                      <div key={exercise.id} className="exercise-item">
                        <span className="exercise-name">{exercise.name}</span>
                        <span className="exercise-detail">
                          {exercise.sets} sets x {exercise.reps} reps @ {exercise.weight} kg
                        </span>
                      </div>
                    ))}
                    {workout.exercises.length > 3 && (
                      <div className="exercise-item exercise-more">
                        +{workout.exercises.length - 3} additional exercises
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">No workouts logged yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 