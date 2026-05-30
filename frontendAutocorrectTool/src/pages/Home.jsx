import { useState } from "react";

import Navbar from "../components/Navbar";
import TextInput from "../components/TextInput";
import ResultBox from "../components/ResultBox";

import {
    autocorrectTextBlob,
    autocorrectBERT
} from "../services/api";

function Home() {

    const [originalText, setOriginalText] = useState("");

    const [correctedText, setCorrectedText] = useState("");

    const [modelUsed, setModelUsed] = useState("");

    const [loading, setLoading] = useState(false);

    // TEXTBLOB HANDLER
    const handleTextBlob = async (text) => {

        try {

            setLoading(true);

            const response =
                await autocorrectTextBlob(text);

            setOriginalText(response.original_text);

            setCorrectedText(response.corrected_text);

            setModelUsed(response.model);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    // BERT HANDLER
    const handleBERT = async (text) => {

        try {

            setLoading(true);

            const response =
                await autocorrectBERT(text);

            setOriginalText(response.original_text);

            setCorrectedText(response.corrected_text);

            setModelUsed(response.model);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div>

            <Navbar />

            <TextInput
                onTextBlob={handleTextBlob}
                onBERT={handleBERT}
                loading={loading}
            />

            <ResultBox
                originalText={originalText}
                correctedText={correctedText}
                modelUsed={modelUsed}
                loading={loading}
            />

        </div>
    );
}

export default Home;