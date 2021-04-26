import { useState } from 'react'
import { useLocation } from 'react-router'

import { useApp } from '../context'
import Main from './main'

export default function Home() {
  const [menu, toggleMenu] = useState(false)
  const { state, edit } = useApp()
  let location = useLocation()
  const id = location.pathname === '/' ? 'main' : location.pathname.substr(1)

  return (
    <>
      <header className='bg-white'>
        <div className=' w-full md:my-14 my-10'>
          <div className='md:px-8 md:mx-36 px-6 mx-auto xl:max-w-full xl:mx-36 flex'>
            <div className='grid grid-cols-4 flex-grow'>
              <a className='text-2xl font-medium flex' href='/'>
                t.r.<span className='font-light'>mazumdar</span>
                {state?.user?.is_super_admin && (
                  <div
                    className={
                      'p-2 cursor-pointer w-9 h-8 ml-4' +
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

              <div
                className='justify-center hidden md:flex'
                style={{ gridColumn: 'span 2/span 2' }}
              >
                <nav className='flex flex-row pt-1'>
                  <a href='/'>Blog</a>
                  <a className='ml-9' href='/'>
                    About
                  </a>
                </nav>
              </div>

              <div className='md:flex justify-end hidden pt-1'>
                <a href='/'>Contact</a>
              </div>
            </div>
            <div className='md:hidden inline-flex justify-items-end'>
              <button type='button' onClick={_ => toggleMenu(!menu)}>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='1.5em'
                  height='1.5em'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                  focusable='false'
                >
                  <path d='M3 12h18M3 6h18M3 18h18'></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {menu && (
        <div
          className='fixed z-10 inset-0 overflow-y-auto'
          aria-labelledby='modal-title'
          role='dialog'
          aria-modal='true'
        >
          <div className='flex justify-center pt-4 px-4 pb-20 text-center'>
            <div
              className='fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity'
              aria-hidden='true'
            ></div>
            <span className='hidden md:inline-block md:align-middle' aria-hidden='true'>
              &#8203;
            </span>

            <div className='inline-block bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all align-middle w-full'>
              <div className='bg-white px-4 pt-5 pb-4 p-6'>
                <div className='flex items-start'>
                  <a className='text-2xl font-medium' href='/'>
                    t.r.<span className='font-light'>mazumdar</span>
                  </a>
                  <button className='text-xl ml-auto mt-2' onClick={_ => toggleMenu(!menu)}>
                    <svg viewBox='0 0 24 24' focusable='false' width='.5em' aria-hidden='true'>
                      <path
                        fill='currentColor'
                        d='M.439,21.44a1.5,1.5,0,0,0,2.122,2.121L11.823,14.3a.25.25,0,0,1,.354,0l9.262,9.263a1.5,1.5,0,1,0,2.122-2.121L14.3,12.177a.25.25,0,0,1,0-.354l9.263-9.262A1.5,1.5,0,0,0,21.439.44L12.177,9.7a.25.25,0,0,1-.354,0L2.561.44A1.5,1.5,0,0,0,.439,2.561L9.7,11.823a.25.25,0,0,1,0,.354Z'
                      ></path>
                    </svg>
                  </button>
                </div>

                <div className='mt-6'>
                  <a
                    target='_blank'
                    rel='noopener noreferrer'
                    className='h-10 inline-flex'
                    href='https://docs.upstash.com'
                  >
                    <div className='css-1ilyui9'>Blog</div>
                  </a>
                  <hr />
                  <a
                    target='_blank'
                    rel='noopener noreferrer'
                    className=' mt-4 h-10 inline-flex'
                    href='https://blog.upstash.com'
                  >
                    <div className='css-1ilyui9'>About</div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Main id={id} />

      <footer className='py-8 mb-24 mx-44 text-center'>
        <div className='flex flex-col justify-center'>
          <div className='mt-10'>
            <a
              target='_blank'
              rel='noopener noreferrer'
              className='cursor-pointer inline-flex text-md w-auto h-12 bg-gray-200 px-4 py-2 rounded-full'
              aria-label='Upstash on Twitter'
              href='https://twitter.com/upstash'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                width='1.3em'
                aria-hidden='true'
                focusable='false'
                className='css-bk9fzy'
              >
                <path
                  fill='currentColor'
                  d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'
                ></path>
              </svg>
            </a>
            <a
              target='_blank'
              rel='noopener noreferrer'
              className='cursor-pointer inline-flex text-md w-auto h-12 bg-gray-200 px-4 py-2 rounded-full ml-4'
              aria-label='Upstash on Medium'
              href='https://blog.upstash.com'
            >
              <svg
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
                width='1.3em'
                aria-hidden='true'
                focusable='false'
                className='css-bk9fzy'
              >
                <path
                  fill='currentColor'
                  d='M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z'
                ></path>
              </svg>
            </a>
            <a
              target='_blank'
              rel='noopener noreferrer'
              className='cursor-pointer inline-flex text-md w-auto h-12 bg-gray-200 px-4 py-2 rounded-full ml-4'
              aria-label='Upstash on Discord'
              href='https://discord.gg/w9SenAtbme'
            >
              <svg
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
                width='1.3em'
                aria-hidden='true'
                focusable='false'
                className='css-bk9fzy'
              >
                <path
                  fill='currentColor'
                  d='M20.222 0c1.406 0 2.54 1.137 2.607 2.475V24l-2.677-2.273-1.47-1.338-1.604-1.398.67 2.205H3.71c-1.402 0-2.54-1.065-2.54-2.476V2.48C1.17 1.142 2.31.003 3.715.003h16.5L20.222 0zm-6.118 5.683h-.03l-.202.2c2.073.6 3.076 1.537 3.076 1.537-1.336-.668-2.54-1.002-3.744-1.137-.87-.135-1.74-.064-2.475 0h-.2c-.47 0-1.47.2-2.81.735-.467.203-.735.336-.735.336s1.002-1.002 3.21-1.537l-.135-.135s-1.672-.064-3.477 1.27c0 0-1.805 3.144-1.805 7.02 0 0 1 1.74 3.743 1.806 0 0 .4-.533.805-1.002-1.54-.468-2.14-1.404-2.14-1.404s.134.066.335.2h.06c.03 0 .044.015.06.03v.006c.016.016.03.03.06.03.33.136.66.27.93.4a8.18 8.18 0 001.8.536c.93.135 1.996.2 3.21 0 .6-.135 1.2-.267 1.8-.535.39-.2.87-.4 1.397-.737 0 0-.6.936-2.205 1.404.33.466.795 1 .795 1 2.744-.06 3.81-1.8 3.87-1.726 0-3.87-1.815-7.02-1.815-7.02-1.635-1.214-3.165-1.26-3.435-1.26l.056-.02zm.168 4.413c.703 0 1.27.6 1.27 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.334.002-.74.573-1.338 1.27-1.338zm-4.543 0c.7 0 1.266.6 1.266 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.334 0-.74.57-1.338 1.27-1.338z'
                ></path>
              </svg>
            </a>
          </div>

          <div className='mt-10'>
            <a href='https://docs.upstash.com/docs/help/support'>Contact Me</a>
          </div>

          <div className='mt-10'>
            <p className='text-xl'>© 2021 t.r.mazumdar. Based in India.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
