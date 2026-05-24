"use client"

import api from "@/api/api"
import Personajillo from "../Components/Personajillo"
import { ResultsPersonajeT } from "../Types/PersonajeT"
import { useEffect, useState } from "react"
import Link from "next/link"

const Personajes = () => {
    const [personajes, setPersonajes] = useState<ResultsPersonajeT | null>(null);
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState("");

    const fetchPersonajes = () => {
        setLoading(true);
        const url = busqueda === "" ? "/character" : `/character/?name=${busqueda}`;

        api.get(url).then((e)=>{
            setPersonajes(e.data)
        })
        .catch((e)=>{
            alert(String(e));
        })
        .finally(()=>{
            setLoading(false);
        })
    }

    useEffect(()=>{
        fetchPersonajes();
    }, [busqueda])

    return(
        <div>
            <input
            type="Texto"
            placeholder="Busca un personaje"
            value={busqueda}
            onChange={(e)=>{setBusqueda(e.target.value)}}/>

            {loading ? (
                <h1>Loading...</h1>
            ) : (
                <div>
                    {personajes && personajes.results.map((e)=>(
                        <Link key={e.id} href={`Personaje/${e.id}`}>
                            <Personajillo personaje={e}/>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Personajes;