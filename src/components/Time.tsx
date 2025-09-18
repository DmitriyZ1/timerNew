import { useState, useEffect, useContext } from 'react'
import { DataContex } from '../context/context'
import Clock from './Clock'
import FormTime from './FormTime'
import Buttons from './Buttons'
import "./Time.scss"
import type { PlaseType, TimeType, AudioType, BarType } from "../types"
import classNames from 'classnames'
import { fontSetting, delaySetting, soundSetting } from '../fuctions/setting'


export default function Time() {
    
    const [time, setTime] = useState<TimeType>({h: 0, m: 0, s: 0, p: 0})
    const [start, setStart] = useState<boolean>(false)
    const [disabled, setDisabled] = useState<boolean>(false)
    const [cycle, setCycle] = useState<boolean>(false)
    const [int, setInt] = useState<number>()
    const [memory, setMemory] = useState<TimeType>({h: 0, m: 0, s: 0, p: 0})
    const [critical, setCritical] = useState<boolean>(false)
    const [progrBar, setProgBar] = useState<BarType>({value: 10, max: 100})
    const [audio, setAudio] = useState<HTMLAudioElement>()
    const {font, delay, sound} = useContext(DataContex)
    
    useEffect(() => {
        setAudio(new Audio())
    }, [])

    useEffect(() => {
        if(time.p === 1){
            bell('play')
        } 
        if(time.h === 0 && time.m === 0 && time.s < 10){
            setCritical(true)
        } else {
            setCritical(false)
        }
        if(time.p === delaySetting(delay)) {
            bell('stop')
            if(cycle){
                setTime({...memory})
                setStart(true)
            } else {
                setStart(false)
                endCircle()
            }
        }
        if (time.m > 59 || time.s > 59 || (time.h === 0 && time.m === 0 && time.s === 0)) {
            setDisabled(true)
        } else {
            setDisabled(false)
        }
        setProgBar({...progrBar, value: bar()})

    }, [time])

    const bar = ():number => {
        let hs = time.h * 3600
        let ms = time.m * 60
        let ss = time.s
        let sum:number = hs + ms + ss
        return sum
    }

    const bell = (action: AudioType):void => {
        if(audio){
            if(action === 'play'){
                audio.src = soundSetting(sound) 
                audio.play()
            } else if(action === 'stop'){
                audio.pause()
            }   
        }
    }

    const changeNumbers = (str: string, place: PlaseType):void => {
        if ((/^(\s*|\d+)$/.test(str)) && str.length < 3) {
            if (place === 'h') {
                setTime({ ...time, h: +str, p: 0 })
            }
            if (place === 'm') {
                setTime({ ...time, m: +str, p: 0 })
            }
            if (place === 's') {
                setTime({ ...time, s: +str, p: 0 })
            }
        }
    }

    const startTimer = ():void => {
        if(!start){
            setStart(true)
            setMemory({...time, p: 0})
            setProgBar({...progrBar, max: bar()})
            launch()
        } else {
            setStart(false)
            clearInterval(int)
        }
    }

    const passageTime = () =>{
        setTime(t => {
            let {h, m ,s, p} = t
            if(p === 0) s--
            else p++
            if(s === -1){
                m--
                s = 59
            }
            if(m === -1){
                h--
                m = 59
            }
            if(h === 0 && m === 0 && s === 0 && p === 0){
                p++
            }
            
            return {h, m, s, p}
        })
    }

    const launch = ():void => {
       setInt(setInterval(() => {passageTime()}, 1000)) 
    }

    const endCircle = ():void => {
        clearInterval(int)
    }

    return (
        <div className={classNames("time", fontSetting(font))}>
            {start ? <Clock time={time} critical={critical}/> :
            <FormTime fun={changeNumbers} time={time}/>}
            <div className="scale">
                {start && <progress value={progrBar.value} 
                max={progrBar.max} 
                className={classNames('scale__progress', {'time-end':critical})}>
                </progress>}
            </div>
            <Buttons disabled={disabled} start={start} cycle={cycle} startTimer={startTimer} setCycle={setCycle} />
        </div>
    )
}