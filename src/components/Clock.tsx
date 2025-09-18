import "./Clock.scss"
import type {TimeType} from "../types"
import classNames from 'classnames'

export default function Clock({time, critical} : {time: TimeType, critical: boolean}) {

    const format = (n: number): string => {
        if (n < 10) return '0' + String(n)
        else return String(n)
    }

    return (
        <div className={classNames("countdown", {"teme-end": critical})}>
            {format(time.h)} : {format(time.m)} : {format(time.s)}
        </div>
    )
}