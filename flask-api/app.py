from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

@app.route('/send-message', methods=['POST'])
def send_message():
    data = request.get_json()
    
    phone = data.get('phone_number', '')
    message = data.get('message', '')
    
    if not phone or not message:
        return jsonify({'error': 'phone_number and message are required'}), 400
    
    if not re.match(r'^\+?[0-9]{10,13}$', phone):
        return jsonify({'error': 'Invalid phone number'}), 400
    
    return jsonify({
        'status': 'success',
        'phone_number': phone,
        'message': message
    }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)