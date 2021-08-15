import { useLocation, useHistory } from 'react-router'
import loadable from '@loadable/component'

const EditModeWrapper = loadable(_ => import('./EditModeWrapper'))

export default function CategoriesElement(props) {
  if (!props.item) return null
  const { pathname } = useLocation() // eslint-disable-line
  const history = useHistory() // eslint-disable-line

  return (
    <EditModeWrapper {...props} className='has-children'>
      <center className='flex'>
        <ul
          className='m-0 p-0 mx-auto display-block uppercase'
          style={{ listStyle: 'none', maxWidth: 'fit-content' }}
        >
          {props.item.types.split(' ').map(item => (
            <li
              key={item}
              className='float-left m-2 mx-4 cursor-pointer'
              id={item}
              onClick={e => {
                if (e.target.id && e.target.id !== 'all')
                  history.replace('/category/' + e.target.id)
                else history.replace('/')
              }}
            >
              {pathname === '/' && item === 'all' ? (
                <mark style={{ background: '#bbf7d0' }}>{item}</mark>
              ) : pathname === '/category/' + item ? (
                <mark style={{ background: '#bbf7d0' }}>{item}</mark>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      </center>
    </EditModeWrapper>
  )
}
