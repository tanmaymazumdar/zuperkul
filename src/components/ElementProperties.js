import { useState } from 'react'
import { createPortal } from 'react-dom'

import { useApp } from '../context'

export default function ElementProperties(props) {
  let { item } = props
  if (!item) return props

  const { updateItem } = useApp() // eslint-disable-line

  let _item = {}
  Object.keys(item)
    .filter(key => key !== 'created_at' && key !== 'contents')
    .forEach(key => {
      _item = {
        ..._item,
        [key]: item[key],
      }
    })

  const [EPItem, setItem] = useState(_item) // eslint-disable-line

  const requestClose = _ => {
    props.closeRequested && props.closeRequested()
  }

  const updateContent = _ => {
    let __item = EPItem
    updateItem(__item.id, __item)
    requestClose()
  }

  return createPortal(
    <div
      className='fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-75 transition-opacity flex items-center justify-center'
      style={{ zIndex: 1100 }}
    >
      <div
        className='bg-white rounded-lg p-7 w-2/3'
        style={{ boxShadow: '0 10px 40px 0 rgb(47 47 47 / 10%)' }}
      >
        {/* <div className='header flex'>
          <div className='p-2 bg-gray-100 inline-flex rounded-xl'>
            <div
              className={
                'transition duration-700 ease-in-out p-2 px-4 rounded-lg cursor-pointer transform text-xs' +
                (selectedTab === 'general' ? ' shadow bg-white' : '')
              }
              onClick={_ => setTab('general')}
            >
              General
            </div>
          </div>
        </div> */}

        <div className='tabstrip  flex flex-col sm:flex-row mb-7'>
          <span className='text-gray-600 w-auto p-2 text-sm block hover:text-blue-500 focus:outline-none cursor-pointer text-blue-500 border-b-2 font-medium border-blue-500'>
            General
          </span>
        </div>

        <div className='body w-full'>
          {Object.keys(EPItem).map(key => (
            <div className='grid grid-cols-5 my-2'>
              <div>{key}</div>
              <div className='w-full col-span-4'>
                <input
                  type='text'
                  className={`w-full bg-gray-100 px-2 py-1 rounded${
                    key !== 'parent_id' || key !== 'type' ? ' hover:bg-gray-200' : ''
                  }`}
                  value={EPItem[key]}
                  disabled={key === 'parent_id' || key === 'type'}
                  onChange={ev => setItem({ ...EPItem, [key]: ev.target.value })}
                />
              </div>
            </div>
          ))}
        </div>

        <div className='footer flex justify-center pt-7 align-bottom'>
          <button
            className='inline-block rounded-md border cursor-pointer px-3 py-1 border-gray-300'
            onClick={_ => requestClose()}
          >
            Close
          </button>
          <button
            className='ml-3 inline-block rounded-md cursor-pointer px-3 py-1 bg-blue-500 text-white'
            onClick={_ => updateContent()}
          >
            Save
          </button>
        </div>
      </div>
    </div>,
    document.querySelector('.modal-root'),
  )
}
