import Pokemon from "@/components/Pokemon";
import { Metadata } from "next";

interface Props{
  params: {
    name: string
  }
}


export async function generateMetadata({params}: Props): Promise<Metadata> {
  const slug = (await params).name;
  return {
    title: `Pokémon - ${slug}`,
    description: `Esto es la información de nuestro pokémon ${slug}`,
  }
}

export default async function page(props: {params: {name: string}}) {
    const {name} = await props.params;
  return (
    <div>
        <h1 className="font-bold text-2xl">{name}</h1>
        <Pokemon name={name}></Pokemon>
    </div>    
  );
}