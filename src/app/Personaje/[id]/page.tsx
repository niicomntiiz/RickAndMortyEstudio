"use client"

import { PersonajeT } from "@/app/Types/PersonajeT"
import api from "@/api/api"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const Personaje = () => {
    const {id} = useParams();

    const [personaje, setPersonaje] = useState<PersonajeT>();
    const [loading, setLoading] = useState(true);

    const fetchPersonaje = () => {
        try{
            api.get(`/character/${id}`).then((e)=>{
                setPersonaje(e.data);
            }).finally(()=>{
                setLoading(false);
            })
        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchPersonaje();
    }, [])

    if(loading){
        return <h1>Loading...</h1>
    }

    if(!personaje){
        return <h1>Personaje no encontrado</h1>
    }

    return(
        <div>
            <img src={personaje.image}/>
            <h1>{personaje.name}</h1>
            <h1>{personaje.status}</h1>
        </div>
    )
}

export default Personaje;