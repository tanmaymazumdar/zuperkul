import { useState } from 'react'
import { createPortal } from 'react-dom'
import Editor from '@monaco-editor/react'

import { useApp } from '../context'
import data from '../components_data'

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
  const [selectedTab, toggleTab] = useState('general') // eslint-disable-line
  const [updatedCode, setCode] = useState('') // eslint-disable-line

  const requestClose = _ => {
    props.closeRequested && props.closeRequested()
  }

  const updateContent = _ => {
    let __item = EPItem
    updateItem(__item.id, { ...__item, element: btoa(updatedCode) })
    requestClose()
  }

  const handleEditorChange = (...a) => {
    setCode(a[0])
  }

  return createPortal(
    <div
      className='fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-75 transition-opacity flex items-center justify-center'
      style={{ zIndex: 1100 }}
    >
      <div
        className='bg-white rounded-lg p-7'
        style={{ boxShadow: '0 10px 40px 0 rgb(47 47 47 / 10%)' }}
      >
        <div className='tabstrip  flex flex-col sm:flex-row mb-7'>
          <span
            className={`w-auto p-2 text-sm block hover:text-blue-500 focus:outline-none cursor-pointer font-medium${
              selectedTab === 'general'
                ? ' text-blue-500 border-b-2 border-blue-500'
                : ' text-black border-none'
            }`}
            onClick={_ => toggleTab('general')}
          >
            General
          </span>
          <span
            className={`w-auto p-2 text-sm block hover:text-blue-500 focus:outline-none cursor-pointer font-medium${
              selectedTab === 'render'
                ? ' text-blue-500 border-b-2 border-blue-500'
                : ' text-black border-none'
            }`}
            onClick={_ => toggleTab('render')}
          >
            Render
          </span>
        </div>

        <div className='body w-full'>
          {selectedTab === 'general' &&
            Object.keys(EPItem)
              .sort()
              .map(key => (
                <div key={key} className='grid grid-cols-5 my-2 gap-10'>
                  <div>{key}</div>
                  <div className='w-full col-span-4'>
                    <input
                      type='text'
                      className={`w-full bg-gray-100 px-2 py-1 rounded${
                        ['parent_id', 'id', 'type'].indexOf(key) === -1
                          ? ' hover:bg-gray-200'
                          : ' bg-gray-300'
                      }`}
                      value={EPItem[key]}
                      disabled={['parent_id', 'id', 'type'].indexOf(key) > -1}
                      onChange={ev => setItem({ ...EPItem, [key]: ev.target.value })}
                    />
                  </div>
                </div>
              ))}

          {selectedTab === 'render' && (
            <div className=''>
              <p className='font-mono text-xs'>
                <span className='text-purple-500'>{'import'}</span>
                {' EditModeWrapper '}
                <span className='text-purple-500'>{'from '}</span>
                <span className='text-green-500'>{"'./EditModeWrapper'"}</span>
              </p>
              <p className='font-mono text-xs'>
                <span className='text-purple-500'>{'import'}</span>
                {' PostElement '}
                <span className='text-purple-500'>{'from '}</span>
                <span className='text-green-500'>{"'./PostElement'"}</span>
              </p>
              <br />
              <p className='mb-4 font-mono text-xs'>
                <span className='text-purple-500'>{'function '}</span>
                {'('}
                <span className='text-orange-400'>{'props'}</span>
                {') {'}
              </p>
              <Editor
                className='inline-block'
                height='60vh'
                width='900px'
                defaultLanguage='javascript'
                defaultValue={
                  item?.element
                    ? atob(data[item?.element] ? data[item?.element] : item?.element)
                    : 'return <div>[no content]</div>'
                }
                options={{
                  minimap: { enabled: false },
                  formatOnPaste: true,
                  tabSize: 2,
                  autoIndent: true,
                  autoClosingBrackets: 'always',
                  autoClosingQuotes: 'always',
                }}
                onChange={handleEditorChange}
                // onMount={handleEditorDidMount}
                // beforeMount={handleEditorWillMount}
                // onValidate={handleEditorValidation}
              />
              <p className='mt-4 font-mono text-xs text-gray-500'>{'}'}</p>
            </div>
          )}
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
