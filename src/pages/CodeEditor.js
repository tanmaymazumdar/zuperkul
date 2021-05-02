import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Editor from '@monaco-editor/react'

import { useEditor, EditorProvider } from '../context'

const EXPLORER = [
  {
    id: 1,
    type: 'root',
    name: 'Files',
    path: '',
  },
  {
    id: 2,
    type: 'folder',
    name: 'components',
    path: './components',
  },
]

const AppRoot = styled.div`
  display: flex;
  overflow: hidden;
  height: 100vh;
  flex-direction: column;
  background-color: #fff;
  font-family: Lato, sans-serif;

  * {
    box-sizing: border-box;
  }

  .menu__bar {
    --menu-height: 40px;
    z-index: 100;
    display: flex;
    flex-shrink: 0;
    width: 100%;
    height: var(--menu-height);
    line-height: var(--menu-height);
    padding-right: 1px;
    color: #666;
    background: var(--debug);
    background: #eaeaea;
    padding-left: 20px;
  }

  .side__bar {
    display: flex;
    flex-grow: 1;
    inset: 0% 80% 0% 0%;
  }
`

const Div = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;

  nav {
    width: 100%;
    height: 40px;
    background: #eaeaea;
    color: #666;
    display: flex;
    flex-shrink: 0;
    padding: 7px 16px;
  }

  .container {
    width: 100%;
    height: 100vh;
    display: grid;
    grid-template-columns: 50px auto;
  }

  .sidebar {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #eaeaea;

    button.is__active {
      opacity: 1;
    }

    button {
      background-image: none;
      height: 50px;
      line-height: 50;
      width: 50px;
      background-size: 50px;
      font-size: 50px;
      display: flex;
      transition: all 0.1s ease;
      max-height: 100%;
      padding: 0;
      flex-shrink: 0;
      background-position: 50%;
      background-repeat: no-repeat;
      cursor: pointer;
      opacity: 0.6;
      outline: none;

      svg {
        margin: auto;

        path {
          fill: #666;
        }
      }

      &:hover {
        opacity: 1;
      }
    }
  }

  .main {
    width: 100%;
    height: 100vh;
    display: flex;
  }

  .explorer {
    width: 250px;
    height: 100vh;
    background: #f3f3f3;

    .file__input {
      user-select: none;
      margin: 0;
      overflow: visible;
      outline: none;
      font: inherit;
      border: 1px solid #4288fd66;
      padding: 2px 1px;
      margin-left: -2px;
      color: #616161;
      background: #fff;
      flex-grow: 1;
      height: 100%;
      width: 100%;
      position: relative;
      box-sizing: border-box;
      font-size: 12px;
    }

    .files__or__folders.is__active {
      background-color: #4299e1 !important;
      color: #fff;

      .controls > button > svg > path {
        fill: #fff;
      }
    }

    .files__or__folders {
      display: flex;

      h4 {
        font-size: 13px;
        line-height: 1.8;
      }

      .controls {
        opacity: 0;
        padding: 1px 0;
        line-height: 1;

        button {
          svg {
            margin-top: 2px;
            display: inline-block;
          }
        }
      }

      &:hover {
        background: #e8e8e8;

        .controls {
          opacity: 1;
        }
      }
    }
  }

  .editor {
    width: calc(100% - 250px);
    height: 100vh;
  }
`

function FileExplorer(props) {
  const { getIOFiles } = useEditor()
  const [files, setFiles] = useState([...EXPLORER])
  const [fileSelected, setFile] = useState(null)
  const inputMode = useRef()

  async function fetchData() {
    let data = await getIOFiles()
    data = data.sort((a, b) => (a.name > b.name ? 1 : -1))
    let _files = [...files]
    for (let item of [...data]) if (!_files.find(d => d.id === item.id)) _files.push(item)

    setFiles(_files)
  }

  useEffect(() => {
    fetchData()
  }, []) // eslint-disable-line

  return (files || []).map(i => (
    <div
      key={i.id}
      className={'files__or__folders' + (fileSelected === i.id ? ' is__active' : '')}
      style={{
        background: i.type === 'root' ? '#80808033' : '',
        // color: fileSelected === i.id ? '#fff' : '#555',
      }}
    >
      {i.type === 'folder' && (
        <span className='mr-1 icons' style={{ marginTop: '4px' }}>
          <svg width='16' height='16' viewBox='0 0 16 16'>
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M7.97602 10.0719L12.3333 5.7146L12.952 6.33332L8.28538 11L7.66666 11L3 6.33332L3.61872 5.7146L7.97602 10.0719Z'
              fill='#424242'
            ></path>
          </svg>
        </span>
      )}

      {i.type === 'folder' && (
        <span className='mr-1 icons' style={{ marginTop: '4px' }}>
          <svg width='14' height='14' viewBox='0 0 15 12' style={{ fontSize: '15px' }}>
            <path
              d='M12.333 10H1.667V3.333h10.666V10zm0-8H7L5.667.667h-4C.927.667.333 1.26.333 2v8c0 .736.597 1.333 1.334 1.333h10.666c.737 0 1.334-.597 1.334-1.333V3.333c0-.74-.6-1.333-1.334-1.333z'
              fill='#2196F3'
              fillRule='evenodd'
            ></path>
          </svg>
        </span>
      )}

      {i.type === 'file' && (
        <span
          className='mr-1 ml-6'
          style={{ marginTop: '4px' }}
          onClick={_ => {
            if (i.type === 'file') {
              props?.onFileSelected?.(i)
              setFile(i.id)
            }
          }}
        >
          <svg viewBox='-40 -40 586 586' width='14' height='14' fill='#E79627'>
            <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
          </svg>
        </span>
      )}

      <input
        type='text'
        ref={inputMode}
        onKeyUp={e => {
          if (e.key === 'Enter') {
            delete i.isNewlyCreated

            setFiles(
              [...files].map(d => ({
                ...d,
                isEditMode: false,
                name: d.id === i.id ? e.target.value : d.name,
              })),
            )

            // TODO: Save file name into DB

            props?.onFileSelected?.(i)
            setFile(i.id)
          }
        }}
        onBlur={e => {
          if (e.target.value) {
            setFiles(
              [...files].map(d => ({
                ...d,
                isEditMode: false,
                name: d.id === i.id ? e.target.value : d.name,
              })),
            )

            // TODO: Save file name into DB

            props?.onFileSelected?.(i)
            setFile(i.id)
          } else {
            setFiles([...files].filter(d => !(typeof d.id === 'number' && d.isEditMode)))
          }
        }}
        className={i.isEditMode ? 'file__input' : 'file__input hidden'}
      />
      <h4
        className={
          'flex flex-grow' +
          (i.type === 'root' ? ' uppercase font-medium text-gray-500 ml-1' : ' cursor-pointer') +
          (i.isEditMode ? ' hidden' : '')
        }
        onClick={_ => {
          if (i.type === 'file') {
            props?.onFileSelected?.(i)
            setFile(i.id)
          }
        }}
      >
        {i.name}
      </h4>

      <span className='controls mr-2'>
        {i.type === 'folder' && (
          <>
            <button
              aria-label='add file'
              onClick={_ => {
                setFiles([
                  ...files,
                  {
                    id: Date.now(),
                    type: 'file',
                    name: '',
                    isEditMode: true,
                    path: './components/',
                    lang: 'javascript',
                    isNewlyCreated: true,
                  },
                ])
                inputMode.current && inputMode.current.focus()
              }}
            >
              <svg
                width='14'
                height='14'
                viewBox='0 0 16 16'
                fill='none'
                className='vscode-icon'
                style={{ margin: '0 3px' }}
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M4 7H3V4H0V3h3V0h1v3h3v1H4v3zm6.5-5.9l3.4 3.5.1.4v8.5l-.5.5h-10l-.5-.5V8h1v5h9V6H9V2H5V1h5.2l.3.1zM10 2v3h2.9L10 2z'
                  fill='#888'
                ></path>
              </svg>
            </button>
            {/* <button aria-label='add folder'>
                <svg
                  width='14'
                  height='14'
                  viewBox='0 0 16 16'
                  fill='none'
                  className='vscode-icon'
                  style={{ margin: '0 3px' }}
                >
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M7 3H4V0H3v3H0v1h3v3h1V4h3V3zM5.5 7H5V6h.3l.8-.9.4-.1H14V4H8V3h6.5l.5.5v10l-.5.5h-13l-.5-.5V5h1v8h12V6H6.7l-.8.9-.4.1z'
                    fill='#888'
                  ></path>
                </svg>
              </button> */}
          </>
        )}
        {i.type === 'file' && !i.isEditMode && (
          <>
            <button
              aria-label='rename'
              onClick={_ => {
                _.preventDefault()
                inputMode.current.value = i.name
                inputMode.current.focus()
                setFiles([...files].map(d => ({ ...d, isEditMode: d.id === i.id })))
              }}
            >
              <svg
                width='14'
                height='14'
                viewBox='0 0 16 16'
                fill='none'
                className='vscode-icon'
                style={{ margin: '0 3px' }}
              >
                <path
                  d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                  fill='#888'
                ></path>
              </svg>
            </button>
            <button
              aria-label='remove'
              onClick={_ => {
                _.preventDefault()
                setFiles([...files].filter(d => d.id !== i.id))

                // TODO: Save file name into DB
              }}
            >
              <svg
                width='14'
                height='14'
                viewBox='0 0 16 16'
                fill='none'
                className='vscode-icon'
                style={{ margin: '0 3px' }}
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                  fill='#888'
                ></path>
              </svg>
            </button>
          </>
        )}
      </span>
    </div>
  ))
}

function CodeEditors() {
  const { navigation, updateIOFiles, debounce } = useEditor()
  const [fileSelected, setFileSelection] = useState(null)
  let fs = { ...fileSelected }

  if (fs && fs.value) fs.value = atob(`${fs.value}`)

  const handleEditorChange = debounce(value => {
    // TODO: cancel the old calls and keep the latest 1, when hitting multiple calls.
    updateIOFiles(fileSelected.id, { ...fileSelected, value: btoa(value) })
  }, 2000)

  return (
    <Div>
      <nav>Code Editor</nav>
      <div className='container'>
        <div className='sidebar'>
          <button
            data-for='0.8942005338886971'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className={navigation.item === 'files' ? 'is__active' : ''}
            onClick={_ => navigation.setItem('files')}
          >
            <svg
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M8.50001 0L17.5 3.57628e-07L22 4.5V16.5682L20.7046 18H16V22.5682L14.5682 24H2.5L1 22.5682L1 7.50001L2.5 6.00001L7.00001 5.99999V1.5L8.50001 0ZM16 1.5V6.00001H20.5L20.5 16.5H8.50001L8.50001 1.5L16 1.5ZM19.8787 4.5L17.5 2.12132V4.5H19.8787ZM7.00001 7.50001V16.5682L8.50001 18H14.5V22.5H2.5L2.5 7.50001H7.00001Z'
                fill='white'
              ></path>
            </svg>
          </button>

          <button
            data-for='0.8832675358492623'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className={navigation.item === 'settings' ? 'is__active' : ''}
            onClick={_ => navigation.setItem('settings')}
          >
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M14.3456 0L15.2003 4.27366L18.8266 1.85612L22.1438 5.17332L19.7263 8.79966L24 9.6544V14.3456L19.7263 15.2004L22.1439 18.8267L18.8267 22.1439L15.2003 19.7263L14.3456 24H9.65436L8.79963 19.7264L5.17333 22.1439L1.85613 18.8267L4.27367 15.2004L0 14.3456V9.6544L4.27366 8.79966L1.85612 5.17335L5.17332 1.85614L8.79964 4.27369L9.65436 3.56734e-05L14.3456 0ZM10.8841 1.50003L10.0608 5.61666L8.8575 6.11504L5.36445 3.78634L3.78631 5.36448L6.11502 8.85754L5.6166 10.0608L1.5 10.8841V13.1159L5.6166 13.9392L6.11503 15.1425L3.78632 18.6356L5.36446 20.2137L8.85752 17.885L10.0607 18.3834L10.8841 22.5H13.1159L13.9392 18.3834L15.1425 17.885L18.6355 20.2137L20.2137 18.6355L17.885 15.1425L18.3834 13.9392L22.5 13.1159V10.8841L18.3834 10.0608L17.885 8.85751L20.2137 5.36445L18.6355 3.78631L15.1425 6.11501L13.9392 5.61664L13.1159 1.50001L10.8841 1.50003ZM12 8.42311C10.0245 8.42311 8.42306 10.0245 8.42306 12C8.42306 13.9755 10.0245 15.5769 12 15.5769C13.9755 15.5769 15.5769 13.9755 15.5769 12C15.5769 10.0245 13.9755 8.42311 12 8.42311ZM6.92306 12C6.92306 9.19612 9.19607 6.92311 12 6.92311C14.8039 6.92311 17.0769 9.19612 17.0769 12C17.0769 14.8039 14.8039 17.0769 12 17.0769C9.19607 17.0769 6.92306 14.8039 6.92306 12Z'
                fill='#666'
              ></path>
            </svg>
          </button>
        </div>
        <div className='main'>
          <div className={'explorer' + (navigation.item === 'files' ? '' : ' hidden')}>
            <FileExplorer onFileSelected={file => setFileSelection(file)} />
          </div>
          <div className={'editor' + (navigation.item === 'files' ? '' : ' hidden')}>
            {fs && Object.keys(fs).length > 0 && (
              <Editor
                className='inline-block'
                height='100%'
                width='100%'
                defaultLanguage={fs?.lang}
                defaultValue={fs.value ? fs.value : ''}
                value={fs.value ? fs.value : ''}
                options={{
                  minimap: { enabled: false },
                  formatOnPaste: true,
                  tabSize: 2,
                  autoIndent: true,
                  autoClosingBrackets: 'always',
                  autoClosingQuotes: 'always',
                }}
                onChange={handleEditorChange}
              />
            )}
          </div>

          {navigation.item === 'settings' && <div>[todo] Setting Panel</div>}
        </div>
      </div>
    </Div>
  )
}

export default function CE() {
  return (
    <EditorProvider>
      <CodeEditors />
    </EditorProvider>
  )
}

function CodeEditor() {
  return (
    <AppRoot>
      <nav className='menu__bar'>CodeEditor</nav>
      <div className='flex relative flex-grow overflow-hidden bg-white' style={{ height: '100vh' }}>
        {/* <div className='flex flex-col items-center z-10 bg-gray-200 border-r border-gray-300'>
          <button
            data-for='0.8942005338886971'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className='opacity-60'
            style={{
              backgroundImage: 'none',
              height: '50px',
              lineHeight: 50,
              width: '50px',
              backgroundSize: '50px',
              fontSize: '50px',
              display: 'flex',
              transition: 'all .1s ease',
              maxHeight: '100%',
              padding: 0,
              flexShrink: 0,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              cursor: 'pointer',
            }}
          >
            <svg
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              style={{ margin: 'auto' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M8.50001 0L17.5 3.57628e-07L22 4.5V16.5682L20.7046 18H16V22.5682L14.5682 24H2.5L1 22.5682L1 7.50001L2.5 6.00001L7.00001 5.99999V1.5L8.50001 0ZM16 1.5V6.00001H20.5L20.5 16.5H8.50001L8.50001 1.5L16 1.5ZM19.8787 4.5L17.5 2.12132V4.5H19.8787ZM7.00001 7.50001V16.5682L8.50001 18H14.5V22.5H2.5L2.5 7.50001H7.00001Z'
                fill='white'
                style={{ fill: '#666' }}
              ></path>
            </svg>
          </button>
          
          <button
            data-for='0.14281921991578028'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className='opacity-60'
            style={{
              backgroundImage: 'none',
              height: '50px',
              lineHeight: 50,
              width: '50px',
              backgroundSize: '50px',
              fontSize: '50px',
              display: 'flex',
              transition: 'all .1s ease',
              maxHeight: '100%',
              padding: 0,
              flexShrink: 0,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              cursor: 'pointer',
            }}
          >
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              style={{ margin: 'auto' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M22.5 8.25C22.5 11.9779 19.4779 15 15.75 15C12.0221 15 9 11.9779 9 8.25C9 4.52208 12.0221 1.5 15.75 1.5C19.4779 1.5 22.5 4.52208 22.5 8.25ZM24 8.25C24 12.8063 20.3063 16.5 15.75 16.5C13.8323 16.5 12.0674 15.8457 10.6664 14.7481L2.62509 23.8677L1.5 22.8756L9.57353 13.7195C8.28334 12.2636 7.5 10.3483 7.5 8.25C7.5 3.69365 11.1937 0 15.75 0C20.3063 0 24 3.69365 24 8.25Z'
                fill='#666'
              ></path>
            </svg>
          </button>
          
          <button
            data-for='0.4696564340821976'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            style={{
              backgroundImage: 'none',
              height: '50px',
              lineHeight: 50,
              width: '50px',
              backgroundSize: '50px',
              fontSize: '50px',
              display: 'flex',
              transition: 'all .1s ease',
              maxHeight: '100%',
              padding: 0,
              flexShrink: 0,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              cursor: 'pointer',
            }}
          >
            <svg
              viewBox='0 0 50 68'
              xmlns='http://www.w3.org/2000/svg'
              width='28'
              height='28'
              style={{ margin: 'auto' }}
            >
              <path
                className='p1'
                style={{ fill: '#666' }}
                d='M1.6066989,43.8732883 L8.22720994,1.29197398 C8.32777924,0.643112236 8.82990599,0.131546879 9.47412157,0.0216238467 C10.1183371,-0.0882991861 10.7603352,0.228043208 11.0683702,0.807184472 L18.1864641,14.1675251 L1.6066989,43.8732883 Z'
              ></path>
              <path
                className='p2'
                style={{ fill: '#666' }}
                d='M30.7475829,20.0079026 L25.6540055,10.2624884 C25.3913218,9.76069235 24.8735865,9.44650145 24.3093923,9.44650145 C23.7451981,9.44650145 23.2274628,9.76069235 22.964779,10.2624884 L0.600138122,50.3435104 L30.7475829,20.0079026 Z'
              ></path>
              <path className='p3' d='M20,16 L0,50 L25,25 Z'></path>
              <path
                className='p4'
                style={{ fill: '#666' }}
                d='M48.6187845,54.2065575 L42.3173343,15.0187697 C42.2221419,14.4559508 41.8224842,13.9935122 41.2812968,13.8199848 C40.7401094,13.6464574 40.147804,13.7908309 39.7458564,14.1942458 L0,54.2065575 L21.9924033,66.6011364 C23.3734166,67.3760485 25.0554508,67.3760485 26.4364641,66.6011364 L48.6187845,54.2065575 Z'
              ></path>
            </svg>
          </button>
          
          <button
            data-for='0.5163175876257808'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className='opacity-60'
            style={{
              backgroundImage: 'none',
              height: '50px',
              lineHeight: 50,
              width: '50px',
              backgroundSize: '50px',
              fontSize: '50px',
              display: 'flex',
              transition: 'all .1s ease',
              maxHeight: '100%',
              padding: 0,
              flexShrink: 0,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              cursor: 'pointer',
            }}
          >
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              style={{ margin: 'auto' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M13.5 1.5L15 0H22.5L24 1.5V9L22.5 10.5H15L13.5 9V1.5ZM15 1.5V9H22.5V1.5H15ZM0 15V6L1.5 4.5H9L10.5 6V13.5H18L19.5 15V22.5L18 24H10.5H9H1.5L0 22.5V15ZM9 13.5V6H1.5V13.5H9ZM9 15H1.5V22.5H9V15ZM10.5 22.5H18V15H10.5V22.5Z'
                fill='#666'
              ></path>
            </svg>
          </button>
          
          <button
            data-for='0.8832675358492623'
            data-tip='true'
            data-noexpand='true'
            currentitem='false'
            className='opacity-60'
            style={{
              backgroundImage: 'none',
              height: '50px',
              lineHeight: 50,
              width: '50px',
              backgroundSize: '50px',
              fontSize: '50px',
              display: 'flex',
              transition: 'all .1s ease',
              maxHeight: '100%',
              padding: 0,
              flexShrink: 0,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              cursor: 'pointer',
            }}
          >
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              style={{ margin: 'auto' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M14.3456 0L15.2003 4.27366L18.8266 1.85612L22.1438 5.17332L19.7263 8.79966L24 9.6544V14.3456L19.7263 15.2004L22.1439 18.8267L18.8267 22.1439L15.2003 19.7263L14.3456 24H9.65436L8.79963 19.7264L5.17333 22.1439L1.85613 18.8267L4.27367 15.2004L0 14.3456V9.6544L4.27366 8.79966L1.85612 5.17335L5.17332 1.85614L8.79964 4.27369L9.65436 3.56734e-05L14.3456 0ZM10.8841 1.50003L10.0608 5.61666L8.8575 6.11504L5.36445 3.78634L3.78631 5.36448L6.11502 8.85754L5.6166 10.0608L1.5 10.8841V13.1159L5.6166 13.9392L6.11503 15.1425L3.78632 18.6356L5.36446 20.2137L8.85752 17.885L10.0607 18.3834L10.8841 22.5H13.1159L13.9392 18.3834L15.1425 17.885L18.6355 20.2137L20.2137 18.6355L17.885 15.1425L18.3834 13.9392L22.5 13.1159V10.8841L18.3834 10.0608L17.885 8.85751L20.2137 5.36445L18.6355 3.78631L15.1425 6.11501L13.9392 5.61664L13.1159 1.50001L10.8841 1.50003ZM12 8.42311C10.0245 8.42311 8.42306 10.0245 8.42306 12C8.42306 13.9755 10.0245 15.5769 12 15.5769C13.9755 15.5769 15.5769 13.9755 15.5769 12C15.5769 10.0245 13.9755 8.42311 12 8.42311ZM6.92306 12C6.92306 9.19612 9.19607 6.92311 12 6.92311C14.8039 6.92311 17.0769 9.19612 17.0769 12C17.0769 14.8039 14.8039 17.0769 12 17.0769C9.19607 17.0769 6.92306 14.8039 6.92306 12Z'
                fill='#666'
              ></path>
            </svg>
          </button>
          
          <div className='mt-auto mb-8'>
            <button
              data-for='0.9570673197501913'
              data-tip='true'
              data-noexpand='true'
              currentitem='false'
              className='opacity-60'
              style={{
                backgroundImage: 'none',
                height: '35px',
                lineHeight: 35,
                width: '35px',
                backgroundSize: '16px',
                fontSize: '16px',
                display: 'flex',
                transition: 'all .1s ease',
                maxHeight: '100%',
                padding: 0,
                flexShrink: 0,
                backgroundPosition: '50%',
                backgroundRepeat: 'no-repeat',
                color: '#666',
              }}
            >
              <svg
                width='1em'
                height='1em'
                viewBox='0 0 16 16'
                fill='none'
                className='m-auto'
                style={{ height: '22px', marginBottom: '5px', fontSize: '14px' }}
              >
                <path
                  d='M8 1a7 7 0 100 14A7 7 0 008 1zm0 13V2a6 6 0 110 12z'
                  fill='#666'
                  style={{ color: '#666' }}
                ></path>
              </svg>
            </button>
            
            <div className='flex m-1 justify-center'>
              <button
                data-for='0.12915148868267146'
                data-tip='true'
                data-noexpand='true'
                currentitem='false'
                className='opacity-60'
                style={{
                  backgroundImage: 'none',
                  height: '20px',
                  lineHeight: 20,
                  width: '20px',
                  backgroundSize: '16px',
                  fontSize: '16px',
                  display: 'flex',
                  transition: 'all .1s ease',
                  maxHeight: '100%',
                  padding: 0,
                  flexShrink: 0,
                  backgroundPosition: '50%',
                  backgroundRepeat: 'no-repeat',
                  color: '#666',
                }}
              >
                <svg
                  width='1em'
                  height='1em'
                  viewBox='0 0 16 16'
                  fill='none'
                  className='vscode-icon'
                  style={{ width: '20px', fontSize: '14px' }}
                >
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M1.5 1h13l.5.5v12l-.5.5h-13l-.5-.5v-12l.5-.5zM2 5v8h12V5H2zm0-1h12V2H2v2z'
                    fill='#666'
                    style={{ color: '#666' }}
                  ></path>
                </svg>
              </button>
              
            </div>
          </div>
        </div> */}

        <div className='flex flex-grow'>
          <div className='relative box-border w-full'>
            <div className='absolute top-0 left-0 w-full h-full'>
              <div className='absolute box-border' style={{ inset: '0% 80% 0% 0%' }}>
                <aside
                  className='flex flex-col h-full overflow-y-hidden'
                  style={{ background: '#f3f3f3' }}
                >
                  <div className='flex-grow overflow-y-auto'>
                    <div
                      className='flex flex-col text-white w-full overflow-x-hidden'
                      style={{ background: '#f3f3f3' }}
                    >
                      <div
                        className='flex px-2 flex-shrink-0 select-none'
                        style={{ minHeight: '35px' }}
                      >
                        <h2
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            flexGrow: 1,
                            textTransform: 'uppercase',
                            fontSize: '11px',
                            fontWeight: 400,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            color: '#666',
                          }}
                        >
                          Project
                        </h2>
                        <div className='flex flex-shrink-0 justify-end'>
                          <button
                            data-for='0.5838582820244496'
                            data-tip='true'
                            data-noexpand='true'
                            className='flex flex-shrink-0 justify-end'
                            currentitem='false'
                            style={{
                              backgroundImage: 'none',
                              height: '35px',
                              lineHeight: 35,
                              width: '35px',
                              backgroundSize: '16px',
                              fontSize: '16px',
                              display: 'flex',
                              transition: 'all .1s ease',
                              maxHeight: '100%',
                              padding: 0,
                              flexShrink: 0,
                              backgroundPosition: '50%',
                              backgroundRepeat: 'no-repeat',
                            }}
                          >
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              viewBox='0 0 24 24'
                              fill='#434343'
                              style={{ height: '16px', margin: 'auto' }}
                            >
                              <path d='M 12 2 C 6.814 1.85 5.65625 6 5.65625 6 C 5.65625 6 1.083 6.542 1 11 C 0.948 13.756 3.243 16 6 16 L 9 16 L 9 14 L 6 14 C 4.346 14 2.967 12.654 3 11 C 3.062 7.906 6.9375 7.8125 6.9375 7.8125 C 6.9375 7.8125 8.003 3.847 12 4 C 16.906 4.188 17.3125 9.75 17.3125 9.75 C 17.3125 9.75 20.969 9.656 21 12 C 21.015 13.103 20.103 14 19 14 L 15 14 L 15 16 L 19 16 C 21.205 16 23.037 14.205 23 12 C 22.937 8.25 18.9375 7.96875 18.9375 7.96875 C 18.9375 7.96875 18.5 2.188 12 2 z M 11 10 L 11 17 L 8 17 L 12 22 L 16 17 L 13 17 L 13 10 L 11 10 z'></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className='flex flex-col box-border'>
                      <section className='box-border text-gray-700'>
                        <header
                          className='flex items-stretch px-1 cursor-pointer'
                          style={{ height: '22px', background: '#80808033' }}
                        >
                          <button className='items-center flex flex-shrink-0 p-0'>
                            <svg
                              width='16'
                              height='16'
                              viewBox='0 0 16 16'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M7.97602 10.0719L12.3333 5.7146L12.952 6.33332L8.28538 11L7.66666 11L3 6.33332L3.61872 5.7146L7.97602 10.0719Z'
                                fill='#424242'
                              ></path>
                            </svg>
                          </button>
                          <h4
                            className='uppercase pl-1 select-none flex flex-grow items-center'
                            style={{ fontSize: '11px', letterSpacing: '.5px', fontWeight: 600 }}
                          >
                            Files
                          </h4>
                          <span
                            className='flex item-center h-full overflow-hidden'
                            style={{ visibility: 'hidden' }}
                          >
                            <button className='opacity-60' aria-label='add file'>
                              <svg
                                width='1em'
                                height='1em'
                                viewBox='0 0 16 16'
                                fill='none'
                                className='vscode-icon'
                                style={{ fontSize: '14px' }}
                              >
                                <path
                                  fillRule='evenodd'
                                  clipRule='evenodd'
                                  d='M4 7H3V4H0V3h3V0h1v3h3v1H4v3zm6.5-5.9l3.4 3.5.1.4v8.5l-.5.5h-10l-.5-.5V8h1v5h9V6H9V2H5V1h5.2l.3.1zM10 2v3h2.9L10 2z'
                                  fill='#C5C5C5'
                                ></path>
                              </svg>
                            </button>
                            <button
                              className='opacity-60'
                              aria-label='add folder'
                              style={{ marginLeft: '5px' }}
                            >
                              <svg
                                width='1em'
                                height='1em'
                                viewBox='0 0 16 16'
                                fill='none'
                                className='vscode-icon'
                                style={{ fontSize: '14px' }}
                              >
                                <path
                                  fillRule='evenodd'
                                  clipRule='evenodd'
                                  d='M7 3H4V0H3v3H0v1h3v3h1V4h3V3zM5.5 7H5V6h.3l.8-.9.4-.1H14V4H8V3h6.5l.5.5v10l-.5.5h-13l-.5-.5V5h1v8h12V6H6.7l-.8.9-.4.1z'
                                  fill='#C5C5C5'
                                ></path>
                              </svg>
                            </button>
                          </span>
                        </header>
                      </section>
                    </div>

                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-2 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                        style={{ paddingLeft: '10px' }}
                      >
                        <span style={{ marginTop: '3px', marginRight: '2px' }}>
                          <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M7.97602 10.0719L12.3333 5.7146L12.952 6.33332L8.28538 11L7.66666 11L3 6.33332L3.61872 5.7146L7.97602 10.0719Z'
                              fill='#424242'
                            ></path>
                          </svg>
                        </span>

                        <span style={{ marginTop: '3px' }}>
                          <svg
                            width='14'
                            height='14'
                            viewBox='0 0 15 12'
                            className='mx-1'
                            style={{ fontSize: '15px' }}
                          >
                            <path
                              d='M12.333 10H1.667V3.333h10.666V10zm0-8H7L5.667.667h-4C.927.667.333 1.26.333 2v8c0 .736.597 1.333 1.334 1.333h10.666c.737 0 1.334-.597 1.334-1.333V3.333c0-.74-.6-1.333-1.334-1.333z'
                              fill='#2196F3'
                              fillRule='evenodd'
                            ></path>
                          </svg>
                        </span>

                        <span
                          className='flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px', marginLeft: '2px' }}
                        >
                          components
                        </span>

                        {false && (
                          <input
                            type='text'
                            spellcheck='false'
                            value='src'
                            style={{
                              border: '1px solid #666',
                              padding: '2px 1px',
                              marginLeft: '-2px',
                              color: '#333',
                              background: '#fff',
                              flexGrow: 1,
                              height: '100%',
                              width: '100%',
                              position: 'relative',
                            }}
                          />
                        )}

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='add file'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              className='vscode-icon'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M4 7H3V4H0V3h3V0h1v3h3v1H4v3zm6.5-5.9l3.4 3.5.1.4v8.5l-.5.5h-10l-.5-.5V8h1v5h9V6H9V2H5V1h5.2l.3.1zM10 2v3h2.9L10 2z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='add folder'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              className='vscode-icon'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M7 3H4V0H3v3H0v1h3v3h1V4h3V3zM5.5 7H5V6h.3l.8-.9.4-.1H14V4H8V3h6.5l.5.5v10l-.5.5h-13l-.5-.5V5h1v8h12V6H6.7l-.8.9-.4.1z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-10 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                      >
                        <svg
                          viewBox='-40 -40 586 586'
                          width='1em'
                          height='1em'
                          fill='#E79627'
                          style={{ marginTop: '3px', fontSize: '12px' }}
                        >
                          <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
                        </svg>

                        <span
                          className='ml-2 flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px' }}
                        >
                          App.js
                        </span>

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-10 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                      >
                        <svg
                          viewBox='-40 -40 586 586'
                          width='1em'
                          height='1em'
                          fill='#E79627'
                          style={{ marginTop: '3px', fontSize: '12px' }}
                        >
                          <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
                        </svg>

                        <span
                          className='ml-2 flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px' }}
                        >
                          EditModeWrapper.js
                        </span>

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-10 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                      >
                        <svg
                          viewBox='-40 -40 586 586'
                          width='1em'
                          height='1em'
                          fill='#E79627'
                          style={{ marginTop: '3px', fontSize: '12px' }}
                        >
                          <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
                        </svg>

                        <span
                          className='ml-2 flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px' }}
                        >
                          PostPageElement.js
                        </span>

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-10 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                      >
                        <svg
                          viewBox='-40 -40 586 586'
                          width='1em'
                          height='1em'
                          fill='#E79627'
                          style={{ marginTop: '3px', fontSize: '12px' }}
                        >
                          <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
                        </svg>

                        <span
                          className='ml-2 flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px' }}
                        >
                          PostElement.js
                        </span>

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                    <div className='react-contextmenu-wrapper'>
                      <div
                        className='group flex cursor-pointer pl-10 h-5 hover:bg-gray-300'
                        tabIndex='0'
                        data-cy='src/App.js'
                      >
                        <svg
                          viewBox='-40 -40 586 586'
                          width='1em'
                          height='1em'
                          fill='#E79627'
                          style={{ marginTop: '3px', fontSize: '12px' }}
                        >
                          <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
                        </svg>

                        <span
                          className='ml-2 flex flex-grow cursor-pointer'
                          style={{ fontSize: '12px' }}
                        >
                          GridElement.js
                        </span>

                        <span className='group-hover:opacity-100 mr-2 opacity-0'>
                          <button aria-label='rename'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                          <button aria-label='remove'>
                            <svg
                              width='12'
                              height='12'
                              viewBox='0 0 16 16'
                              fill='none'
                              style={{ margin: '0 3px' }}
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                                fill='#888'
                              ></path>
                            </svg>
                          </button>
                        </span>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>

              <div className='absolute box-border' style={{ inset: '0% 0% 0% 20%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </AppRoot>
  )
}

function options() {
  return (
    <>
      <div className='group flex w-80 bg-gray-100 cursor-pointer m-20 mb-0 pl-10'>
        <span className='mt-1 mr-2'>
          <svg
            width='16'
            height='16'
            viewBox='0 0 16 16'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M7.97602 10.0719L12.3333 5.7146L12.952 6.33332L8.28538 11L7.66666 11L3 6.33332L3.61872 5.7146L7.97602 10.0719Z'
              fill='#424242'
            ></path>
          </svg>
        </span>

        <span className='mt-1'>
          <svg
            width='14'
            height='14'
            viewBox='0 0 15 12'
            className='mx-1 mt-2'
            style={{ fontSize: '15px' }}
          >
            <path
              d='M12.333 10H1.667V3.333h10.666V10zm0-8H7L5.667.667h-4C.927.667.333 1.26.333 2v8c0 .736.597 1.333 1.334 1.333h10.666c.737 0 1.334-.597 1.334-1.333V3.333c0-.74-.6-1.333-1.334-1.333z'
              fill='#2196F3'
              fillRule='evenodd'
            ></path>
          </svg>
        </span>

        <label className='ml-2 flex flex-grow cursor-pointer'>src</label>

        <span className='group-hover:opacity-100 mr-2 opacity-0'>
          <button aria-label='add file'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M4 7H3V4H0V3h3V0h1v3h3v1H4v3zm6.5-5.9l3.4 3.5.1.4v8.5l-.5.5h-10l-.5-.5V8h1v5h9V6H9V2H5V1h5.2l.3.1zM10 2v3h2.9L10 2z'
                fill='#888'
              ></path>
            </svg>
          </button>
          <button aria-label='add folder'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M7 3H4V0H3v3H0v1h3v3h1V4h3V3zM5.5 7H5V6h.3l.8-.9.4-.1H14V4H8V3h6.5l.5.5v10l-.5.5h-13l-.5-.5V5h1v8h12V6H6.7l-.8.9-.4.1z'
                fill='#888'
              ></path>
            </svg>
          </button>
          <button aria-label='rename'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                fill='#888'
              ></path>
            </svg>
          </button>
          <button aria-label='remove'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                fill='#888'
              ></path>
            </svg>
          </button>
        </span>
      </div>

      <div className='group flex w-80 bg-gray-100 cursor-pointer ml-20 pl-20'>
        <span className='mt-1'>
          <svg
            viewBox='-40 -40 586 586'
            width='14'
            height='14'
            fill='#E79627'
            style={{ marginTop: '3px', fontSize: '10px' }}
          >
            <path d='M412.226 385.563c28.065 37.511-46.893 64.77-77.11 10.559l-41.05 23.822 2.516 4.167c15.464 26.04 39.62 41.294 72.27 45.673 71.481 8.55 118.148-37.034 92.817-101.767C443.667 331 396.5 324 369 305.75c-16.172-9.422-12.806-29.364.183-37.365 10.102-6.222 33.317-7.01 45.274 17.786l39.28-25.317C422.75 205 349.5 216.25 327.544 241.627 297.688 276.702 306.228 315.85 332.5 341c20.434 19.561 52.501 26.202 79.726 44.563zm-185.588 79.069c22.63-9.153 35.904-28.074 39.416-56.202.305-2.848.508-184.599.508-184.599h-49.788l-.36 179.779c-1.164 11.64-8.122 19.983-18.289 21.619-17.347 2.791-28.911-2.26-40.963-24.826l-40.535 24.508c17.373 40.839 69.745 55.838 110.011 39.72zM44.873 0h422.254C491.987 0 512 20.013 512 44.873v422.254c0 24.86-20.013 44.873-44.873 44.873H44.873C20.013 512 0 491.987 0 467.127V44.873C0 20.013 20.013 0 44.873 0z'></path>
          </svg>
        </span>

        <label className='ml-2 flex flex-grow cursor-pointer text-sm'>App.js</label>

        <span className='group-hover:opacity-100 mr-2 opacity-0'>
          <button aria-label='rename'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                d='M13.23 1h-1.46L3.52 9.25l-.16.22L1 13.59 2.41 15l4.12-2.36.22-.16L15 4.23V2.77L13.23 1zM2.41 13.59l1.51-3 1.45 1.45-2.96 1.55zm3.83-2.06L4.47 9.76l8-8 1.77 1.77-8 8z'
                fill='#888'
              ></path>
            </svg>
          </button>
          <button aria-label='remove'>
            <svg
              width='12'
              height='12'
              viewBox='0 0 16 16'
              fill='none'
              className='vscode-icon'
              style={{ margin: '0 3px' }}
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M10 3h3v1h-1v9l-1 1H4l-1-1V4H2V3h3V2a1 1 0 011-1h3a1 1 0 011 1v1zM9 2H6v1h3V2zM4 13h7V4H4v9zm2-8H5v7h1V5zm1 0h1v7H7V5zm2 0h1v7H9V5z'
                fill='#888'
              ></path>
            </svg>
          </button>
        </span>
      </div>
    </>
  )
}
