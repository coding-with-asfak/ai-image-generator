"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowLeft, Download, Wand2, Sparkles, ImageIcon, Loader2, Zap, Stars, Palette } from "lucide-react"
import { generateImage, downloadImage } from "@/services/huggingface.ts"
import type { GeneratedImage } from "@/types"

interface ImageGeneratorProps {
    onBack: () => void
}

const promptSuggestions = [
    "A majestic dragon flying over a crystal castle at sunset",
    "Cyberpunk city with neon lights and flying cars",
    "Peaceful forest clearing with magical floating lights",
    "Steampunk airship floating through cloudy skies",
    "Abstract geometric patterns in vibrant colors",
    "Cozy coffee shop on a rainy day with warm lighting",
]

const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-30"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -100, 0],
                    scale: [1, 1.5, 1],
                }}
                transition={{
                    duration: 10 + i * 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                }}
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                }}
            />
        ))}
    </div>
)

export function ImageGenerator({ onBack }: ImageGeneratorProps) {
    const [prompt, setPrompt] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])
    const [error, setError] = useState<string | null>(null)

    const handleGenerate = async () => {
        if (!prompt.trim()) return

        setIsGenerating(true)
        setError(null)

        const newImage: GeneratedImage = {
            id: Date.now().toString(),
            prompt,
            imageUrl: "",
            createdAt: new Date(),
            isLoading: true,
        }

        setGeneratedImages((prev) => [newImage, ...prev])

        try {
            const image = await generateImage(prompt)

            console.log(image)

            setGeneratedImages((prev) =>
                prev.map((img) => (img.id === newImage.id ? { ...img, imageUrl: image, isLoading: false } : img)),
            )
        } catch (err) {
            console.error("Generation failed:", err)
            setError("Failed to generate image. Please try again.")
            setGeneratedImages((prev) => prev.filter((img) => img.id !== newImage.id))
        } finally {
            setIsGenerating(false)
        }
    }

    const handleDownload = (image: GeneratedImage) => {
        if (image.imageUrl) {
            downloadImage(image.imageUrl, `ai-generated-${image.id}.png`)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
            <FloatingParticles />

            <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="relative z-10 p-6 border-b border-white/10 bg-black/20 backdrop-blur-xl"
            >
                <div className="max-w-[1400px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            onClick={onBack}
                            className="p-3 hover:bg-white/10 rounded-xl transition-all duration-300"
                        >
                            <ArrowLeft className="w-5 h-5 text-white" />
                        </Button>
                        <div className="flex items-center gap-3">
                            <motion.div
                                className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                                whileHover={{ scale: 1.05, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <Palette className="w-6 h-6 text-white" />
                            </motion.div>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    Neural Canvas
                                </h1>
                                <p className="text-sm text-gray-400">AI-Powered Image Creation</p>
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <Stars className="w-4 h-4 text-yellow-400" />
                            <span>{generatedImages.length} Created</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-cyan-400" />
                            <span>Ultra Fast</span>
                        </div>
                    </div>
                </div>
            </motion.header>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Generation Panel - Now takes 2 columns */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <Card className="p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 mb-8">
                                    <motion.div
                                        animate={{ rotate: isGenerating ? 360 : 0 }}
                                        transition={{ duration: 2, repeat: isGenerating ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
                                    >
                                        <Wand2 className="w-7 h-7 text-cyan-400" />
                                    </motion.div>
                                    <h2 className="text-2xl font-bold text-white">Create Magic</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-3 text-gray-300">Describe your vision</label>
                                        <div className="relative">
                                            <Input
                                                placeholder="Paint your imagination with words..."
                                                value={prompt}
                                                onChange={(e) => setPrompt(e.target.value)}
                                                onKeyPress={(e) => e.key === "Enter" && !isGenerating && handleGenerate()}
                                                className="text-lg p-6 h-auto bg-white/5 border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20 transition-all duration-300"
                                            />
                                            <motion.div
                                                className="absolute right-4 top-1/2 -translate-y-1/2"
                                                animate={{ scale: prompt ? 1 : 0 }}
                                            >
                                                <Sparkles className="w-5 h-5 text-cyan-400" />
                                            </motion.div>
                                        </div>
                                    </div>

                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <Button
                                            onClick={handleGenerate}
                                            disabled={!prompt.trim() || isGenerating}
                                            className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 text-white text-lg p-6 rounded-2xl font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 disabled:opacity-50"
                                        >
                                            {isGenerating ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                                                    Crafting your vision...
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles className="w-5 h-5 mr-3" />
                                                    Generate Masterpiece
                                                </>
                                            )}
                                        </Button>
                                    </motion.div>
                                </div>

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-300 backdrop-blur-sm"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                            </div>
                        </Card>

                        <Card className="p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl">
                            <h3 className="font-semibold mb-4 text-white flex items-center gap-2">
                                <Stars className="w-5 h-5 text-yellow-400" />
                                Inspiration Sparks
                            </h3>
                            <div className="space-y-3">
                                {promptSuggestions.slice(0, 4).map((suggestion, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.02, x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setPrompt(suggestion)}
                                        className="w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 text-sm text-gray-300 hover:text-white group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                                            {suggestion}
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </Card>
                    </motion.div>

                    {/* Results Panel - Now takes 3 columns */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="lg:col-span-3 space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <ImageIcon className="w-7 h-7 text-purple-400" />
                                Your Gallery
                            </h2>
                            {generatedImages.length > 0 && (
                                <div className="text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                    {generatedImages.length} masterpiece{generatedImages.length !== 1 ? "s" : ""}
                                </div>
                            )}
                        </div>

                        <div style={{scrollbarWidth: "none"}} className="grid md:grid-cols-2 gap-6 max-h-[800px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                            <AnimatePresence>
                                {generatedImages.map((image, index) => (
                                    <motion.div
                                        key={image.id}
                                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                                        transition={{ delay: index * 0.1 }}
                                        layout
                                    >
                                        <Card className="p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 group">
                                            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 mb-4 relative">
                                                {image.isLoading ? (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <div className="space-y-6 w-full p-8 text-center">
                                                            <motion.div
                                                                animate={{ rotate: 360 }}
                                                                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                                                className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center"
                                                            >
                                                                <Sparkles className="w-8 h-8 text-white" />
                                                            </motion.div>
                                                            <div className="space-y-2">
                                                                <h4 className="text-lg font-semibold text-white">Creating Magic</h4>
                                                                <p className="text-gray-400 text-sm">Your vision is taking shape...</p>
                                                            </div>
                                                            <div className="space-y-3">
                                                                <Skeleton className="h-4 w-3/4 mx-auto bg-white/10" />
                                                                <Skeleton className="h-3 w-1/2 mx-auto bg-white/10" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <motion.img
                                                        src={image.imageUrl}
                                                        alt={image.prompt}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                                        whileHover={{ scale: 1.02 }}
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ duration: 0.5 }}
                                                    />
                                                )}

                                                {!image.isLoading && (
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        whileHover={{ opacity: 1 }}
                                                        className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-2xl"
                                                    >
                                                        <Button
                                                            onClick={() => handleDownload(image)}
                                                            className="bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-xl backdrop-blur-sm"
                                                        >
                                                            <Download className="w-4 h-4 mr-2" />
                                                            Download
                                                        </Button>
                                                    </motion.div>
                                                )}
                                            </div>

                                            <div className="space-y-3">
                                                <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">{image.prompt}</p>

                                                {!image.isLoading && (
                                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                                        <span>Generated {image.createdAt.toLocaleTimeString()}</span>
                                                        <div className="flex items-center gap-1">
                                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                                            <span>Ready</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {generatedImages.length === 0 && (
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2">
                                    <Card className="p-16 text-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl">
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                                        >
                                            <ImageIcon className="w-20 h-20 mx-auto text-gray-600 mb-6" />
                                        </motion.div>
                                        <h3 className="text-xl font-semibold text-white mb-3">Your Canvas Awaits</h3>
                                        <p className="text-gray-400 max-w-md mx-auto">
                                            Transform your imagination into stunning visuals. Enter a prompt and watch the magic unfold.
                                        </p>
                                    </Card>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
