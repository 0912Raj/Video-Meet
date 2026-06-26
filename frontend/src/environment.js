let IS_PROD = true;
const server = IS_PROD ?
    "https://webrtcbackend-6ra7.onrender.com" :

    "http://localhost:8000"


export default server;