from flask import Flask, request, jsonify
from flask_cors import CORS
from deep_translator import GoogleTranslator
import logging
import traceback

# Setup logging
logging.basicConfig(filename='backend_error.log', level=logging.ERROR, 
                    format='%(asctime)s %(levelname)s: %(message)s')

app = Flask(__name__)
# Enable CORS for all routes and origins
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route('/translate', methods=['POST', 'OPTIONS'])
def translate_complaint():
    if request.method == 'OPTIONS':
        return jsonify({'status': 'ok'}), 200
        
    try:
        data = request.get_json(silent=True)
        if not data:
            return jsonify({"error": "Invalid JSON data received"}), 400
            
        original_text = data.get('complaint')
        if not original_text:
            return jsonify({"error": "Complaint text is missing"}), 400

        target_lang = 'en'
        source_lang = data.get('language', 'auto').lower()

        # Map full language names to codes
        lang_map = {
            'tamil': 'ta',
            'hindi': 'hi',
            'telugu': 'te',
            'kannada': 'kn',
            'malayalam': 'ml',
            'english': 'en',
            'auto': 'auto'
        }
        
        source_code = lang_map.get(source_lang, 'auto')

        # Translate with fallback
        try:
            translator = GoogleTranslator(source=source_code, target=target_lang)
            translated_text = translator.translate(original_text)
        except Exception as trans_error:
            # Log the specific translation error
            error_msg = f"Translation service failed: {str(trans_error)}"
            print(error_msg)
            logging.error(error_msg)
            # Fallback: Just return original text with a note
            translated_text = f"{original_text} [Translation Failed - Network/API Error]"

        # Basic Formal Formatting logic
        name = data.get('name', '[Name]')
        location = data.get('location', '[Location]')
        category = data.get('category', 'General')
        
        # Authority Mapping
        authority_map = {
            'Water': 'The Assistant Engineer, TWAD Board / Water Supply Dept',
            'Electricity': 'The Assistant Engineer, TNEB / Electricity Board',
            'Roads': 'The Block Development Officer / Highways Dept',
            'Sanitation': 'The Health Inspector / Municipal Corp',
            'Corruption': 'The Vigilance Officer / Directorate of Vigilance',
            'Other': 'The District Collector'
        }
        authority = authority_map.get(category, 'The Concerned Authority')

        subject = f"Formal Complaint regarding {category} issues in {location}"
        
        body = (
            f"Respectfully,\n\n"
            f"I am writing to bring to your urgent attention a serious issue regarding {category} in {location}. "
            f"The details of the complaint are as follows:\n\n"
            f"\"{translated_text}\"\n\n"
            f"This issue is causing significant hardship to the residents of our locality. "
            f"We request you to kindly look into this matter and take necessary action at the earliest.\n\n"
            f"Thank you."
        )

        closing = f"Sincerely,\n{name}\n{location}"

        response = {
            "original": original_text,
            "translated": translated_text,
            "formal_complaint": {
                "subject": subject,
                "authority": authority,
                "body": body,
                "closing": closing
            }
        }

        return jsonify(response), 200

    except Exception as e:
        # Catch-all for any other errors (parsing, logic, etc)
        full_trace = traceback.format_exc()
        print(f"Server Error: {full_trace}")
        logging.error(f"Server Error: {full_trace}")
        return jsonify({"error": f"Internal Server Error: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')
