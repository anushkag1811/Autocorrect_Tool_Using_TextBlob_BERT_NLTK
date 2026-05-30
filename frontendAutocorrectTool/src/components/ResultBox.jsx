function ResultBox({
    originalText,
    correctedText,
    modelUsed,
    loading
}) {

    return (

        <div className="result-box">

            <h2>Correction Result</h2>

            {loading ? (

                <p>Processing...</p>

            ) : (

                <>

                    <div className="result-section">

                        <h3>Original Text</h3>

                        <p>{originalText}</p>

                    </div>

                    <div className="result-section">

                        <h3>Corrected Text</h3>

                        <p>{correctedText}</p>

                    </div>

                    <div className="result-section">

                        <h3>Model Used</h3>

                        <p>{modelUsed}</p>

                    </div>

                </>

            )}

        </div>
    );
}

export default ResultBox;