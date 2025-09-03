export const CONTROL = 'control';
export const LLM_VERSION_SETTING = 'versionSetting';
export const PRE_LOADING = 'preLoading';

export const TEXT = 'text';
export const NO_VARIABLE_TEXT = 'noVariableText';
export const TEXT_V2 = 'textV2';
export const SYSTEM_PROMPT = 'system-Prompt';

export const MULTI_TURN_PROMPT = 'multiTurnQA-Prompt';
export const MULTI_TURN_PROMPT_ANSWER = 'multiTurnQA-Answer';

export const SINGLE_TURN_PROMPT = 'singleTurnQA-Prompt';
export const SINGLE_TURN_PROMPT_ANSWER = 'singleTurnQA-Answer';

export const SINGLE_TURN_AI_PROMPT = 'singleTurnA-Prompt';
export const SINGLE_TURN_AI_PROMPT_ANSWER = 'singleTurnA-Answer';

export const VIDEO = 'video';
export const VIMEO = 'vimeo';
export const YOUTUBE = 'youtube';

export const QA_DOCS_BLOCK = 'qaDocumentsStruct';

export const DELAY = 'delay';

export const TIMER_START = 'timer_start';
export const TIMER_END = 'timer_end';
export const TIMER_TRIGGER = 'time_trigger';
export const IF_START = 'if_start';
export const IF_END = 'if_end';
export const FOR_START = 'for_start';
export const FOR_END = 'for_end';
export const RECORD_START = 'record_start';
export const RECORD_END = 'record_end';
export const EXIT_IMAGE = 'exit_image';
export const START_IMAGE = 'start_image';
export const UROID_NAME = 'uRoid_name';
export const UROID_DES = 'uRoid_description';
export const UROID_THUMB = 'uRoid_thumbnail';
export const UROID_DEFAULTIMAGE = 'uRoid_defaultImage';
export const UROID_DEFAULT_IMAGE_CHOICE = 'uRoid_defaultImageChoice';
export const UROID_DEFAULT_IMAGE_RANDOM = 'uRoid_defaultImageRandom';
export const UROID_DEFAULTVOICE = 'uRoid_defaultVoice';
export const UROID_CHARPROMPT_HEADER = 'uRoid_characterPromptHeader';
export const UROID_CHARPROMPT_FOOTER = 'uRoid_characterPromptFooter';
export const POPUP = 'popup';
export const IMAGE = 'image';
export const SLIDE = 'slide';
export const INPUT = 'input';
export const CHOICE = 'choice';
export const BACKGROUND = 'background';
export const ENECOLOR = 'enecolor';
export const ENECOLOR_GRAPH = 'graph';
export const ENECOLOR_GRAPH_4 = 'graph_4';

export const ENECOLOR_RANK_TEXT = 'enecolor_rank_text';
export const ENECOLOR_RANK_TEXT_V2 = 'enecolor_rank_textV2';
export const ENECOLOR_RANK_IMG = 'enecolor_rank_img';
export const ENECOLOR_RANK_IMG_V2 = 'enecolor_rank_imgV2';

export const CHAT_MODE = 'chatMode';
export const CHAR_MODE = 'characterMode';

export const CHAT_BLOCK_TYPES = [MULTI_TURN_PROMPT, SINGLE_TURN_PROMPT, SINGLE_TURN_AI_PROMPT];
export const AI_BLOCKS = [MULTI_TURN_PROMPT, SINGLE_TURN_PROMPT, SINGLE_TURN_AI_PROMPT, SYSTEM_PROMPT];

// -------------------------------
// blocks in use for embed kuden
export const KUDEN_BLOCKS = [
    MULTI_TURN_PROMPT,
    SINGLE_TURN_PROMPT,
    SINGLE_TURN_AI_PROMPT,
    SYSTEM_PROMPT,
    SINGLE_TURN_PROMPT_ANSWER,
    SINGLE_TURN_AI_PROMPT_ANSWER,
    MULTI_TURN_PROMPT_ANSWER,
    NO_VARIABLE_TEXT,
    INPUT,
    TEXT_V2,
];

// blocks in use for detail page
export const TEMPORARY_BLOCKS = [
    MULTI_TURN_PROMPT,
    SINGLE_TURN_PROMPT,
    SINGLE_TURN_AI_PROMPT,
    SYSTEM_PROMPT,
    SINGLE_TURN_PROMPT_ANSWER,
    SINGLE_TURN_AI_PROMPT_ANSWER,
    MULTI_TURN_PROMPT_ANSWER,
    LLM_VERSION_SETTING,
    NO_VARIABLE_TEXT,
    CHAT_MODE,
    CHAR_MODE,
    CONTROL,
    CHOICE,
    YOUTUBE,
    VIDEO,
    VIMEO,
    TEXT_V2,
    PRE_LOADING,
    POPUP,
    INPUT,
    TIMER_START,
    TIMER_END,
    TIMER_TRIGGER,
    BACKGROUND,
    ENECOLOR,
    ENECOLOR_GRAPH,
    ENECOLOR_GRAPH_4,
    ENECOLOR_RANK_TEXT,
    ENECOLOR_RANK_TEXT_V2,
    ENECOLOR_RANK_IMG,
    ENECOLOR_RANK_IMG_V2,
];

export const MODE_TYPES = [CHAT_MODE, CHAR_MODE];

export const ENECOLOR_BLOCKS = [
    ENECOLOR_GRAPH,
    ENECOLOR_GRAPH_4,
    ENECOLOR_RANK_TEXT,
    ENECOLOR_RANK_TEXT_V2,
    ENECOLOR_RANK_IMG,
    ENECOLOR_RANK_IMG_V2,
];
