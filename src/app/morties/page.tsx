import Link from "next/link";
import Image from "next/image";
import { CharacterResponse } from "@/types/rickmorty";

async function getCharacters() {

  const res = await fetch(
    "https://rickandmortyapi.com/api/character",
    {
      cache: "force-cache",
      next: {
        revalidate: 864000
      }
    }
  );

  if (!res.ok) {
    throw new Error("Error al cargar personajes");
  }

  return res.json();
}

export default async function CharactersPage() {

  const data: CharacterResponse = await getCharacters();

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8 text-center">
        Rick and Morty
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {data.results.map((character) => (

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
                priority={false}
              />

              <div className="p-4">

                <h2 className="text-xl font-bold">
                  {character.name}
                </h2>

                <p>{character.species}</p>

                <p>{character.status}</p>

              </div>
            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}