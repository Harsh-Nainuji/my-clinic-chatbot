import { useState, useRef } from 'react';

const VideoRecorder = ({ onVideoReady }) => {
  const [isRecording, setIsRecording] = useState(false);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();

      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (e) => chunksRef.current.push(e.data);
      mediaRecorderRef.current.onstop = handleStop;
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing media devices:', error);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    setIsRecording(false);
  };

  const handleStop = () => {
    const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result.split(',')[1]; // Remove data URL prefix
      onVideoReady(base64);
    };
    reader.readAsDataURL(blob);
    chunksRef.current = [];
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-soft transition hover:border-success/60 hover:bg-success/20 ${isRecording ? 'bg-red-500/20' : 'bg-white/10'}`}
      >
        {isRecording ? 'Stop Recording' : 'Record Video'}
      </button>
      <video ref={videoRef} className="hidden" />
    </div>
  );
};

export default VideoRecorder;