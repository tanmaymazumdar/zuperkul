import EditModeWrapper from './EditModeWrapper'
import DynamicElement from './DynamicElement'

export default function MarkdownElement(props) {
  return (
    <EditModeWrapper {...props}>
      <DynamicElement {...props} />
    </EditModeWrapper>
  )
}
