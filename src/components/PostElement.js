import dayjs from 'dayjs'
import { useHistory } from 'react-router-dom'

export default function PostElement(props) {
  const { item, mini } = props
  const history = useHistory()

  return !mini ? (
    <div className={`${item.cssClass ? `${item.cssClass}` : 'bg-blue-600'} rounded-3xl p-10`}>
      <label className='text-xs text-blue-300'>
        {dayjs(item.created_at).format('DD MMM').toUpperCase()}
      </label>
      <h1
        className='my-3 text-2xl font-semibold text-white cursor-pointer'
        onClick={_ => {
          history.push(`/${item.id}`)
        }}
      >
        {item.title}
      </h1>
      <p className='text-white'>{item.description}</p>

      {/* <div className='flex mt-12 text-blue-300'>
        <p className='px-2 text-sm'>27</p>
        <p className='px-2 text-sm'>240</p>
      </div> */}
    </div>
  ) : (
    <div
      className={`${item.cssClass ? `${item.cssClass}` : 'bg-blue-600'} rounded-xl p-10 relative`}
      style={{ height: '340px' }}
    >
      <div className='absolute bottom-6 left-8 right-8 text-white'>
        <p className='text-lg'>{item.title}</p>
        <p className='text-xs mt-3'>3 min</p>
      </div>
    </div>
  )
}
