'use client';
import { readFileSync } from "fs";
import Image from "next/image";
import { useState } from "react";
import { rootCertificates } from "tls";

export default function Contador() {
    const [counter, setCounter] = useState(0);
  return (
    <div>
        <div>Conteo: {counter}</div>    
        <button type="button" className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
        onClick={() => {setCounter(prev => (prev+1))}}>+</button>
    </div>
  );
}