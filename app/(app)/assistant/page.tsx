'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { assistant, type AssistantInput } from '@/ai/flows/assistant-flow';
import { Loader2, Mic, Bot, User } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const mimeType = 'audio/webm';

export default function AssistantPage() {
  const [permission, setPermission] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const [recordingStatus, setRecordingStatus] = useState<'inactive' | 'recording'>('inactive');
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [audio, setAudio] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ type: 'user' | 'bot'; text: string; audio?: string }[]>([]);
  const [language, setLanguage] = useState<AssistantInput["language"]>('English');
  const audioRef = useRef<HTMLAudioElement | null>(null);


  const getMicrophonePermission = async () => {
    if ('MediaRecorder' in window) {
      try {
        const streamData = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });
        setPermission(true);
        setStream(streamData);
      } catch (err: any) {
        alert(err.message);
      }
    } else {
      alert('The MediaRecorder API is not supported in your browser.');
    }
  };

  useEffect(() => {
    getMicrophonePermission();
  }, []);

  const startRecording = async () => {
    if (stream) {
      setRecordingStatus('recording');
      const media = new MediaRecorder(stream, { mimeType });
      mediaRecorder.current = media;
      mediaRecorder.current.start();
      let localAudioChunks: Blob[] = [];
      mediaRecorder.current.ondataavailable = (event) => {
        if (typeof event.data === 'undefined') return;
        if (event.data.size === 0) return;
        localAudioChunks.push(event.data);
      };
      setAudioChunks(localAudioChunks);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
        setRecordingStatus('inactive');
        mediaRecorder.current.stop();
        mediaRecorder.current.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: mimeType });
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = async () => {
                const base64Audio = reader.result as string;
                setAudio(base64Audio);
                setLoading(true);

                try {
                    // For now, we will use a hardcoded query. In a real app, this would be transcribed from the audio.
                    const userQuery = "Tell me about the marketplace feature.";
                    setMessages(prev => [...prev, { type: 'user', text: userQuery }]);
                    
                    const result = await assistant({ query: userQuery, language });
                    setMessages(prev => [...prev, { type: 'bot', text: result.response, audio: result.audioResponse }]);
                    
                    if (audioRef.current && result.audioResponse) {
                        audioRef.current.src = result.audioResponse;
                        audioRef.current.play();
                    }
                } catch (error) {
                    console.error("Error with AI assistant:", error);
                    setMessages(prev => [...prev, { type: 'bot', text: "Sorry, I'm having trouble right now." }]);
                } finally {
                    setLoading(false);
                }
            };
            setAudioChunks([]);
        };
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">AI Assistant</h1>
            <p className="text-muted-foreground">
            Ask me anything about the KishanMarg app. Click the mic to start.
            </p>
        </div>
        <div className="w-48 space-y-2">
            <Label htmlFor="language-select">Assistant Language</Label>
            <Select 
              value={language} 
              onValueChange={(value) => setLanguage(value as AssistantInput["language"])}
            >
              <SelectTrigger id="language-select">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">हिन्दी (Hindi)</SelectItem>
                <SelectItem value="Marathi">मराठी (Marathi)</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </div>


      <div className="flex flex-col items-center gap-4">
        <Button
          size="icon"
          className={`h-24 w-24 rounded-full ${recordingStatus === 'recording' ? 'bg-red-500 hover:bg-red-600' : 'bg-primary'}`}
          onClick={recordingStatus === 'inactive' ? startRecording : stopRecording}
          disabled={!permission || loading}
        >
          {loading ? <Loader2 className="h-10 w-10 animate-spin" /> : <Mic className="h-10 w-10" />}
        </Button>
        <p className="text-sm text-muted-foreground">
            {recordingStatus === 'recording' ? 'Recording... Click to stop.' : 'Click to start recording.'}
        </p>
      </div>

      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="p-6 space-y-4 h-96 overflow-y-auto">
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Bot className="h-12 w-12 mb-4"/>
                    <p>Your conversation with the assistant will appear here.</p>
                </div>
            )}
            {messages.map((message, index) => (
            <div key={index} className={`flex items-start gap-4 ${message.type === 'user' ? 'justify-end' : ''}`}>
                {message.type === 'bot' && <AvatarIcon className='bg-primary text-primary-foreground'><Bot className="h-5 w-5"/></AvatarIcon>}
                <div className={`rounded-lg p-3 max-w-[80%] ${message.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p className="text-sm">{message.text}</p>
                </div>
                {message.type === 'user' && <AvatarIcon className='bg-muted text-muted-foreground'><User className="h-5 w-5"/></AvatarIcon>}
            </div>
          ))}
        </CardContent>
      </Card>
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}


function AvatarIcon({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${className}`}>
            {children}
        </div>
    )
}
