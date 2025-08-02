import { useState, useEffect } from 'react';
import PokeCard from './assets/components/PokeCard/PokeCard';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

const App = () => {
  const [pokemons, setPokemons] = useState([]);
  const type = [
    {
      name: 'normal',
      color: '#b3b382'
    },
    {
      name: 'fighting',
      color: '#bb2f26'
    },
    {
      name: 'flying',
      color: '#ad94f8'
    },
    {
      name: 'poison',
      color: '#a542a5'
    },
    {
      name: 'ground',
      color: '#e7c872'
    },
    {
      name: 'rock',
      color: '#a5944a'
    },
    {
      name: 'bug',
      color: '#a4ad4a'
    },
    {
      name: 'ghost',
      color: '#735a9c'
    },
    {
      name: 'steel',
      color: '#bdbdd6'
    },
    {
      name: 'fire',
      color: '#f78432'
    },
    {
      name: 'water',
      color: '#6b94f7'
    },
    {
      name: 'grass',
      color: '#7cce52'
    },
    {
      name: 'electric',
      color: '#fed730'
    },
    {
      name: 'psychic',
      color: '#ff608d'
    },
    {
      name: 'ice',
      color: '#9cdede'
    },
    {
      name: 'dragon',
      color: '#7339ff'
    },
    {
      name: 'dark',
      color: '#735a4a'
    },
    {
      name: 'fairy',
      color: '#f170f1'
    },
    {
      name: 'stellar',
      color: 'linear-gradient(to right, #FF0000, #FFA500, #FFFF00, #008000, #0000FF, #4B0082, #EE82EE);'
    },
    {
      name: 'unknown',
      color: '#6ac694'
    }
  ]

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1302&offset=0')
      .then(response => response.json())
      .then(data => {
        const results = data.results;
        const pokemonPromises = results.map(item => {
          return fetch(item.url)
            .then(response => response.json());
        });

         Promise.all(pokemonPromises)
          .then(pokemonData => {
            setPokemons(pokemonData);
          });

      });
    }, []);
    console.log(pokemons)
    console.log(type)
  return (
    <>
      <Container>
        <Grid container spacing={4}>
            {pokemons.map(pokemon => {
              return (
                <PokeCard
                  key={pokemon.id}
                  image={pokemon.sprites.other.home.front_default}
                  name={pokemon.name}
                  id={pokemon.id}
                  type1={pokemon.types[0]?.type.name}
                  type2={pokemon.types[1]?.type.name}
                />
              )
            })}
        </Grid>
      </Container>
    </>
  )
}

export default App;
