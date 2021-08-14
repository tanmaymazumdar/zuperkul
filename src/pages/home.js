import { useEffect, useState } from 'react'
import { useRouteMatch } from 'react-router'
import loadable from '@loadable/component'

import { useApp } from '../context'
const Main = loadable(() => import('./main'))

export default function Home() {
  const [config, setConfig] = useState(null)
  const { state, edit, getHeaderConfig } = useApp()
  let { path, params } = useRouteMatch()

  let id =
    path === '/' ? 'main' : path === '/:id' ? params.id : path === '/category/:id' ? 'main' : ''

  useEffect(() => {
    getHeaderConfig().then(res => setConfig(res))
  }, []) // eslint-disable-line

  return (
    <>
      {(config && !config.hide) || process.env.NODE_ENV === 'development' ? (
        <div className='max-w-6xl h-16 bg-white mx-auto flex py-4 mt-10 px-5'>
          <a className='text-2xl font-medium flex' href='/'>
            <span className='font-light'>tanmay</span>&nbsp;R.&nbsp;
            <span className='font-light'>mazumdar</span>
            {state?.user?.is_super_admin && (
              <div
                className={
                  'p-2 cursor-pointer w-8 h-8 ml-4' +
                  (edit?.editMode ? ' bg-rose-300' : ' hover:bg-rose-200')
                }
                onClick={_ => {
                  _.preventDefault()
                  edit.setEditMode(!edit.editMode)
                }}
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='14'
                  height='14'
                  fill='bg-gray-100'
                  viewBox='0 0 16 16'
                  style={{ opacity: edit?.editMode ? 1 : 0.2 }}
                  className={`fill-current${edit?.editMode ? ' text-red-700' : ''}`}
                >
                  <path d='M12.146.146a.5.5 0 01.708 0l3 3a.5.5 0 010 .708l-10 10a.5.5 0 01-.168.11l-5 2a.5.5 0 01-.65-.65l2-5a.5.5 0 01.11-.168l10-10zM11.207 2.5L13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 01.5.5v.5h.5a.5.5 0 01.5.5v.5h.293l6.5-6.5zm-9.761 5.175l-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 015 12.5V12h-.5a.5.5 0 01-.5-.5V11h-.5a.5.5 0 01-.468-.325z'></path>
                </svg>
              </div>
            )}
          </a>

          <div className='flex-grow' />

          <div className='inline-flex justify-end pt-1'>
            <a href='/'>Contact</a>
          </div>
        </div>
      ) : null}

      {id !== 'main' &&
        ['category/business', 'category/nutrition', 'category/tech'].indexOf(id) === -1 && (
          <div className='max-w-6xl bg-white mx-auto py-4 mt-10 px-5'>
            <h1
              className='my_logo m-0'
              style={{ fontSize: '2em', fontWeight: 100, textAlign: 'center' }}
            >
              Tanmay R. Mazumdar
            </h1>
          </div>
        )}

      <Main id={id} params={params.id} />

      <footer className='py-4 mb-10 mx-16 text-center sm:py-8 sm:mb-14'>
        <div className='flex flex-col justify-center'>
          <div className='mt-1'>
            <p className='text-gray-500'>© 2021 t.r.mazumdar. Based in India.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
