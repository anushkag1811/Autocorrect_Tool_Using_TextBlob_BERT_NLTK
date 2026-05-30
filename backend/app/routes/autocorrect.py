from fastapi import APIRouter
from app.models.request_models import TextRequest
from app.services.textblob_service import correct_text_textblob
from app.services.bert_service import bert_autocorrect

router = APIRouter(
    prefix="/autocorrect",
    tags=["Autocorrect"]
)

# TEXTBLOB ROUTE
@router.post("/textblob")
def autocorrect_textblob(request: TextRequest):
    corrected_text = correct_text_textblob(request.text)
    return {
        "original_text": request.text,
        "corrected_text": corrected_text,
        "model": "TextBlob"
    }

# BERT ROUTE
@router.post("/bert")
def autocorrect_bert(request: TextRequest):
    corrected_text = bert_autocorrect(request.text)
    return {
        "original_text": request.text,
        "corrected_text": corrected_text,
        "model": "Transformer/BERT"
    }