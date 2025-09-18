import "./Menu.scss"

import { useState, useContext, useEffect } from "react"
import { DataContex } from "../context/context"
import iconSetting from '../assets/icons/settings.svg'

import windsetup from "../fuctions/windsetup"


export default function Menu() {

    const [win, setWin] = useState<boolean>(false)
    const [activWin, setActivWin] = useState<string>()
    const {setColor, setFont, setDelay, setSound, color, sound, font, delay} = useContext(DataContex)

    useEffect(() => {
        setActivWin('')
        setWin(false)
    }, [color, sound, font, delay])

    const showWind = () => {
        setWin(true)
    }

    const openClose = (name: string) => {
        setActivWin(name)
    }

    const outMouseWin = () => {
        if (win) {
            setWin(false)
            setActivWin('')
        }
    }

    const settingsChanges = (id: string, variant: number) => {
        switch (id){
            case '01' :
                setColor(variant)
                break
            case '02' :
                setFont(variant)
                break
            case '03' :
                setDelay(variant)
                break
            case '04' :
                setSound(variant)
                break
            default :
                break 
        }
    } 

    return (
        <div className="menu">
            <div className="menu__content">
                <div className="menu__part">1</div>
                <div className="menu__part">2</div>
                <div className="menu__part">3</div>
                <div className="menu__part">
                    <div className="menu__setup" onClick={() => { showWind() }}>
                        <img src={iconSetting} className="icon-setting" alt="" />
                        {win && <div className="panel-setup  panel-setup_position-one" onMouseLeave={() => { outMouseWin() }}>
                            <div className="panel-setup__content">
                                <ul className="panel-setup__list">
                                    {windsetup.list.map(item => (
                                        <li className="panel-setup__item" key={item.name} onClick={() => { openClose(item.name) }}>{item.name}{
                                            item.list && (activWin === item.name) && <div className="panel-setup panel-setup_position-two">
                                                <div className="panel-setup__content">
                                                    <ul className="panel-setup__list">
                                                        {item.list.map(elem => (
                                                            <li className="panel-setup__item" key={elem.name} onClick={() => {settingsChanges(item.id, elem.type)}}>{elem.name} </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        }</li>
                                    ))}
                                </ul>
                            </div>
                        </div>}
                    </div>
                </div>
            </div>
        </div>
    )
}