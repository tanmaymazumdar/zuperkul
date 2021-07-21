import * as React from 'react'
import marked from 'marked'

import EditModeWrapper from './EditModeWrapper'
import ElementProperties from './ElementProperties'
import GridElement from './GridElement'
import PageElement from './PageElement'
import PostElement from './PostElement'
import PostPageElement from './PostPageElement'
import MarkdownElement from './MarkdownElement'
import MasonryElement from './MasonryElement'
import TileElement from './TileElement'
import compile from '../jsCompiler'

export default function DynamicElement(props) {
  const { item } = props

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
              PostPageElement,
              MarkdownElement,
              MasonryElement,
              TileElement,
              marked,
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
