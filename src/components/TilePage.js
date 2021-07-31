import EditorElement from './EditorElement'

export default function TilePage(props) {
  return props.item.content ? (
    <EditorElement {...props} />
  ) : (
    <div className='text-sm text-gray-400'>[no content]</div>
  )
}
