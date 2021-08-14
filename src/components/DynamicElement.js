import * as React from 'react'
import marked from 'marked'
import loadable from '@loadable/component'

import { useApp } from '../context'
import compile from '../jsCompiler'
const EditModeWrapper = loadable(() => import('./EditModeWrapper'))
const ElementProperties = loadable(() => import('./ElementProperties'))
const GridElement = loadable(() => import('./GridElement'))
const PageElement = loadable(() => import('./PageElement'))
const PostElement = loadable(() => import('./PostElement'))
const MarkdownElement = loadable(() => import('./MarkdownElement'))
const MasonryElement = loadable(() => import('./MasonryElement'))
const TileElement = loadable(() => import('./TileElement'))

export default function DynamicElement(props) {
  const { item } = props
  const { months } = useApp()

  if (!item) return null

  if (item.element) {
    const renderContent = compile(item.element, props)

    try {
      return renderContent.content
        ? renderContent.content(props)
        : renderContent.render(
            React,
            {
              EditModeWrapper,
              ElementProperties,
              GridElement,
              PageElement,
              PostElement,
              MarkdownElement,
              MasonryElement,
              TileElement,
              marked,
              months
            },
            props,
          )
    } catch (err) {
      return <p>Error: {err.message}</p>
    }
  } else {
    return <div>[Failed to load]</div>
  }
}
