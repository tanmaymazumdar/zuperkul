import MatterLoader from './MatterLoader'
import EditModeWrapper from './EditModeWrapper'

function pageWrapper(item, body, _) {
  return item?.disable ? (
    <div className='disabled-page'>[Page Disabled]</div>
  ) : (
    <div className='page explore-page'>
      <div className='content'>
        <div className='explore-page-body'>{body}</div>
      </div>
    </div>
  )
}

export default function PageElement(props) {
  const { item } = props

  const body = (
    <EditModeWrapper {...props} className='has-children'>
      {item.contents.length > 0 ? (
        item.contents.map(child => (
          <MatterLoader {...props} id={child.id} key={child.id} parentItem={item} />
        ))
      ) : (
        <div className='text-sm text-gray-400'>[no content]</div>
      )}
    </EditModeWrapper>
  )

  const info = item.description && (
    <div className='text-sm text-gray-400'>[Need to implement item's description]</div>
  )

  return pageWrapper(item, body, info)
}
