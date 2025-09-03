export interface AudioControl {
    isPlaying: boolean;
    source: string;
}

export interface AudioSettings {
    volume: number;
    muted: boolean;
}
