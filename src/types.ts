type PlaseType = 's' | 'm' | 'h'

type AudioType = "play" | "stop"

interface TimeType {
    h: number,
    m: number,
    s: number,
    p: number
}

interface BarType{
    value: number,
    max: number
}

export type {PlaseType, TimeType, AudioType, BarType}