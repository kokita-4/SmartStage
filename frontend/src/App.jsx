import { useEffect, useState } from 'react';
import { getStages } from './services/stageService';
import './App.css';

function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getStages()
      .then(data => setStages(data))
      .catch(() => setError('Erreur de chargement des offres'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2 className="loading">Chargement...</h2>;
  if (error) return <h2 className="loading">{error}</h2>;

  return (
    <div className="container">

      <header className="header">
        <div className="logo">SmartStage.</div>
      </header>

      <section className="hero">
        <h1>Trouvez votre prochain stage</h1>
        <p>
          Découvrez les meilleures opportunités de stage
          et développez vos compétences professionnelles.
        </p>
      </section>

      <h2 className="section-title">
        Nos offres de stage ({stages.length})
      </h2>

      <div className="stages">
        {stages.map(stage => (
          <div className="card" key={stage.id}>
            <span className="badge">{stage.domaine}</span>

            <h3>{stage.titre}</h3>

            <p><strong>Entreprise :</strong> {stage.entreprise}</p>
            <p><strong>Ville :</strong> {stage.ville}</p>
            <p><strong>Durée :</strong> {stage.duree}</p>

            <p>{stage.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;