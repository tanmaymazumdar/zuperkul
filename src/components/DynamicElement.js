import * as React from 'react'

import EditModeWrapper from './EditModeWrapper'
import ElementProperties from './ElementProperties'
import GridElement from './GridElement'
import PageElement from './PageElement'
import PostElement from './PostElement'
import PostPageElement from './PostPageElement'
import compile from '../jsCompiler'

export default function DynamicElement(props) {
  const { item } = props

  if (!item) return null

  if (item.element) {
    const renderContent = compile(item.element, props)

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
          },
          props,
        )
  } else {
    return <div>[Failed to load]</div>
  }
}
