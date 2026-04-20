import { useWorkoutTemplate } from '../../application/workoutTemplate/WorkoutTemplateContext';
import './Templates.css';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Templates = () => {
  const { templates, deleteTemplate } = useWorkoutTemplate();
  const navigate = useNavigate();

  return (
    <div className="templates-page">
      <div className="templates-header">
        <h1 className="page-title">Workout Templates</h1>
        <button 
          className="button button-primary" 
          onClick={() => navigate('/workout')}
        >
          Create New Routine
        </button>
      </div>

      <div className={`templates-grid ${templates.length === 0 ? 'templates-grid-empty' : ''}`}>
        {templates.length > 0 ? (
          templates.map((template) => (
            <div key={template.id} className="template-card">
              <h3>{template.name}</h3>
              <ul className="template-exercises">
                {template.exercises.map((ex, i) => (
                  <li key={i}>
                    {ex.name} — {ex.sets}x{ex.reps} @ {ex.weight}kg
                  </li>
                ))}
              </ul>
              <div className="template-actions">
                <button
                  className="button button-icon template-delete-button"
                  onClick={() => deleteTemplate(template.id)}
                  title="Delete Template"
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="templates-empty-state">
            <p className="empty-state">No templates saved yet. Create a routine in the Workout Log and save it!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Templates;
