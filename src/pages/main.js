import MatterLoader from '../components/MatterLoader'

export default function Main(props) {
  return (
    <div className='mx-10' style={{ maxWidth: '1400px' }}>
      <MatterLoader {...props} asPage={true} pageLevel={0} />
    </div>
  )
}
