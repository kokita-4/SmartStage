// SmartStage-Quartz-27
import { useEffect, useState } from 'react';

import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage
} from './services/stageService';

import Header from './components/Header';
import StageCard from './components/StageCard';
import './App.css';

function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStage, setSelectedStage] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVille, setSelectedVille] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    titre: '',
    entreprise: '',
    ville: '',
    domaine: '',
    duree: '',
    description: ''
  });

  useEffect(() => {
    getStages()
      .then(data => setStages(data))
      .catch(() => setError('Erreur de chargement des offres'))
      .finally(() => setLoading(false));
  }, []);

  const villes = [...new Set(stages.map(stage => stage.ville))];

  const filteredStages = stages.filter(stage => {
    const matchesTitle = stage.titre
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesVille =
      selectedVille === '' || stage.ville === selectedVille;

    return matchesTitle && matchesVille;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedVille('');
  };

  const resetForm = () => {
    setFormData({
      titre: '',
      entreprise: '',
      ville: '',
      domaine: '',
      duree: '',
      description: ''
    });

    setEditingId(null);
    setFormError('');
    setShowForm(false);
  };
  const handleShowDetails = async (stage) => {
    try {
      const details = await getStageById(stage.id);
      setSelectedStage(details);
    } catch (error) {
      alert('Erreur lors du chargement des détails');
    }
  }; 
  const handleAddStage = async (e) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        const updatedStage = await updateStage(editingId, formData);

        setStages(prev =>
          prev.map(stage =>
            stage.id === editingId ? updatedStage : stage
          )
        );
      } else {
        const newStage = await createStage(formData);

        setStages(prev => [...prev, newStage]);
      }

      resetForm();
    } catch (error) {
      setFormError(error.message);
    }
  };

  const handleEditStage = (stage) => {
    setFormData({
      titre: stage.titre,
      entreprise: stage.entreprise,
      ville: stage.ville,
      domaine: stage.domaine,
      duree: stage.duree,
      description: stage.description
    });

    setEditingId(stage.id);
    setFormError('');
    setShowForm(true);
  };

  const handleDeleteStage = async (id) => {
    const confirmed = window.confirm(
      'Voulez-vous vraiment supprimer cette offre ?'
  ); 
 
    

    if (!confirmed) return;

    try {
      await deleteStage(id);

      setStages(prev => prev.filter(stage => stage.id !== id));

      if (selectedStage?.id === id) {
        setSelectedStage(null);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <h2>Chargement...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <Header />
  

      <button
        onClick={() => {
          resetForm();
          setShowForm(true);
        }}
      >
        + Ajouter une offre
      </button>

      {showForm && (
        <form onSubmit={handleAddStage}>
          <h2>
            {editingId !== null
              ? 'Modifier une offre'
              : 'Ajouter une offre de stage'}
          </h2>

          {Object.keys(formData).map(field => (
            <div key={field}>
              <label>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>

              {field === 'description' ? (
                <textarea
                  required
                  value={formData[field]}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      [field]: e.target.value
                    })
                  }
                />
              ) : (
                <input
                  required
                  value={formData[field]}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      [field]: e.target.value
                    })
                  }
                />
              )}
            </div>
          ))}

          {formError && <p>{formError}</p>}

          <button type="submit">
            {editingId !== null ? 'Enregistrer les modifications' : 'Ajouter'}
          </button>

          <button type="button" onClick={resetForm}>
            Annuler
          </button>
        </form>
      )}

      <section className="hero">
        <h1>Trouvez votre prochain stage</h1>
        <p>
          Découvrez les meilleures opportunités de stage
          et développez vos compétences professionnelles.
        </p>
      </section>

      <h2 className="section-title">
        Nos offres de stage ({filteredStages.length})
      </h2>

      <div className="search-controls">
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedVille}
          onChange={e => setSelectedVille(e.target.value)}
        >
          <option value="">Toutes les villes</option>

          {villes.map(ville => (
            <option key={ville} value={ville}>
              {ville}
            </option>
          ))}
        </select>

        <button onClick={resetFilters}>
          Réinitialiser
        </button>
      </div>

      <div className="stages">
        {filteredStages.length > 0 ? (
          filteredStages.map(stage => (
            <StageCard
              key={stage.id}
              stage={stage}
              onDetails={setSelectedStage}
              onEdit={handleEditStage}
              onDelete={handleDeleteStage}
            />
          ))
        ) : (
          <p>Aucune offre ne correspond à votre recherche.</p>
        )}
      </div>

      {selectedStage && (
        <div className="details">
          <h2>{selectedStage.titre}</h2>
          <p><strong>Entreprise :</strong> {selectedStage.entreprise}</p>
          <p><strong>Ville :</strong> {selectedStage.ville}</p>
          <p><strong>Domaine :</strong> {selectedStage.domaine}</p>
          <p><strong>Durée :</strong> {selectedStage.duree}</p>
          <p>{selectedStage.description}</p>

          <button onClick={() => setSelectedStage(null)}>
            Fermer
          </button>
        </div>
      )}
    </div>
  );
}

export default App;