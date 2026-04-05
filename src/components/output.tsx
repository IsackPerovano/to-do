type Props = {
    tarefas: string[],
}

export const Output = ({tarefas}: Props) => {
    return(
       <ul className="flex flex-col items-center justify-items-start  pt-4 text-white text-2xl">
        {tarefas.map((tarefa, index) => (
            <li key={index}>
                <input type="checkbox"/> {tarefa}
            </li>
        ))}
       </ul> 
    
    );

} 