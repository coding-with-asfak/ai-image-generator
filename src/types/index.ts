export interface GeneratedImage {
    id: string;
    prompt: string;
    imageUrl: string;
    createdAt: Date;
    isLoading?: boolean;
}

export interface GenerationState {
    isGenerating: boolean;
    progress: number;
    currentImage: GeneratedImage | null;
    history: GeneratedImage[];
}