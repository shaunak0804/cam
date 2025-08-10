"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Camera,
  Video,
  Settings,
  FlashlightIcon as FlashOn,
  FlashlightOffIcon as FlashOff,
  RotateCcw,
  Grid3X3,
  Timer,
  Palette,
  Sparkles,
  Focus,
  Sun,
  Moon,
  User,
  Zap,
  X,
  Download,
  Share2,
  Trash2,
} from "lucide-react"

type CameraMode = "photo" | "video" | "portrait" | "night" | "pro"
type FlashMode = "off" | "on" | "auto"
type Filter = "none" | "vivid" | "warm" | "cool" | "vintage" | "dramatic"

export default function GoogleCameraApp() {
  const [currentMode, setCurrentMode] = useState<CameraMode>("photo")
  const [isRecording, setIsRecording] = useState(false)
  const [flashMode, setFlashMode] = useState<FlashMode>("auto")
  const [showSettings, setShowSettings] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<Filter>("none")
  const [gridEnabled, setGridEnabled] = useState(false)
  const [timerEnabled, setTimerEnabled] = useState(false)
  const [hdrEnabled, setHdrEnabled] = useState(true)
  const [aiEnhancement, setAiEnhancement] = useState(true)
  const [exposure, setExposure] = useState([0])
  const [focus, setFocus] = useState([50])
  const [zoom, setZoom] = useState([1])
  const [capturedMedia, setCapturedMedia] = useState<string[]>([])
  const [showPreview, setShowPreview] = useState(false)
  const [previewMedia, setPreviewMedia] = useState<string>("")

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const modes = [
    { id: "night" as CameraMode, label: "Night", icon: Moon },
    { id: "portrait" as CameraMode, label: "Portrait", icon: User },
    { id: "photo" as CameraMode, label: "Photo", icon: Camera },
    { id: "video" as CameraMode, label: "Video", icon: Video },
    { id: "pro" as CameraMode, label: "Pro", icon: Settings },
  ]

  const filters = [
    { id: "none" as Filter, label: "None", style: "" },
    { id: "vivid" as Filter, label: "Vivid", style: "saturate-150 contrast-110" },
    { id: "warm" as Filter, label: "Warm", style: "sepia-25 saturate-125" },
    { id: "cool" as Filter, label: "Cool", style: "hue-rotate-15 saturate-110" },
    { id: "vintage" as Filter, label: "Vintage", style: "sepia-50 contrast-125 brightness-110" },
    { id: "dramatic" as Filter, label: "Dramatic", style: "contrast-150 saturate-125 brightness-90" },
  ]

  useEffect(() => {
    startCamera()
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: currentMode === "video",
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
    }
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext("2d")

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    if (context) {
      context.drawImage(video, 0, 0)
      const imageData = canvas.toDataURL("image/jpeg", 0.9)
      setCapturedMedia((prev) => [imageData, ...prev])
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    // In a real implementation, this would start/stop video recording
  }

  const switchCamera = () => {
    // In a real implementation, this would switch between front/back cameras
    console.log("Switching camera...")
  }

  const getFilterClass = (filter: Filter) => {
    const filterObj = filters.find((f) => f.id === filter)
    return filterObj?.style || ""
  }

  const handleCapture = () => {
    if (currentMode === "video") {
      toggleRecording()
    } else {
      capturePhoto()
    }
  }

  const openPreview = (media: string) => {
    setPreviewMedia(media)
    setShowPreview(true)
  }

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Camera View */}
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${getFilterClass(selectedFilter)}`}
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Grid Overlay */}
        {gridEnabled && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="w-full h-full grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-white/20" />
              ))}
            </div>
          </div>
        )}

        {/* Status Indicators */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {hdrEnabled && (
            <Badge variant="secondary" className="bg-black/50 text-white border-white/20">
              HDR
            </Badge>
          )}
          {aiEnhancement && (
            <Badge variant="secondary" className="bg-black/50 text-white border-white/20">
              <Sparkles className="w-3 h-3 mr-1" />
              AI
            </Badge>
          )}
          {isRecording && (
            <Badge variant="destructive" className="animate-pulse">
              REC
            </Badge>
          )}
        </div>

        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="bg-black/50 text-white hover:bg-black/70"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Palette className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="bg-black/50 text-white hover:bg-black/70"
            onClick={() => setGridEnabled(!gridEnabled)}
          >
            <Grid3X3 className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="bg-black/50 text-white hover:bg-black/70"
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* Mode Selector */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
          <div className="flex gap-1 bg-black/50 rounded-full p-1">
            {modes.map((mode) => {
              const Icon = mode.icon
              return (
                <Button
                  key={mode.id}
                  variant={currentMode === mode.id ? "default" : "ghost"}
                  size="sm"
                  className={`rounded-full px-3 ${
                    currentMode === mode.id ? "bg-white text-black" : "text-white hover:bg-white/20"
                  }`}
                  onClick={() => setCurrentMode(mode.id)}
                >
                  <Icon className="w-4 h-4 mr-1" />
                  {mode.label}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-8">
          {/* Gallery Preview */}
          <div className="w-12 h-12">
            {capturedMedia.length > 0 && (
              <button
                onClick={() => openPreview(capturedMedia[0])}
                className="w-full h-full rounded-lg overflow-hidden border-2 border-white/50"
              >
                <img
                  src={capturedMedia[0] || "/placeholder.svg"}
                  alt="Last captured"
                  className="w-full h-full object-cover"
                />
              </button>
            )}
          </div>

          {/* Capture Button */}
          <Button
            size="icon"
            className={`w-20 h-20 rounded-full border-4 border-white ${
              currentMode === "video" && isRecording ? "bg-red-500 hover:bg-red-600" : "bg-white hover:bg-gray-200"
            }`}
            onClick={handleCapture}
          >
            {currentMode === "video" ? (
              isRecording ? (
                <div className="w-6 h-6 bg-white rounded-sm" />
              ) : (
                <Video className="w-8 h-8 text-black" />
              )
            ) : (
              <Camera className="w-8 h-8 text-black" />
            )}
          </Button>

          {/* Camera Switch */}
          <Button
            size="icon"
            variant="ghost"
            className="w-12 h-12 bg-black/50 text-white hover:bg-black/70 rounded-full"
            onClick={switchCamera}
          >
            <RotateCcw className="w-6 h-6" />
          </Button>
        </div>

        {/* Manual Controls (Pro Mode) */}
        {currentMode === "pro" && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-4">
            <div className="bg-black/50 rounded-lg p-3 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="w-4 h-4" />
                <span className="text-xs">EV</span>
              </div>
              <Slider
                value={exposure}
                onValueChange={setExposure}
                min={-2}
                max={2}
                step={0.1}
                orientation="vertical"
                className="h-24"
              />
            </div>
            <div className="bg-black/50 rounded-lg p-3 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Focus className="w-4 h-4" />
                <span className="text-xs">Focus</span>
              </div>
              <Slider
                value={focus}
                onValueChange={setFocus}
                min={0}
                max={100}
                step={1}
                orientation="vertical"
                className="h-24"
              />
            </div>
          </div>
        )}

        {/* Zoom Control */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <div className="bg-black/50 rounded-lg p-3 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs">Zoom</span>
            </div>
            <Slider
              value={zoom}
              onValueChange={setZoom}
              min={1}
              max={10}
              step={0.1}
              orientation="vertical"
              className="h-32"
            />
            <div className="text-xs text-center mt-2">{zoom[0].toFixed(1)}x</div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="absolute inset-0 bg-black/90 z-50">
          <div className="p-6 text-white">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Camera Settings</h2>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setShowSettings(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5" />
                  <span>HDR</span>
                </div>
                <Switch checked={hdrEnabled} onCheckedChange={setHdrEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" />
                  <span>AI Enhancement</span>
                </div>
                <Switch checked={aiEnhancement} onCheckedChange={setAiEnhancement} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Timer className="w-5 h-5" />
                  <span>Timer</span>
                </div>
                <Switch checked={timerEnabled} onCheckedChange={setTimerEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Grid3X3 className="w-5 h-5" />
                  <span>Grid Lines</span>
                </div>
                <Switch checked={gridEnabled} onCheckedChange={setGridEnabled} />
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  {flashMode === "off" && <FlashOff className="w-5 h-5" />}
                  {flashMode === "on" && <FlashOn className="w-5 h-5" />}
                  {flashMode === "auto" && <Zap className="w-5 h-5" />}
                  <span>Flash</span>
                </div>
                <div className="flex gap-2">
                  {(["off", "auto", "on"] as FlashMode[]).map((mode) => (
                    <Button
                      key={mode}
                      variant={flashMode === mode ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFlashMode(mode)}
                      className={flashMode === mode ? "" : "border-white/20 text-white hover:bg-white/20"}
                    >
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="absolute bottom-0 left-0 right-0 bg-black/90 z-40">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium">Filters</h3>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setShowFilters(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className="flex-shrink-0 text-center"
                >
                  <div
                    className={`w-16 h-16 rounded-lg border-2 mb-2 ${
                      selectedFilter === filter.id ? "border-white" : "border-white/30"
                    } ${filter.style} bg-gradient-to-br from-gray-400 to-gray-600`}
                  />
                  <span className="text-xs text-white">{filter.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Media Preview */}
      {showPreview && previewMedia && (
        <div className="absolute inset-0 bg-black z-50">
          <div className="relative w-full h-full">
            <img src={previewMedia || "/placeholder.svg"} alt="Preview" className="w-full h-full object-contain" />
            <div className="absolute top-4 left-4 right-4 flex justify-between">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setShowPreview(false)}
                className="bg-black/50 text-white hover:bg-black/70"
              >
                <X className="w-6 h-6" />
              </Button>
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" className="bg-black/50 text-white hover:bg-black/70">
                  <Share2 className="w-5 h-5" />
                </Button>
                <Button size="icon" variant="ghost" className="bg-black/50 text-white hover:bg-black/70">
                  <Download className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={() => {
                    setCapturedMedia((prev) => prev.filter((media) => media !== previewMedia))
                    setShowPreview(false)
                  }}
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
