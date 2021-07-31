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
  marker: Marker,
  list: List,
  code: Code,
  header: Header,
  paragraph: Paragraph,
}

export default function EditorElement(props) {
  const container = useRef()
  const { edit, updateItem } = useApp()
  const [editor, setEditor] = useState(null)
  const [item, setItem] = useState(props.item)

  useEffect(() => {
    let _editor
    if (container.current && edit.editMode) {
      _editor = new EditorJS({
        holder: container.current,
        tools: EDITOR_JS_TOOLS,
        readOnly: false, // based on super_admin level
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
  }, [container, edit.editMode]) // eslint-disable-line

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
      <h1 className='text-7xl font-black antialiased'>{props.item.title}</h1>
      <div ref={container}></div>
    </EditModeWrapper>
  ) : (
    <div className='text-sm text-gray-400'>[missing item or not implemented yet]</div>
  )
}
