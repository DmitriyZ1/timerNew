import "./FormTime.scss"
import type { PlaseType, TimeType } from "../types"
import classNames from 'classnames'
import { fontSetting } from "../fuctions/setting"
import { DataContex } from "../context/context"
import { useContext } from "react"

export default function FormTime({time, fun} : {time: TimeType, fun: (str: string, place: PlaseType) => void}) {
    const {font} = useContext(DataContex)

    return (
        <div className={classNames("inputs")}>
            <input type="text" className={classNames("inputs__input",fontSetting(font) )} value={time.h} onChange={e => fun(e.target.value, 'h')} />
            <span className={classNames("inputs__colon",fontSetting(font) )}>:</span>
            <input type="text" className={classNames("inputs__input",fontSetting(font) )} value={time.m} onChange={e => fun(e.target.value, 'm')} />
            <span className={classNames("inputs__colon",fontSetting(font) )}>:</span>
            <input type="text" className={classNames("inputs__input",fontSetting(font) )} value={time.s} onChange={e => fun(e.target.value, 's')} />
        </div>
    )
}