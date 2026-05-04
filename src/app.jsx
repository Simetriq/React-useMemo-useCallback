import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [counter, setCounter] = useState(0);

  // Cargar Pokémon (solo primeros 30 para que sea más rápido y simple)
  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=50')
      .then(res => res.json())
      .then(async data => {
        const detailed = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url);
            const details = await res.json();
            return {
              id: details.id,
              name: details.name,
              sprite: details.sprites.front_default,
            };
          })
        );
        setPokemons(detailed);
        setLoading(false);
      });
  }, []);

  // useMemo: filtrar Pokémon solo cuando cambie search o pokemons
  const filteredPokemons = useMemo(() => {
    console.log('Filtrando Pokémon...');
    if (!search) return pokemons;
    return pokemons.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [pokemons, search]);

  // useCallback: memorizar la función de búsqueda
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="app">
      <h1>Pokédex simple</h1>
      
      <div className="bar">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          onChange={handleSearch}
          className="search"
        />
        <button onClick={() => setCounter(c => c + 1)}>
          Click: {counter}
        </button>
      </div>

      <p>Mostrando {filteredPokemons.length} de {pokemons.length} Pokémon</p>

      <div className="lista">
        {filteredPokemons.map(p => (
          <div key={p.id} className="card">
            <img src={p.sprite} alt={p.name} />
            <span>{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;