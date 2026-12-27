from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/voice-cloning')
def voice_cloning():
    return render_template('threats/voice-cloning.html')

@app.route('/face-identity')
def face_identity():
    return render_template('threats/face-identity.html')

@app.route('/phishing')
def phishing():
    return render_template('threats/phishing.html')

@app.route('/social-media-theft')
def social_media_theft():
    return render_template('threats/social-media-theft.html')

@app.route('/quiz')
def quiz():
    return render_template('quiz.html')

if __name__ == '__main__':
    app.run(debug=True)