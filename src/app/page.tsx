"use client"

import { Output } from "@/components/output";
import { Tarefa } from "@/components/tarefa";
import { useState } from "react";

const Page = () =>{
  const [atv, SetAtv] = useState('');
  const [tarefas, SetTarefas] = useState<string[]>([])
  
  const ClearState = () =>{
    SetAtv('');
  }

  const handsome = () =>{
    SetTarefas([...tarefas, atv])
    
    ClearState();
  }

  return(

    <div className="bg-[#A2ABBD] h-screen">
      <h3 className="text-[#6A7282] text-5xl flex flex-col items-center pt-23">Lista de tarefas</h3>
      <div className="flex justify-center items-center pt-6.5">
        <Tarefa valor={atv} aoMudar={SetAtv}/>
        <button onClick={handsome} className="bg-[#6A7282] h-20 w-32.5 text-2xl text-white ml-4.5" > Adicionar</button>
      </div>

      <Output tarefas={tarefas}  />

    </div>

  )
}

export default Page;