import Image from "next/image";
import Link from "next/link";
import { Character } from "@/types/rickmorty";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

async function getCharacter(id: string): Promise<Character> {

  const res = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`,
    {
      next: {
        revalidate: 864000
      }
    }
  );

  if (!res.ok) {
    throw new Error("Personaje no encontrado");
  }

  return res.json();
}

export async function generateStaticParams() {

  const res = await fetch(
    "https://rickandmortyapi.com/api/character"
  );

  const data = await res.json();

  return data.results.map((character: Character) => ({
    id: character.id.toString(),
  }));
}

export default async function CharacterDetail({
  params
}: Props) {

  const { id } = await params;

  const character = await getCharacter(id);

  return (

    <div className="p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">

        <Image
          src={character.image}
          alt={character.name}
          width={500}
          height={500}
          className="w-full"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold mb-6">
            {character.name}
          </h1>

          <div className="space-y-3 text-lg">

            <p>
              <strong>Status:</strong>
              {" "}
              {character.status}
            </p>

            <p>
              <strong>Species:</strong>
              {" "}
              {character.species}
            </p>

            <p>
              <strong>Type:</strong>
              {" "}
              {character.type || "Unknown"}
            </p>

            <p>
              <strong>Gender:</strong>
              {" "}
              {character.gender}
            </p>

            <p>
              <strong>Origin:</strong>
              {" "}
              {character.origin.name}
            </p>

            <p>
              <strong>Location:</strong>
              {" "}
              {character.location.name}
            </p>

            <p>
              <strong>Episodios:</strong>
              {" "}
              {character.episode.length}
            </p>

          </div>

          <Link
            href="/characters"
            className="inline-block mt-8 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            ← Volver
          </Link>

        </div>

      </div>

    </div>
  );
}