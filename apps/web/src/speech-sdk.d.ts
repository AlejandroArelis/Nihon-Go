// El paquete microsoft-cognitiveservices-speech-sdk apunta a su versión para Node (usa https,
// url...). En el navegador se carga su bundle, que deja el SDK en window.SpeechSDK.
declare module 'microsoft-cognitiveservices-speech-sdk/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';

interface Window {
  SpeechSDK?: typeof import('microsoft-cognitiveservices-speech-sdk');
}
