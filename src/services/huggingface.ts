export async function generateImage(prompt: string) {
    try {
        const encodedPrompt = encodeURIComponent(prompt);
        const timestamp = Date.now();
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&t=${timestamp}`;

        return imageUrl;
    } catch (error) {
        console.error('Image generation error:', error);
        throw error;
    }
}

export async function downloadImage(imageUrl: string, filename = 'generated-image.png') {
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (error) {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}