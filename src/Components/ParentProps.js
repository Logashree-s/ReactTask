import React from 'react'
import PropsChild from './PropsChild';
const ParentProps = () => {
    let x = 325;
    let name = 'child 1'
  return (
    <div>
      ParentProps <PropsChild y={x} z={name} />
    </div>
  )
}

export default ParentProps
