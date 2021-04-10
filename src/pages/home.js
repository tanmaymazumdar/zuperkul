import { useState } from 'react'
import { useLocation } from 'react-router'

import { useApp } from '../context'
import Main from './main'

export default function Home() {
  const [selectedTab, setTab] = useState('blog')
  const { state, edit } = useApp()
  let location = useLocation()
  const id = location.pathname === '/' ? 'main' : location.pathname.substr(1)

  const menu = [
    { id: 'blog', label: 'blog' },
    { id: 'article', label: 'article' },
    { id: 'contact', label: 'contact' },
  ]

  return (
    <>
      <header
        className='fixed top-0 left-0 right-0 text-gray-900 h-26 pt-2 text-center z-10 bg-white opacity-80'
        style={{
          backdropFilter: 'saturate(180%) blur(5px)',
          boxShadow: '0 10px 40px 0 rgb(47 47 47 / 10%)',
        }}
      >
        <div className='flex justify-center'>
          {state?.user?.is_super_admin && (
            <div
              className={
                'p-2 cursor-pointer w-9 h-8' +
                (edit?.editMode ? ' bg-rose-300' : ' hover:bg-rose-200')
              }
              onClick={_ => edit.setEditMode(!edit.editMode)}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='16'
                height='16'
                fill='bg-gray-100'
                viewBox='0 0 16 16'
                style={{ opacity: edit?.editMode ? 1 : 0.2 }}
                className={`fill-current${edit?.editMode ? ' text-red-700' : ''}`}
              >
                <path d='M12.146.146a.5.5 0 01.708 0l3 3a.5.5 0 010 .708l-10 10a.5.5 0 01-.168.11l-5 2a.5.5 0 01-.65-.65l2-5a.5.5 0 01.11-.168l10-10zM11.207 2.5L13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 01.5.5v.5h.5a.5.5 0 01.5.5v.5h.293l6.5-6.5zm-9.761 5.175l-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 015 12.5V12h-.5a.5.5 0 01-.5-.5V11h-.5a.5.5 0 01-.468-.325z'></path>
              </svg>
            </div>
          )}
          <div className='flex-grow' />
          <label className='font-bold text-2xl sm:text-4xl' style={{ marginLeft: '-40px' }}>
            ZUPERKÜLBLOG
          </label>
          <div className='flex-grow' />
        </div>

        <ul
          className='text-center flex justify-center mx-auto text-sm sm:text-base'
          style={{ marginTop: '17px' }}
        >
          {menu.map(i => (
            <li
              key={i.id}
              className={`float-left hover:bg-green-100 cursor-pointer p-2 px-4 uppercase text-sm ${
                selectedTab === i.id ? ' border-0 border-b-2 border-green-300' : ''
              }`}
              onClick={_ => setTab(i.id)}
            >
              {i.label}
            </li>
          ))}
        </ul>
      </header>

      <div className='w-full h-28 mb-8' />

      <Main id={id} />
    </>
  )
}
