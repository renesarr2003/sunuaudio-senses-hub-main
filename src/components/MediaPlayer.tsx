
import React, { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Download } from 'lucide-react';

interface MediaPlayerProps {
  title: string;
  artist: string;
  cover: string;
  audioUrl?: string;
  isPlaying?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
}

const MediaPlayer: React.FC<MediaPlayerProps> = ({
  title,
  artist,
  cover,
  audioUrl,
  isPlaying = false,
  onPlay,
  onPause
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState([50]);
  const [isLiked, setIsLiked] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlayPause = () => {
    if (isPlaying) {
      onPause?.();
    } else {
      onPlay?.();
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="glass-effect border-white/10 sticky bottom-4 mx-4 z-50">
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          {/* Cover Art */}
          <div className="flex-shrink-0">
            <img 
              src={cover} 
              alt={title}
              className="w-16 h-16 rounded-lg object-cover"
            />
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate">{title}</h4>
            <p className="text-xs text-muted-foreground truncate">{artist}</p>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button 
              size="sm" 
              className="bg-sunu-green hover:bg-sunu-green/80 rounded-full w-10 h-10"
              onClick={handlePlayPause}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </Button>
            <Button variant="ghost" size="sm">
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>

          {/* Additional Controls */}
          <div className="hidden md:flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-sunu-red text-sunu-red' : ''}`} />
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="w-20"
              />
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 flex items-center space-x-2 text-xs">
          <span className="text-muted-foreground">{formatTime(currentTime)}</span>
          <Slider
            value={[currentTime]}
            onValueChange={(value) => setCurrentTime(value[0])}
            max={duration || 100}
            step={1}
            className="flex-1"
          />
          <span className="text-muted-foreground">{formatTime(duration)}</span>
        </div>

        {/* Hidden Audio Element */}
        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={() => {
              if (audioRef.current) {
                setCurrentTime(audioRef.current.currentTime);
              }
            }}
            onLoadedMetadata={() => {
              if (audioRef.current) {
                setDuration(audioRef.current.duration);
              }
            }}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default MediaPlayer;
