export interface EmbedData {
    embedWidth?: string;
    embedHeight?: string;
    embedHtml?: string;
    isResponsive?: boolean;
    src?: string;
}

export type API_RESPONSE<T> = {
    data: T;
    message: string;
    status: number;
};
