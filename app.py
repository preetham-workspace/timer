from flask import Flask, jsonify, request,render_template
from datetime import datetime

app = Flask(__name__)

@app.route('/', methods=['GET'])
def home():
    currentTime = datetime.now()
    print("Current Time:",currentTime.strftime('%I:%M:%S'))

    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True)