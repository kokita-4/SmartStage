// SmartStage-Quartz-27

function StageCard({ stage, onDetails, onEdit, onDelete }) {
  return (
    <div className="card">
      <span className="badge">{stage.domaine}</span>

      <h3>{stage.titre}</h3>

      <p><strong>Entreprise :</strong> {stage.entreprise}</p>
      <p><strong>Ville :</strong> {stage.ville}</p>
      <p><strong>Durée :</strong> {stage.duree}</p>

      <p>{stage.description}</p>

      <button onClick={() => onDetails(stage)}>
        Voir les détails
      </button>

      <button onClick={() => onEdit(stage)}>
        Modifier
      </button>

      <button onClick={() => onDelete(stage.id)}>
        Supprimer
      </button>
    </div>
  );
}

export default StageCard;