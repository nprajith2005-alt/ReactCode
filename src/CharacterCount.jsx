import React, { useState } from 'react'

function CharacterCount() {

    const MAX = 200;
    const [text, setText] = useState("");

    function handleChange(e) {
        const value = e.target.value;
        if (value.length <= MAX) {
            setText(value);
        }
    }

    return (
        <div>
            <h3>character counter</h3>
            <textarea value={text}
                onChange={handleChange}
                maxLength={MAX}
                rows="5"
                cols="50"
                placeholder="Type Your text here...">
            </textarea>
            <p>{text.length} / {MAX} characters</p>


        </div>
    );
}

export default CharacterCount