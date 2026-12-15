from flask import Flask, jsonify, request,render_template
from datetime import datetime

app = Flask(__name__)

@app.route('/', methods=['GET'])
def home():
    currentTime = datetime.now()
    print("Current Time:",currentTime.strftime('%I:%M:%S'))

    return render_template('index.html')

@app.route('/get_time',methods=['GET'])
def get_time():
    current_time = datetime.now().timestamp()
    return jsonify({"timestamp": current_time})
 
if __name__ == '__main__':
    app.run(debug=True)