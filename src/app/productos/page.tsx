import Producto from "@/components/Producto";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

interface ProductoInterface{
    id: string;
    title: string;
    image: string;
    price: number;
}

export const metadata: Metadata = {
  title: "Productos de Tienda",
  description: "Una página de ejemplo mostrando productos de una API.",
};

export default async function Productos() {
    const getData = async () =>{
       const resp = await fetch('https://fakestoreapi.com/products/')
       const data = await resp.json();
       return data as ProductoInterface[];//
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
                <Producto key={el.id} id={el.id} />
            ))}
        </div>
    </div>
  );
}