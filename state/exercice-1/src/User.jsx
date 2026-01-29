{/* j'importe useState */}
import { useState } from 'react';

const User = (props) => {
    {/* par défaut l'user est pas connecté donc status est false */}
    const [status, setStatus] = useState(false);

    {/* si status est true alors afficher Mari Doucet en ligne */}
    if(status === true)
    {
        return(
            <article>
                <h2>Mari Doucet</h2> 
                <p>En Ligne</p>
            </article>
        )
    }
    else {/* si le status est false alors afficher Mari Doucet Hors Ligne */}
    {
        return (
            <article>
                <h2>Mari Doucet</h2>
                <p>Hors Ligne</p>
            </article>
        )
    }
}

export default User;