import loadable from '@loadable/component'

const MatterLoader = loadable(() => import('./MatterLoader'))
const EditModeWrapper = loadable(() => import('./EditModeWrapper'))

export default function PageElement(props) {
  return props.item?.disable ? (
    <div className='disabled-page'>[Page Disabled]</div>
  ) : (
    <EditModeWrapper {...props} className='has-children'>
      {props.item.contents.length > 0 ? (
        props.item.contents.map((child, idx) => (
          <MatterLoader
            {...props}
            id={child.id}
            key={child.id}
            parentItem={props.item}
            pageLevel={props.pageLevel + idx}
          />
        ))
      ) : (
        <div className='text-sm text-gray-400'>[no content]</div>
      )}
    </EditModeWrapper>
  )
}
