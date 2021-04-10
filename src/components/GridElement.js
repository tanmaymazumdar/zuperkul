import EditModeWrapper from './EditModeWrapper'
import PostElement from './PostElement'

export default function GridElement(props) {
  return (
    <EditModeWrapper {...props} className='has-children'>
      <div className={`responsive-row-element page-width grid gap-4 grid-cols-auto-fit`}>
        {!props.item.contents && 'add item(s) to row'}
        {props.item.contents?.map(child => (
          <EditModeWrapper {...props} item={child} parentItem={props.item} key={child.id}>
            {child.type === 'post' ? (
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
