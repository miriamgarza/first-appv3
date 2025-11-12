import Skeleton from "@/components/Pokemon/Skeleton";
import Link from "next/link";
import React from "react";

export default function Loading() {
   
  return (
    <div className="w-full flex justify-center flex-wrap">  
        <Skeleton />
        <Skeleton />
        <Skeleton />
        <Skeleton />
        <Skeleton />
        <Skeleton />
        <Skeleton />
    </div>    
  );
}