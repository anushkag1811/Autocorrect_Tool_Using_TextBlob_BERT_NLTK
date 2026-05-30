import axios from "axios";
const API = axios.create({
    baseURL: "http://127.0.0.1:8000"
});

// TEXTBLOB API
export const autocorrectTextBlob = async (text) => {
    try {
        const response = await API.post(
            "/autocorrect/textblob",
            {
                text: text
            }
        );
        return response.data;
    } catch (error) {
        console.error("TextBlob API Error:", error);
        throw error;
    }
};

// BERT API
export const autocorrectBERT = async (text) => {
    try {
        const response = await API.post(
            "/autocorrect/bert",
            {
                text: text
            }
        );
        return response.data;
    } catch (error) {
        console.error("BERT API Error:", error);
        throw error;
    }
};