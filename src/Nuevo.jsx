import { useState } from "react";
import './Nuevo.css'

function Nuevo()
{
    const [contador,setContador]= useState(0);
    const Sumar =() => {setContador(contador+1);} 
    const Restar =() => {setContador(contador-1);} 
    return(
        
        <div>
            <h1>Contador de Jhon Angel Quispe Quispe</h1>
            <h2>{contador}</h2>
            <button onClick={Sumar}>
                Sumar +1
            </button>
            <button onClick={Restar}>
                Restar -1
            </button>
        </div>
    );
}
export default Nuevo;