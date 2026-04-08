type Props = {
    tarefas: string[],
}

export const Output = ({tarefas}: Props) => {
    return(
       <ul className="flex flex-col items-center justify-items-start  pt-4 text-white text-2xl">
        {tarefas.map((tarefa, index) => (
            <li key={index}
            className="flex items-center text-3xl gap-3 w-full max-w-md">
                <input type="checkbox"/> {tarefa}
            </li>
        ))}
       </ul> 
    
    );

} 