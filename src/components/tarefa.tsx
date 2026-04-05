type Props = {
    valor: string,
    aoMudar: (texto: string) => void;
}

export const Tarefa = ({valor, aoMudar}: Props) => {
    return(
       
        <input 
            className="border w-255 h-12.5 bg-white pl-3" 
            type="text" 
            placeholder="Digite sua tarefa"
            value={valor}
            onChange={(e) => aoMudar(e.target.value)}
        />
       
    );
}