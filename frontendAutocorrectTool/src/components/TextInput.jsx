import { useState } from "react";

function TextInput({
    onTextBlob,
    onBERT,
    loading
}) {

    const [text, setText] = useState("");

    return (

        <div className="input-container">

            <textarea
                rows="6"
                placeholder="Enter your text..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <div className="button-group">

                <button
                    onClick={() => onTextBlob(text)}
                    disabled={loading}
                >
                    Use TextBlob
                </button>

                <button
                    onClick={() => onBERT(text)}
                    disabled={loading}
                >
                    Use BERT
                </button>

            </div>

        </div>
    );
}

export default TextInput;