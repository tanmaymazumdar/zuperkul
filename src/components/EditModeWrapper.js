import { useState } from 'react'

import { useApp } from '../context'
import ElementProperties from './ElementProperties'
import ElementNotesEditor from './ElementNotesEditor'
import ChildCardAdder from './ChildCardAdder'

export default function EditModeWrapper(props) {
  const { edit, addItem, deleteItem, reloadParent } = useApp()
  if (!edit.editMode) return props.children

  const { item } = props
  if (!item) return

  const [message, setMessage] = useState(null) // eslint-disable-line
  const [showPrompt, togglePrompt] = useState('') // eslint-disable-line
  const [showNotes, toggleNotes] = useState(false) // eslint-disable-line
  const [showCardAdder, toggleCardAdder] = useState(false) // eslint-disable-line
  const [menu, toggleMenu] = useState(false) // eslint-disable-line
  const allowAddCard = item?.type === 'card-container'
  const allowAddElement =
    ['page', 'grid', 'masonry'].indexOf(
      item?.type === 'post-page' || item?.type === 'postmini-page' ? '' : item.type,
    ) >= 0

  function _addItem(type) {
    addItem({
      parent_id: item.id,
      type,
      created_at: Date.now(),
    })

    reloadParent.setReload(++reloadParent.reload)
  }

  function addTile() {
    addItem({
      parent_id: item.id,
      type: 'tile',
      title: 'Untitled',
      cssClass: '',
      element: 'TileElement',
      created_at: Date.now(),
      // style: JSON.stringify({ blockSize: `${parseInt(Math.random() * 10)}em` }),
    })

    reloadParent.setReload(++reloadParent.reload)
  }

  const addPost = mini => {
    addItem({
      parent_id: item.id,
      type: mini ? 'postmini-page' : 'post-page',
      title: 'Untitled',
      ...(!mini ? { description: 'Your description' } : {}),
      cssClass: 'bg-cyan-300',
      element: 'PostElement',
      created_at: Date.now(),
    })

    reloadParent.setReload(++reloadParent.reload)
  }

  const deletePost = (id, cb) => {
    deleteItem(id, cb)
  }

  return (
    <div className='edit-mode-wrapper relative'>
      {message && <div className='message'>{message}</div>}

      {showPrompt === 'delete' && (
        <div className='p-4 bg-red-200 text-red-800 m-2 text-center text-sm'>
          <div>Delete element and all descendants?</div>
          <div className='buttons mt-3'>
            <span
              className='rounded inline-block cursor-pointer justify-items-center bg-red-600 py-1 px-3 mx-auto mr-2'
              onClick={_ => {
                setMessage('deleting...')
                deletePost(item.id, _ => {
                  setMessage(null)

                  reloadParent.setReload(++reloadParent.reload)
                })
                togglePrompt('')
              }}
            >
              <label className='text-white cursor-pointer'>delete</label>
            </span>
            <span
              className='rounded inline-block cursor-pointer justify-items-center bg-red-600 py-1 px-3 mx-auto'
              onClick={_ => togglePrompt('')}
            >
              <label className='text-white cursor-pointer'>cancel</label>
            </span>
          </div>
        </div>
      )}

      {showPrompt === 'properties' && (
        <ElementProperties
          item={props.item}
          closeRequested={_reload => {
            togglePrompt(false)
            _reload && reloadParent.setReload(++reloadParent.reload)
          }}
        />
      )}

      {showNotes && (
        <ElementNotesEditor
          item={props.item}
          closeRequested={_ => {
            toggleNotes(false)
            reloadParent.setReload(++reloadParent.reload)
          }}
        />
      )}

      <div
        // className={'edit-mode-content block' + (props.className ? ` ${props.className} pt-7` : '')}
        className={`edit-mode-content block${props.className ? ` ${props.className} pt-7` : ''}`}
      >
        {props.children}
      </div>

      <div className='edit-mode-overlay-rect block absolute top-0 left-0 w-full h-full border border-dashed border-red-500 opacity-60 pointer-events-none' />
      <div
        className='edit-mode-overlay-buttons block absolute top-0 right-0 bg-gray-200 text-gray-800 opacity-90'
        style={{ zIndex: 900 - props.pageLevel }}
      >
        <span className='text-sm px-2 text-true-gray-500'>[{item.type}]</span>
        <div className='rbuttons float-right pr-1 pt-1'>
          {allowAddCard && (
            <span
              className='text-gray-800 inline-flex justify-center w-6 pt-1 cursor-pointer hover:bg-gray-900'
              title='add card'
              onClick={_ => toggleCardAdder(!showCardAdder)}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='currentColor'
                className='bi bi-plus'
                viewBox='0 0 16 16'
                width='16'
                height='16'
                id='plus'
              >
                <path d='M8 4a.5.5 0 01.5.5v3h3a.5.5 0 010 1h-3v3a.5.5 0 01-1 0v-3h-3a.5.5 0 010-1h3v-3A.5.5 0 018 4z'></path>
              </svg>
            </span>
          )}

          {showCardAdder && (
            <ChildCardAdder closeRequested={_ => toggleCardAdder(false)} item={item} />
          )}

          {allowAddElement && (
            <span
              className='text-gray-800 inline-flex justify-center w-6 cursor-pointer hover:bg-gray-900 hover:text-warm-gray-50'
              title='add card'
              onClick={_ => {
                let type =
                  item.type === 'page'
                    ? 'add_page_item'
                    : item.type === 'grid'
                    ? 'add_grid_item'
                    : item.type === 'masonry'
                    ? 'add_tile_item'
                    : 'add'
                toggleMenu(menu === type ? null : type)
              }}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='currentColor'
                className='bi bi-plus'
                viewBox='0 0 16 16'
                id='plus'
                width='16'
                height='16'
              >
                <path d='M8 4a.5.5 0 01.5.5v3h3a.5.5 0 010 1h-3v3a.5.5 0 01-1 0v-3h-3a.5.5 0 010-1h3v-3A.5.5 0 018 4z'></path>
              </svg>

              {menu === 'add_page_item' && (
                <ul className='absolute top-full right-0 list-none bg-gray-200 m-0 p-0 min-w-full'>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => _addItem('grid')}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='clone'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Grid
                    </span>
                  </li>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => _addItem('masonry')}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='clone'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Masonry
                    </span>
                  </li>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => _addItem('markdown')}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='clone'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Markdown
                    </span>
                  </li>
                </ul>
              )}

              {menu === 'add_grid_item' && (
                <ul className='absolute top-full right-0 list-none bg-gray-200 m-0 p-0 min-w-full'>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => addPost(false)}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='post'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Post
                    </span>
                  </li>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => addPost(true)}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='post-mini'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Post Mini
                    </span>
                  </li>
                </ul>
              )}

              {menu === 'add_tile_item' && (
                <ul className='absolute top-full right-0 list-none bg-gray-200 m-0 p-0 min-w-full'>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={addTile}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='post'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Tile
                    </span>
                  </li>
                </ul>
              )}

              {menu === 'add' && (
                <ul className='absolute top-full right-0 list-none bg-gray-200 m-0 p-0 min-w-full'>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => {}}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='clone'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Post
                    </span>
                  </li>
                  <li
                    className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'
                    onClick={_ => {}}
                  >
                    <span className='flex py-2 px-4 cursor-pointer text-sm' title='debug'>
                      <div className='pr-2 align-middle pt-1 text-sm' /> Post Mini
                    </span>
                  </li>
                </ul>
              )}

              {menu === 'add_post-page_item' && <ul></ul>}
            </span>
          )}

          <span
            className='text-gray-800 inline-flex justify-center w-6 cursor-pointer hover:bg-gray-900 hover:text-warm-gray-50'
            title='properties'
            onClick={_ => togglePrompt('properties')}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='16'
              height='16'
              fill='currentColor'
              className='fal bi bi-credit-card-2-front'
              viewBox='0 0 21 16'
            >
              <path d='M14 3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12zM2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2z' />
              <path d='M2 5.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1zm0 3a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5z' />
            </svg>
          </span>

          <span
            className='text-gray-800 inline-flex justify-center w-6 cursor-pointer hover:bg-gray-900 hover:text-warm-gray-50'
            title='more options'
            onClick={_ => toggleMenu(menu === 'more' ? null : 'more')}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='currentColor'
              className='bi bi-three-dots-vertical'
              viewBox='0 0 12 16'
              id='three-dots-vertical'
              width='8'
              height='16'
            >
              <path d='M9.5 13a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0-5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0-5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z'></path>
            </svg>

            {menu === 'more' && (
              <ul className='absolute top-full right-0 list-none bg-gray-200 m-0 p-0 min-w-full'>
                <li className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'>
                  <span className='flex py-2 px-4 cursor-pointer text-sm' title='clone'>
                    <div className='pr-2 align-middle pt-1 text-sm'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        fill='currentColor'
                        className=''
                        viewBox='0 0 20 20'
                      >
                        <path
                          fillRule='evenodd'
                          d='M8 7a.5.5 0 0 1 .5.5V9H10a.5.5 0 0 1 0 1H8.5v1.5a.5.5 0 0 1-1 0V10H6a.5.5 0 0 1 0-1h1.5V7.5A.5.5 0 0 1 8 7z'
                        />
                        <path d='M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z' />
                        <path d='M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z' />
                      </svg>
                    </div>
                    Clone
                  </span>
                </li>
                <li className='text-warm-gray-700 hover:bg-gray-900 hover:text-warm-gray-50'>
                  <span
                    className='flex py-2 px-4 cursor-pointer text-sm'
                    title='delete element and all descendents'
                    onClick={_ => togglePrompt('delete')}
                  >
                    <div className='pr-2 align-middle pt-1 text-sm'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        fill='currentColor'
                        className='bi bi-trash'
                        viewBox='0 0 20 20'
                        id='trash'
                        width='16'
                        height='16'
                      >
                        <path d='M5.5 5.5A.5.5 0 016 6v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm2.5 0a.5.5 0 01.5.5v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm3 .5a.5.5 0 00-1 0v6a.5.5 0 001 0V6z'></path>
                        <path
                          fillRule='evenodd'
                          d='M14.5 3a1 1 0 01-1 1H13v9a2 2 0 01-2 2H5a2 2 0 01-2-2V4h-.5a1 1 0 01-1-1V2a1 1 0 011-1H6a1 1 0 011-1h2a1 1 0 011 1h3.5a1 1 0 011 1v1zM4.118 4L4 4.059V13a1 1 0 001 1h6a1 1 0 001-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z'
                        ></path>
                      </svg>
                    </div>
                    Delete
                  </span>
                </li>
              </ul>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
