from textblob import TextBlob

def correct_text_textblob(text: str):

    blob = TextBlob(text)

    corrected = str(blob.correct())

    return corrected