import GridElement from './GridElement'
import PageElement from './PageElement'

export default function MatterView(props) {
  const getContent = item => {
    switch (item.type) {
      case 'page':
        return <PageElement {...props} />
      case 'grid':
        return <GridElement {...props} />
      default:
        return <div className='text-sm text-gray-400'>[missing item or not implemented yet]</div>
    }
  }

  return props?.item ? (
    getContent(props.item)
  ) : (
    <div className='text-sm text-gray-400'>[missing item]</div>
  )
}
