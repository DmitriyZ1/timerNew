import "./Buttons.scss"

export default function Buttons({disabled,start,cycle,startTimer, setCycle}:{
    disabled: boolean, start: boolean,cycle: boolean, startTimer: () => void, setCycle: (b: boolean) => void }) {


    return (
        <div className="but">
            <button disabled={disabled} className="but__item" onClick={() => { startTimer() }}>{start ? 'Стоп' : 'Старт'}</button>
            <label htmlFor="cycle" className='but__label'> Повторять
                <input type="checkbox" id='cycle' checked={cycle} onChange={() => { setCycle(!cycle) }} className='but__check' />
            </label>
        </div>
    )
}