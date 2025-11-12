import Producto from "@/components/Producto";
import { Metadata } from "next";

interface Props{
  params: {
    id: string // Los parámetros de ruta SIEMPRE son strings
  }
}


export async function generateMetadata({params}: Props): Promise<Metadata> {
  const slug = (await params).id;
  return {
    title: `Producto - ${slug}`,
    description: `Esta es la información de nuestro producto ${slug}`,
  }
}

export default async function page(props: {params: {id: string}}) {
    const {id} = await props.params;
  return (
    <div>
        {/* <h1 className="font-bold text-2xl">{title}</h1> */}
        <Producto id={id}></Producto>
    </div>    
  );
}