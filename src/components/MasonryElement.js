import loadable from '@loadable/component'

const EditModeWrapper = loadable(() => import('./EditModeWrapper'))
const TileElement = loadable(() => import('./TileElement'))

export default function MasonryElement(props) {
  if (!props.item) return null

  return (
    <EditModeWrapper {...props} className='has-children'>
      <div
        className='grid gap-1 mb-8'
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gridAutoRows: '200px',
          gridAutoFlow: 'dense',
        }}
      >
        {!props.item.contents && 'add tile(s) to row'}
        {props.item.contents?.map(child => (
          <EditModeWrapper {...props} item={child} parentItem={props.item} key={child.id}>
            <TileElement {...props} key={child.id} id={child.id} item={child} mini={true} />
          </EditModeWrapper>
        ))}
      </div>
    </EditModeWrapper>
  )
}
