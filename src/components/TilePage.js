import MarkdownElement from './MarkdownElement'

export default function TilePage(props) {
  return props.item.content ? (
    <MarkdownElement {...props} />
  ) : (
    <div className='text-sm text-gray-400'>[no content]</div>
  )
}
