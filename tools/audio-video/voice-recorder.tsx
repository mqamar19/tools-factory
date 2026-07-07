'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, Square, Play, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function VoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);

      toast.success('Recording started');
    } catch (err) {
      toast.error('Microphone access denied');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsRecording(false);
    toast.success('Recording saved');
  }, []);

  const downloadAudio = () => {
    if (!audioUrl) return;
    const a = document.createElement('a');
    a.href = audioUrl;
    a.download = `recording-${Date.now()}.webm`;
    a.click();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 max-w-md mx-auto text-center">
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30">
        <CardContent className="pt-6">
          {isRecording ? (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-red-500 animate-pulse flex items-center justify-center">
                <Mic className="h-12 w-12 text-white" />
              </div>
              <p className="text-3xl font-mono">{formatTime(duration)}</p>
              <Button onClick={stopRecording} variant="destructive" className="gap-2">
                <Square className="h-4 w-4" />
                Stop
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center">
                <Mic className="h-12 w-12 text-muted-foreground" />
              </div>
              <Button onClick={startRecording} className="gap-2">
                <Mic className="h-4 w-4" />
                Start Recording
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {audioUrl && !isRecording && (
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4">
              <audio src={audioUrl} controls className="w-full" />
              <p className="text-sm text-muted-foreground mt-2">
                Duration: {formatTime(duration)}
              </p>
            </CardContent>
          </Card>

          <Button variant="outline" onClick={downloadAudio} className="gap-2">
            <Download className="h-4 w-4" />
            Download Audio
          </Button>
        </div>
      )}
    </div>
  );
}
