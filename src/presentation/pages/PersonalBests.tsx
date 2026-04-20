import { useState } from 'react';
import { usePersonalBest } from '../../application/personalBest/PersonalBestContext';
import { format } from 'date-fns';
import { Trophy } from 'lucide-react';
import './PersonalBests.css';

const PersonalBests = () => {
  const { updatePersonalBest, getRankedPersonalBests } = usePersonalBest();
  const [exerciseName, setExerciseName] = useState('');
  const [weight, setWeight] = useState('');
  const rankedPersonalBests = getRankedPersonalBests();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exerciseName || !weight) return;

    const newPersonalBest = {
      exerciseName,
      weight: parseFloat(weight),
      date: new Date().toISOString(),
    };

    updatePersonalBest(newPersonalBest);
    setExerciseName('');
    setWeight('');
  };

  return (
    <div className="personal-bests-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Personal Bests</h1>
          <p className="page-subtitle">Track your top lifts as individual stats cards, not a data table.</p>
        </div>
      </div>

      <div className="personal-bests-container">
        <div className="personal-bests-form-container">
          <h2 className="section-title">Add New Personal Best</h2>
          <form onSubmit={handleSubmit} className="personal-bests-form">
            <div className="form-group">
              <label htmlFor="exercise-name">Exercise Name</label>
              <input
                id="exercise-name"
                type="text"
                value={exerciseName}
                onChange={(e) => setExerciseName(e.target.value)}
                placeholder="e.g., Bench Press"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g., 100"
                min="0"
                step="0.5"
                className="form-input"
                required
              />
            </div>
            <button type="submit" className="button button-primary">
              Add Personal Best
            </button>
          </form>
        </div>

        <div className="personal-bests-list-container">
          <div className="personal-bests-list-header">
            <h2 className="section-title">Your Personal Bests</h2>
            <span className="section-meta">{rankedPersonalBests.length} tracked lifts</span>
          </div>

          {rankedPersonalBests.length > 0 ? (
            <div className="personal-bests-grid">
              {rankedPersonalBests.map((pb) => {
                return (
                  <article key={`${pb.exerciseName}-${pb.date}`} className="personal-best-card">
                    <div className="personal-best-card-top">
                      <h3>{pb.exerciseName}</h3>
                      <span className="personal-best-icon" aria-hidden="true">
                        <Trophy size={16} />
                      </span>
                    </div>

                    <div className="personal-best-weight">
                      <span className="personal-best-value">{pb.weight}</span>
                      <span className="personal-best-unit">kg</span>
                    </div>

                    <div className="personal-best-footer">
                      <span className="personal-best-date">
                        {format(new Date(pb.date), 'MMM d, yyyy')}
                      </span>
                      <span className="personal-best-status">Current PR</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty-state">No personal bests recorded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalBests; 