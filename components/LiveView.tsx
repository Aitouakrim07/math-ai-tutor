import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { MathSubject } from '../types';
import { base64ToUint8Array, createPcmBlob, decodeAudioData } from '../utils/audioUtils';

interface LiveViewProps {
  subject: MathSubject;
  onBack: () => void;
  isEmbedded?: boolean;
}

const LiveView: React.FC<LiveViewProps> = ({ subject, onBack, isEmbedded = false }) => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');
  const [volume, setVolume] = useState(0);

  // Audio Context Refs
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Playback Refs
  const nextStartTimeRef = useRef<number>(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const currentSessionRef = useRef<any>(null);

  const startSession = async () => {
    try {
      setStatus('connecting');
      const apiKey = process.env.API_KEY;
      if (!apiKey) throw new Error("API Key missing");

      const ai = new GoogleGenAI({ apiKey });

      // Initialize Audio Contexts
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const config = {
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            console.log("Session Opened");
            setStatus('connected');
            setIsActive(true);
            setupAudioInput(stream);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
               await queueAudioOutput(base64Audio);
            }
            
            const interrupted = message.serverContent?.interrupted;
            if (interrupted) {
               stopAllAudioOutput();
            }
          },
          onclose: () => {
            handleDisconnect();
          },
          onerror: (err: any) => {
            console.error("Session Error", err);
            setStatus('error');
            handleDisconnect();
          }
        },
        config: {
           responseModalities: [Modality.AUDIO],
           speechConfig: {
             voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
           },
           systemInstruction: `You are a math tutor helping a student with ${subject}. Short, conversational responses.`
        }
      };

      const sessionPromise = ai.live.connect(config);
      currentSessionRef.current = sessionPromise;
      
    } catch (err) {
      console.error("Failed to start session:", err);
      setStatus('error');
    }
  };

  const setupAudioInput = (stream: MediaStream) => {
    if (!inputAudioContextRef.current) return;
    
    const ctx = inputAudioContextRef.current;
    const source = ctx.createMediaStreamSource(stream);
    const processor = ctx.createScriptProcessor(4096, 1, 1);
    
    processor.onaudioprocess = (e) => {
      const inputData = e.inputBuffer.getChannelData(0);
      let sum = 0;
      for(let i=0; i<inputData.length; i++) sum += inputData[i] * inputData[i];
      setVolume(Math.sqrt(sum / inputData.length));

      const pcmBlob = createPcmBlob(inputData);
      
      if (currentSessionRef.current) {
        currentSessionRef.current.then((session: any) => {
            session.sendRealtimeInput({ media: pcmBlob });
        });
      }
    };

    source.connect(processor);
    processor.connect(ctx.destination);
    
    sourceNodeRef.current = source;
    processorRef.current = processor;
  };

  const queueAudioOutput = async (base64Audio: string) => {
    if (!outputAudioContextRef.current) return;
    
    const ctx = outputAudioContextRef.current;
    const audioData = base64ToUint8Array(base64Audio);
    const audioBuffer = await decodeAudioData(audioData, ctx);
    
    nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
    
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    
    source.onended = () => {
        audioSourcesRef.current.delete(source);
    };
    
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += audioBuffer.duration;
    audioSourcesRef.current.add(source);
  };

  const stopAllAudioOutput = () => {
    audioSourcesRef.current.forEach(source => {
        try { source.stop(); } catch(e) {}
    });
    audioSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const handleDisconnect = () => {
    setIsActive(false);
    setStatus('disconnected');
    setVolume(0);

    if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
        processorRef.current = null;
    }
    if (sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
    }
    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }
    if (inputAudioContextRef.current) {
        inputAudioContextRef.current.close();
        inputAudioContextRef.current = null;
    }

    stopAllAudioOutput();
    if (outputAudioContextRef.current) {
        outputAudioContextRef.current.close();
        outputAudioContextRef.current = null;
    }
    
    if (currentSessionRef.current) {
        currentSessionRef.current.then((s: any) => {
            try { s.close(); } catch(e) {}
        });
        currentSessionRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
        handleDisconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-900 relative overflow-hidden items-center justify-center">
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`absolute w-64 h-64 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse`} style={{ transform: `scale(${1 + volume * 5})` }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center p-4">
        <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-500 mb-8 ${isActive ? 'border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.4)]' : 'border-slate-700 bg-slate-800'}`}>
            {isActive ? (
                 <div className="space-y-1 flex gap-1 h-12 items-center">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} 
                            className="w-2 bg-indigo-400 rounded-full animate-[bounce_1s_infinite]" 
                            style={{ 
                                height: `${Math.max(8, volume * 80 * (i+1))}px`,
                                animationDelay: `${i * 0.1}s`
                            }} 
                        />
                    ))}
                 </div>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-12 h-12 text-slate-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
            )}
        </div>

        <p className="text-slate-300 mb-8 text-center font-medium">
            {isActive ? "I'm listening..." : "Tap to speak with AI"}
        </p>

        {!isActive ? (
            <button 
            onClick={startSession}
            disabled={status === 'connecting'}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-full font-bold text-white shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
            >
            {status === 'connecting' ? 'Connecting...' : 'Start Voice Chat'}
            </button>
        ) : (
            <button 
            onClick={handleDisconnect}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 rounded-full font-bold text-white shadow-lg transition-all"
            >
            End Call
            </button>
        )}
      </div>
    </div>
  );
};

export default LiveView;