{/* j'importe useState */}
import { useState } from 'react';

const User = (props) => {
    {/* par défaut l'user est pas connecté donc status est false et récupere son rôle depuis le props*/}
    const [info, setInfo] = useState({status : false, role: props.role});

    {/* si status est true alors afficher Mari Doucet en ligne et son rôle est anonyme */}
    if(info.status === true)
    {
        return(
            <article>
                <h2>Mari Doucet</h2> 
                <p>En Ligne</p>
                <h3>{info.role}</h3>
            </article>
        )
    }
    
    else {/* si le status est false alors afficher Mari Doucet Hors Ligne et son rôle est anonyme*/}
    {
        return (
            <article>
                <h2>Mari Doucet</h2>
                <p>Hors Ligne</p>
                <h3>{info.role}</h3>
            </article>
        )
    }
}

export default User;