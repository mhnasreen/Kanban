import { Popover } from 'antd'
import React from 'react'
import CustomAvatar from '../custom-avatar'

const CurrentUser = () => {
  return (
    <>
    {/* <Popover
    placement='bottomRight'
    trigger="click"
    overlayInnerStyle= {{padding : 0}}
    overlayStyle= {{ zIndex : 999}}
    >
   <CustomAvatar />
    </Popover> */}
    <Popover
  placement="bottomRight"
  trigger="click"
  styles={{
    body: { padding: 0 }, // Replaces overlayInnerStyle
    root: { zIndex: 999 }, // Replaces overlayStyle
  }}
>
  <CustomAvatar />
</Popover>

    </>
  )
}

export default CurrentUser