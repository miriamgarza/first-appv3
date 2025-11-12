import Pokemon from "@/components/Pokemon";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

interface PokemonInterface{
    name: string;
}

export const metadata: Metadata = {
  title: "Pokémons",
  description: "Esto es una página de ejemplo de pokémons",
};

export default async function Pokemons() {
    const getData = async () =>{
       const resp = await fetch('https://pokeapi.co/api/v2/pokemon/')
       const data = await resp.json();
       return data.results as PokemonInterface[];
    }
    const data = await getData();

    // if (!data){
    //     return <p>Cargando...</p>
    // }

    // const data = [{
    //     name: 'bulbasaur'
    // },{
    //     name: 'ivysaur'
    // },{
    //     name: 'venusaur'
    // },{
    //     name: 'charmander'
    // },{
    //     name: 'charmeleon'
    // },{
    //     name: 'charizard'
    // }]
  return (
    // <div>
    //     <ul className="p-20">
    //         {
    //             data.map(el => (
    //                 <li className="cursor-pointer text-blue-500 underline" key={el.name}><Link href={`/pokemons/${el.name}`}>{el.name}</Link></li>
    //             ))
    //         }            
    //     </ul>
    // </div>
    //  <li><Link href="/pokemons/pokemon 1">pokemon 2</Link></li>
    // <li><Link href="/pokemons/pokemon 1">pokemon 3</Link></li>
    // <li><Link href="/pokemons/pokemon 1">pokemon 4</Link></li>
    // <li><Link href="/pokemons/pokemon 1">pokemon 5</Link></li> 
    <div className="p-20">
        <div className="flex flex-wrap w-full gap-2">
            {
                data?.map(el => (
                <Pokemon key={el.name} name={el.name} />
            ))}
        </div>
    </div>
  );
}