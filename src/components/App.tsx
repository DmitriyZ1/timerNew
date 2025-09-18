import './App.scss'
import Time from './Time'
import { useState } from 'react'
import { DataContex } from '../context/context'
import { topicSetting } from '../fuctions/setting'
import classNames from 'classnames'
import Menu from './Menu'
 

function App() {

  const [font, setFont] = useState<number>(2)
  const [color, setColor] = useState<number>(1)
  const [delay, setDelay] = useState<number>(1)
  const [sound, setSound] = useState<number>(2)


  return (
    <>
      <DataContex value={{font, color, delay, sound, setColor, setFont, setDelay, setSound}}>
        <div className={classNames("page", topicSetting(color))}>
         <Menu />
          <div className="container">
            <div className="panel">
              <Time />
            </div>
          </div>
        </div>
      </DataContex>
    </>
  )
}

export default App
