import { useEffect, useRef, useState } from 'react'
import EditorJS from '@editorjs/editorjs'
import Code from '@editorjs/code'
import Header from '@editorjs/header'
import List from '@editorjs/list'
import Marker from '@editorjs/marker'
import Paragraph from '@editorjs/paragraph'
import EditModeWrapper from './EditModeWrapper'

import { useApp } from '../context'

const EDITOR_JS_TOOLS = {
  marker: {
    class: Marker,
    inlineToolbar: true,
  },
  list: {
    class: List,
    inlineToolbar: true,
  },
  code: {
    class: Code,
    inlineToolbar: true,
  },
  header: {
    class: Header,
    inlineToolbar: true,
  },
  paragraph: {
    class: Paragraph,
    inlineToolbar: true,
  },
}

export default function EditorElement(props) {
  if (!props.item) return null

  const container = useRef() // eslint-disable-line
  const { edit, updateItem, months } = useApp() // eslint-disable-line
  const [editor, setEditor] = useState(null) // eslint-disable-line
  const [item, setItem] = useState(props.item) // eslint-disable-line
  const date = new Date(props.item.created_at)

  // eslint-disable-next-line
  useEffect(
    _ => {
      let _editor
      if (container.current && edit.editMode) {
        _editor = new EditorJS({
          holder: container.current,
          tools: EDITOR_JS_TOOLS,
          readOnly: false, // based on super_admin level
          data: item.content,
        })
      } else {
        _editor = new EditorJS({
          holder: container.current,
          tools: EDITOR_JS_TOOLS,
          readOnly: true, // based on super_admin level
          data: item.content,
        })
      }

      setEditor(_editor)
    },
    [container, edit.editMode], // eslint-disable-line
  )

  return props.item.content ? (
    <EditModeWrapper {...props}>
      {edit.editMode && (
        <button
          className='flex ml-auto px-4 py-2 bg-blue-400 text-white rounded'
          onClick={_ => {
            editor
              .save()
              .then(outputData => {
                // console.log('Article data: ', outputData)
                updateItem(item.id, { ...item, content: outputData })
                setItem({ ...item, content: outputData })
              })
              .catch(error => {
                console.log('Saving failed: ', error)
              })
          }}
        >
          Save
        </button>
      )}
      {edit.editMode ? (
        <input
          className='text-7xl font-black antialiased outline-none text-center'
          defaultValue={props.item.title}
          onChange={ev => {
            setItem({ ...item, title: ev.target.value })
          }}
        />
      ) : (
        <h1 className='text-7xl font-black antialiased outline-none text-center my-5'>
          {props.item.title}
        </h1>
      )}
      <p className='text-center font-semibold text-gray-500 tracking-widest mb-10'>{`${months[
        date.getMonth()
      ].toUpperCase()} ${date.getDate()} ${date.getFullYear()}`}</p>
      <div ref={container}></div>
    </EditModeWrapper>
  ) : (
    <div className='text-sm text-gray-400'>[missing item or not implemented yet]</div>
  )
}
