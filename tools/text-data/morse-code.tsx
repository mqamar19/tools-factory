'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Play, Square, Volume2 } from 'lucide-react';
import { toast } from 'sonner';

const morseMap: Record<string, string> = {
  'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
  'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
  'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
  's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
  'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/', '.': '.-.-.-', ',': '--..--',
  '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.',
  ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
  '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-',
  '@': '.--.-.'
};

const reverseMorseMap: Record<string, string> = Object.fromEntries(
  Object.entries(morseMap).map(([k, v]) => [v, k])
);

export default function MorseCode() {
  const [text, setText] = useState('');
  const [morse, setMorse] = useState('');
  const [mode, setMode] = useState<'text-to-morse' | 'morse-to-text'>('text-to-morse');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const stopRef = useRef(false);

  const textToMorse = (text: string): string => {
    return text.toLowerCase().split('').map(char => {
      return morseMap[char] || char;
    }).join(' ');
  };

  const morseToText = (morse: string): string => {
    return morse.split(' ').map(code => {
      if (code === '/') return ' ';
      return reverseMorseMap[code] || code;
    }).join('');
  };

  const convert = () => {
    if (mode === 'text-to-morse') {
      setMorse(textToMorse(text));
    } else {
      setMorse(morseToText(text));
    }
  };

  const playMorse = useCallback(async () => {
    if (!morse) return;

    setIsPlaying(true);
    stopRef.current = false;

    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;

    const dotDuration = 50;
    const dashDuration = dotDuration * 3;
    const symbolGap = dotDuration;
    const letterGap = dotDuration * 3;
    const wordGap = dotDuration * 7;

    let currentTime = audioContext.currentTime;

    for (const letter of morse.split('')) {
      if (stopRef.current) break;

      if (letter === '.') {
        const oscillator = audioContext.createOscillator();
        oscillator.frequency.value = 600;
        oscillator.connect(audioContext.destination);
        oscillator.start(currentTime);
        oscillator.stop(currentTime + dotDuration / 1000);
        currentTime += dotDuration / 1000 + symbolGap / 1000;
      } else if (letter === '-') {
        const oscillator = audioContext.createOscillator();
        oscillator.frequency.value = 600;
        oscillator.connect(audioContext.destination);
        oscillator.start(currentTime);
        oscillator.stop(currentTime + dashDuration / 1000);
        currentTime += dashDuration / 1000 + symbolGap / 1000;
      } else if (letter === '/') {
        currentTime += wordGap / 1000;
      } else if (letter === ' ') {
        currentTime += letterGap / 1000;
      }

      await new Promise<void>((resolve) => {
        const waitTime = letter === '.' ? dotDuration + symbolGap :
                        letter === '-' ? dashDuration + symbolGap :
                        letter === '/' ? wordGap : letterGap;
        setTimeout(resolve, waitTime);
      });
    }

    setIsPlaying(false);
    audioContext.close();
  }, [morse]);

  const stopPlaying = () => {
    stopRef.current = true;
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <Button
          variant={mode === 'text-to-morse' ? 'default' : 'outline'}
          onClick={() => setMode('text-to-morse')}
        >
          Text to Morse
        </Button>
        <Button
          variant={mode === 'morse-to-text' ? 'default' : 'outline'}
          onClick={() => setMode('morse-to-text')}
        >
          Morse to Text
        </Button>
        <Button onClick={convert} className="gap-2">
          {mode === 'text-to-morse' ? 'Convert to Morse' : 'Convert to Text'}
        </Button>
        {mode === 'text-to-morse' && (
          <>
            {isPlaying ? (
              <Button onClick={stopPlaying} variant="destructive">
                <Square className="h-4 w-4 mr-2" />
                Stop
              </Button>
            ) : (
              <Button onClick={playMorse} variant="outline">
                <Volume2 className="h-4 w-4 mr-2" />
                Play Sound
              </Button>
            )}
          </>
        )}
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(morse);
            toast.success('Copied to clipboard');
          }}
          disabled={!morse}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">{mode === 'text-to-morse' ? 'Input Text' : 'Input Morse Code'}</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={mode === 'text-to-morse' ? 'Hello World' : '.... . .-.. .-.. --- / .-- --- .-. .-.. -..'}
            className="min-h-[300px] font-mono"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{mode === 'text-to-morse' ? 'Morse Code Output' : 'Text Output'}</label>
          <Textarea
            value={morse}
            readOnly
            placeholder="Output will appear here..."
            className={`min-h-[300px] ${mode === 'text-to-morse' ? 'font-mono' : ''}`}
          />
        </div>
      </div>

      <div className="p-4 bg-muted/50 rounded-lg">
        <h3 className="font-medium mb-2">Morse Code Reference</h3>
        <p className="text-sm text-muted-foreground mb-2">
          Dot (.) = 1 unit, Dash (-) = 3 units, Letter gap = 3 units, Word gap = 7 units
        </p>
        <div className="grid grid-cols-6 sm:grid-cols-9 gap-2 text-xs">
          {Object.entries(morseMap).slice(0, 26).map(([char, code]) => (
            <div key={char} className="p-2 bg-background rounded text-center">
              <span className="font-mono font-bold">{char.toUpperCase()}</span>
              <br />
              <span className="text-muted-foreground">{code}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
