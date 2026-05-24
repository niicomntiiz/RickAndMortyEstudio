import { PersonajeT } from "@/app/Types/PersonajeT";

const Personajillo = ({personaje} : {personaje : PersonajeT}) => {
    return(
        <div>
            <img src={personaje.image}/>
            <h1>{personaje.name}</h1>
        </div>
    )
}

export default Personajillo;