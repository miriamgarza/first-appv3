'use client';
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Producto({id}: {id: string}) {
    //const [data, setData] = useState<null | {name: string}>(null);
    const [data, setData] = useState<null | {id: number, title: string, image: string, price: number}>(null);
    const [counter, setCounter] = useState(0);

    // useEffect(() => {
    //   console.log('aqui');
    // }, [counter]);
    // useEffect(() => {
    //   console.log('aqui');
    // }, []); //al dejar el arreglo vacio le estamos diciendo que nuewstro componente
    // //solo se va a ejecutar al inicio de la aplicación charmander
     useEffect(() => {
      fetch("https://fakestoreapi.com/products/"+id)
      .then((resp) => resp.json())
      .then((data) => {
        //console.log(data);
        setData(data);
      })
      .catch(console.error);
    }, [id]); 

  //throw new Error('Error');
  return (   
    // <div>
    //     <button onClick={() => {setData({name: 'algo'})}}>click me</button>
    //     <button onClick={() => {setCounter(prev => prev + 1)}}>click me</button>       
    // </div>        
    <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">      
        <div className="flex justify-center">          
          <a href="#">
              {
                data &&
                <Image className="rounded-t-lg" width={60} height={90} src={data!.image} alt={data.title} />
              }              
          </a>
        </div>
        <div className="p-5">
            <div className="">
              <a href="#">
                  <h5 className="mb-2 text-center text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{data?.title}</h5>
              </a>
            </div>
            <p className="mb-3 text-center font-normal text-gray-700 dark:text-gray-400">${data?.price}</p>
            <div className="flex justify-center">
              <a href={`/productos/${id}`} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                  Read more
                  <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
                  </svg>
              </a>
            </div>
        </div>
    </div>    
  );
}