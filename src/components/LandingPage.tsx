"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Zap, Download, Palette, ImageIcon, Stars } from "lucide-react"

interface LandingPageProps {
    onGetStarted: () => void
}

const features = [
    {
        icon: Sparkles,
        title: "AI-Powered Generation",
        description: "Advanced Stable Diffusion models create stunning, high-quality images from your text prompts.",
    },
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Generate professional images in seconds with our optimized inference pipeline.",
    },
    {
        icon: Download,
        title: "Instant Download",
        description: "Download your creations immediately in high resolution, perfect for any project.",
    },
    {
        icon: Palette,
        title: "Creative Control",
        description: "Fine-tune your results with advanced prompting techniques and style controls.",
    },
]

const FloatingParticles = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
                    initial={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                    }}
                    animate={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                    }}
                    transition={{
                        duration: Math.random() * 20 + 10,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    )
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
            <FloatingParticles />

            <motion.header initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-6 relative z-10">
                <nav className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25">
                            <ImageIcon className="w-7 h-7" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Image Studio
            </span>
                    </div>
                    <Button
                        variant="outline"
                        onClick={onGetStarted}
                        className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                    >
                        Get Started
                    </Button>
                </nav>
            </motion.header>

            <motion.section
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-7xl mx-auto px-6 py-10 text-center relative z-10"
            >
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cyan-300 text-sm font-medium mb-8 shadow-lg"
                >
                    <Stars className="w-4 h-4" />
                    Powered by Advanced AI Models
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-6xl md:text-[5.5rem] font-bold mb-8 leading-[80px] text-white"
                >
                    Transform Your
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent block mt-2">
            Ideas Into Art
          </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                >
                    Create stunning, professional-quality images from simple text descriptions. Our AI-powered platform makes it
                    easy to bring your creative vision to life in seconds, not hours.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <Button
                        onClick={onGetStarted}
                        size="lg"
                        className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 px-10 py-6 text-lg font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:scale-105"
                    >
                        <Sparkles className="w-5 h-5 mr-2" />
                        Start Creating
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="px-10 py-6 text-lg bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                    >
                        View Gallery
                    </Button>
                </motion.div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto px-6 py-20 relative z-10"
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                        Powerful Features for
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent block mt-2">
              Creative Excellence
            </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Everything you need to create, customize, and download amazing AI-generated images.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="group"
                            >
                                <Card className="p-8 h-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:bg-white/15">
                                    <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white w-fit mb-6 shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-500/40 transition-all duration-300">
                                        <Icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-4 text-white">{feature.title}</h3>
                                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="max-w-7xl mx-auto px-6 py-20 text-center relative z-10"
            >
                <Card className="p-16 bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20 backdrop-blur-md border border-white/20 text-white shadow-2xl shadow-cyan-500/10">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Create Magic?</h2>
                    <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Join thousands of creators who are already using AI Image Studio to bring their ideas to life.
                    </p>
                    <Button
                        onClick={onGetStarted}
                        size="lg"
                        className="w-max mx-auto !px-10 !py-7 text-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:scale-105"
                    >
                        <ImageIcon className="w-5 h-5 mr-2" />
                        Start Generating Now
                    </Button>
                </Card>
            </motion.section>
        </div>
    )
}
