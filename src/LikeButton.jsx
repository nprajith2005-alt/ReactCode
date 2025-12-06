import React, { useState } from 'react'

const LikeButton = () => {
    const [like, setLike] = useState("Liked")
    function change() {
     if (like === "Liked"){
            setLike("Unliked")

    } else {
        setLike("Liked")
    }
}
    return (
        <div>
            <button onClick={change}>{like}</button>
        </div>
    )
}

export default LikeButton