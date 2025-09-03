export interface EneColorQuestion {
    id: string;
    area: string;
    content: string;
    area_jp: string;
}

export interface EneColorResult {
    area: string;
    rate: number;
    score: number;
}

export interface AdvancedSetting {
    temperature?: string;
    top_p?: string;
    max_tokens?: string;
    frequency_penalty?: string;
    presence_penalty?: string;
    stop?: string;
}

export interface Model extends AdvancedSetting {
    id?: string;
    name?: string;
    context?: string;
    model?: string;
    isDeleted?: boolean;
    outputPrice?: number;
    inputPrice?: number;
    chatTitle?: string;
    service_type?: string;
    targetId?: string;
    expired?: string;
    currency?: string;
    unitPrice?: string;
}

type LLMModel = {
    name: string;
    service_type: string;
    models: Model[];
};

export type LLMModels = Record<string, LLMModel>;
