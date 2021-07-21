import MatterLoader from '../components/MatterLoader'

export default function Main(props) {
  return (
    <main className='max-w-6xl bg-white mx-auto py-4 my-10 px-5'>
      <MatterLoader {...props} asPage={true} pageLevel={0} />
    </main>
  )
}
