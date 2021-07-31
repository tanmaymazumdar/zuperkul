import * as React from 'react'
import loadable from '@loadable/component'

import compile from '../jsCompiler'

const EditModeWrapper = loadable(() => import('./EditModeWrapper'))
const PostElement = loadable(() => import('./PostElement'))

export default function GridElement(props) {
  const { item } = props

  if (!item) return null

  if (item.element) {
    const renderContent = compile(item.element, props)

    if (renderContent.content) {
      return renderContent.content(props)
    } else {
      return renderContent.render(React, { EditModeWrapper, PostElement }, props)
    }
  } else {
    return (
      <EditModeWrapper {...props} className='has-children'>
        <div className='page-width grid gap-4 grid-cols-auto-fit'>
          {!props.item.contents && 'add item(s) to row'}
          {props.item.contents?.map(child => (
            <EditModeWrapper {...props} item={child} parentItem={props.item} key={child.id}>
              {child.type.split('-')[0] === 'post' ? (
                <PostElement {...props} key={child.id} id={child.id} item={child} />
              ) : (
                <PostElement {...props} key={child.id} id={child.id} item={child} mini={true} />
              )}
            </EditModeWrapper>
          ))}
        </div>
      </EditModeWrapper>
    )
  }
}
