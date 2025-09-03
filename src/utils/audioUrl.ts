import { CharacterBlock } from '@/types/character';

interface VoiceUrlParams {
    text: string;
    character: CharacterBlock;
}

const DEFAULT_KEY = '6eb6136df89d19e2b0e2817496a4610f';

const getCharacterVoice = ({ text, character }: VoiceUrlParams) => {
    const audio = new URL('https://scapi-jp.readspeaker.com/a/speak');

    const {
        emotion = 'normal',
        emotion_level = '1',
        key = DEFAULT_KEY,
        pitch = '100',
        speed = '100',
        voiceName = 'Mayu',
        volume = '100',
    } = character?.voice ?? {};

    audio.searchParams.append('text', text);
    audio.searchParams.append('lang', 'ja_jp');
    audio.searchParams.append('key', key);
    audio.searchParams.append('voice', voiceName);
    audio.searchParams.append('streaming', '1');
    audio.searchParams.append('audioformat', 'mp3');
    audio.searchParams.append('volume', String(volume));
    audio.searchParams.append('speed', String(speed));
    audio.searchParams.append('pitch', String(pitch));
    // if emotion = normal, this config will be ignored
    if (emotion !== 'normal') {
        audio.searchParams.append('emotion', emotion);
    }
    audio.searchParams.append('emotion_level', String(emotion_level));
    audio.searchParams.append('mp3bitrate', '128');

    return audio.toString();
};

export default getCharacterVoice;
