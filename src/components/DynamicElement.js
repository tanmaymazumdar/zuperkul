import * as React from 'react'
import marked from 'marked'
import loadable from '@loadable/component'

import { useApp } from '../context'
import compile from '../jsCompiler'
const EditModeWrapper = loadable(_ => import('./EditModeWrapper'))
const ElementProperties = loadable(_ => import('./ElementProperties'))
const GridElement = loadable(_ => import('./GridElement'))
const PageElement = loadable(_ => import('./PageElement'))
const PostElement = loadable(_ => import('./PostElement'))
const MarkdownElement = loadable(_ => import('./MarkdownElement'))
const MasonryElement = loadable(_ => import('./MasonryElement'))
const TileElement = loadable(_ => import('./TileElement'))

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
              months,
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
