import { useState } from "react";

// Guardar coordenadas
export default function MouseTracker({ render }) {
    const [ position, setPosition ] = useState({x: 0, y: 0})
// Captura movimento
    const mouseMoviment = (event) => {
        setPosition({
            x: event.clientX,
            y: event.clientY,
        })
    }
return (
        <div style={{ height: '100vh', width: '100vw'}} onMouseMove={mouseMoviment}>
            {render(position)}
        </div>
    )
}


// Criei esse componente pra deixar separada a logica do mousetracker e como ele não tem aparencia, so preciso me preocupar com o estado do x e y