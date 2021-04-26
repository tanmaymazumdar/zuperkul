import MatterLoader from '../components/MatterLoader'

export default function Main(props) {
  return (
    <main
      className='md:px-8 md:mx-36 px-6 mx-auto xl:max-w-full xl:mx-36 py-7 my-16'
      style={{ maxWidth: '1280px' }}
    >
      <MatterLoader {...props} asPage={true} pageLevel={0} />
    </main>
  )
}
