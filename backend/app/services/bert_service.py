from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
print("Loading Transformer model...")
model_name = "oliverguhr/spelling-correction-english-base"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
print("Transformer model loaded successfully!")
def bert_autocorrect(text: str):
    input_text = "gec: " + text
    input_ids = tokenizer.encode(
        input_text,
        return_tensors="pt"
    )
    outputs = model.generate(
        input_ids,
        max_length=100
    )
    corrected_text = tokenizer.decode(
        outputs[0],
        skip_special_tokens=True
    )
    return corrected_text