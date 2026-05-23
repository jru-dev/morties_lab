'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Character } from '@/types/rickmorty';

export default function SearchPage() {

  const [characters, setCharacters] = useState<Character[]>([]);

  const [name, setName] = useState('');

  const [status, setStatus] = useState('');

  const [gender, setGender] = useState('');

  const [loading, setLoading] = useState(false);

  async function searchCharacters() {

    try {

      setLoading(true);

      let url =
        `https://rickandmortyapi.com/api/character/?name=${name}&status=${status}&gender=${gender}`;

      const res = await fetch(url);

      const data = await res.json();

      setCharacters(data.results || []);

    } catch (error) {

      setCharacters([]);

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {

    searchCharacters();

  }, [name, status, gender]);

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        Buscar Personajes
      </h1>

      <div className="grid md:grid-cols-3 gap-4 mb-8">

        <input
          type="text"
          placeholder="Buscar por nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 rounded-lg"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-3 rounded-lg"
        >

          <option value="">Todos los estados</option>

          <option value="alive">Alive</option>

          <option value="dead">Dead</option>

          <option value="unknown">Unknown</option>

        </select>

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="border p-3 rounded-lg"
        >

          <option value="">Todos los géneros</option>

          <option value="female">Female</option>

          <option value="male">Male</option>

          <option value="genderless">Genderless</option>

          <option value="unknown">Unknown</option>

        </select>

      </div>

      {loading && (

        <p className="text-center text-2xl">
          Cargando...
        </p>

      )}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {characters.map((character) => (

          <Link
            key={character.id}
            href={`/characters/${character.id}`}
          >

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">

              <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="w-full"
              />

              <div className="p-4">

                <h2 className="text-xl font-bold">
                  {character.name}
                </h2>

                <p>{character.status}</p>

                <p>{character.gender}</p>

              </div>

            </div>

          </Link>

        ))}

      </div>

      {!loading && characters.length === 0 && (

        <p className="text-center text-2xl mt-10">
          No se encontraron personajes
        </p>

      )}

    </div>
  );
}