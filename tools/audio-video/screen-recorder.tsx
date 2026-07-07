'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Monitor, Square, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function ScreenRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      stream.getVideoTracks()[0].onended = () => {
        mediaRecorder.stop();
        setIsRecording(false);
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success('Recording started');
    } catch (err) {
      toast.error('Screen access denied');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    toast.success('Recording saved');
  }, []);

  const downloadVideo = () => {
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `screen-recording-${Date.now()}.webm`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-md mx-auto text-center">
      <Card className="bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900/50 dark:to-gray-900/50">
        <CardContent className="pt-6">
          <Monitor className="h-16 w-16 mx-auto mb-4 text-slate-500" />
          <h2 className="text-xl font-large font-bold mb-2">Screen Recorder</h2>
          <p className="text-muted-foreground mb-6">
            Record your screen, window, or browser tab.
          </p>

          <div className="space-y-4">
            {isRecording ? (
              <Button onClick={stopRecording} variant="destructive" className="gap-2">
                <Square className="h-4 w-4" />
                Stop Recording
              </Button>
            ) : (
              <Button onClick={startRecording} className="gap-2">
                <Monitor className="h-4 w-4" />
                Start Recording
              </Button>
            )}
          </div>

          {isRecording && (
            <p className="text-red-500 font-medium mt-4 animate-pulse">
              Recording in progress...
            </p>
          )}
        </CardContent>
      </Card>

      {videoUrl && !isRecording && (
        <div className="space-y-4">
          <video src={videoUrl} controls className="w-full rounded-lg" />
          <Button variant="outline" onClick={downloadVideo} className="gap-2">
            <Download className="h-4 w-4" />
            Download Video
          </Button>
        </div>
      )}
    </div>
  );
}
