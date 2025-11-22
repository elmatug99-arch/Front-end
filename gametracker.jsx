
import React from 'react';
export default function TarjetaJuego({ game }) {
  return (
    <div className="card">
      <img src={game.coverUrl || '/placeholder.png'} alt={game.title} />
      <h3>{game.title}</h3>
      <p>Horas: {game.hoursPlayed}</p>
      <p>Puntuación: {game.rating || '—'}</p>
      <div>
        <button>Editar</button>
        <button>Eliminar</button>
      </div>
    </div>
  );
}