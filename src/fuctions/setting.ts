import zvuk1 from '../assets/sound/a1.mp3'
import zvuk2 from '../assets/sound/a2.mp3'
import zvuk3 from '../assets/sound/a3.mp3'
import zvuk4 from '../assets/sound/a4.mp3'

function fontSetting(variant: number):string{
    switch(variant){
        case 1:
            return "font-v1"
        case 2:
            return "font-v2"
        case 3:
            return "font-v3"
        default:
            return "font-v1"
    }
}

function topicSetting(variant: number):string{
    switch(variant){
        case 1: 
            return "topic-light"
        case 2: 
            return "topic-dark"
        default:
            return "topic-light"
    }
}

function delaySetting(variant: number): number{
    switch(variant){
        case 1:
            return 2
        case 2: 
            return 5
        case 3:
            return 10
        default:
            return 2
    }
}

function soundSetting(variant: number): string {
    switch(variant){
        case 1:
            return zvuk1
        case 2:
            return zvuk2
        case 3:
            return zvuk3
        case 4:
            return zvuk4
        default:
            return zvuk1
    }
}



export {topicSetting, fontSetting, delaySetting, soundSetting}