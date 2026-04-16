import { Popover, Button } from 'antd'
import React from 'react'

const CurrentUser = () => {
  return (
    <span>
    <Popover
    placement='bottomRight'
    trigger="click"
    overlayInnerStyle= {{padding : 0}}
    overlayStyle= {{ zIndex : 999}}
    >
    TEST
    </Popover>

    </span>
  )
}

export default CurrentUser