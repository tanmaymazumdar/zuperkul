import { createContext, useContext, useState } from 'react'

const firebase = window['firebase']
const AppContext = createContext(null)
const EditorContext = createContext(null)

const id = _ =>
  'xxyxxxxyxxyxxxxy4xxxyxxxyxxxxyxxyxxxyxxx'
    .replace(/[xy]/g, c => {
      var r = (Math.random() * 1000) | 0,
        v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
    .substr(0, 67)

export function EditorProvider(props) {
  const [item, setItem] = useState('files')

  if (firebase && firebase.apps.length === 0) {
    // Initialize Firebase
    firebase.initializeApp({
      apiKey: process.env.REACT_APP_KEY,
      authDomain: process.env.REACT_APP_AUTH_DOMAIN,
      projectId: process.env.REACT_APP_PROJECT_ID,
      storageBucket: process.env.REACT_APP_STORAGE_BUCKET,
      messagingSenderId: process.env.REACT_APP_MESSAGING_SENDER_ID,
      appId: process.env.REACT_APP_APP_ID,
      measurementId: process.env.REACT_APP_MEASUREMENT_ID,
    })
  }

  const db = firebase.firestore()
  const collection = db.collection('iofiles')

  async function getIOFiles() {
    const contents = await collection.get()

    return contents.docs.map(d => d.data())
  }

  async function addIOFiles(body) {
    const _id = id().substring(0, 20)
    collection
      .doc(_id)
      .set({ ...body, id: _id })
      .then(_ => {
        console.log('Document successfully written!')
      })
      .catch(error => {
        console.error('Error writing document: ', error)
      })
  }

  async function deleteIOFiles(id, cb) {
    collection
      .doc(id)
      .delete()
      .then(_ => {
        console.log('Document successfully deleted!')
        cb && cb()
      })
      .catch(error => {
        console.error('Error removing document: ', error)
      })
  }

  async function updateIOFiles(id, body) {
    collection
      .doc(id)
      .update({ ...body })
      .then(_ => {
        console.log('Document successfully updated!')
      })
      .catch(error => {
        // The document probably doesn't exist.
        console.error('Error updating document: ', error)
      })
  }

  function debounce(func, delay) {
    let debounceTimer
    return function () {
      const context = this
      const args = arguments
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => func.apply(context, args), delay)
    }
  }

  return (
    <EditorContext.Provider
      {...props}
      value={{
        getIOFiles,
        addIOFiles,
        deleteIOFiles,
        updateIOFiles,
        debounce,
        navigation: { item, setItem },
      }}
    />
  )
}

export function useEditor() {
  return useContext(EditorContext)
}

export function AppProvider(props) {
  const state = {
    user: localStorage.getItem('YXV0aA==') ? JSON.parse(localStorage.getItem('YXV0aA==')) : null,
  }
  const [editMode, setEditMode] = useState(false)
  const [reload, setReload] = useState(false)

  if (firebase && firebase.apps.length === 0) {
    // Initialize Firebase
    firebase.initializeApp({
      apiKey: process.env.REACT_APP_KEY,
      authDomain: process.env.REACT_APP_AUTH_DOMAIN,
      projectId: process.env.REACT_APP_PROJECT_ID,
      storageBucket: process.env.REACT_APP_STORAGE_BUCKET,
      messagingSenderId: process.env.REACT_APP_MESSAGING_SENDER_ID,
      appId: process.env.REACT_APP_APP_ID,
      measurementId: process.env.REACT_APP_MEASUREMENT_ID,
    })
  }

  const db = firebase.firestore()
  const collection = db.collection('matter')

  async function addItem(body) {
    const _id = id().substring(0, 20)
    collection
      .doc(_id)
      .set({ ...body, id: _id })
      .then(_ => {
        console.log('Document successfully written!')
      })
      .catch(error => {
        console.error('Error writing document: ', error)
      })
  }

  async function getItem(id) {
    let res = {}
    let doc = await collection.doc(id).get()
    if (doc.exists) {
      res = doc.data()
    }

    let contents = await collection.where('parent_id', '==', id).orderBy('created_at', 'desc').get()
    return {
      ...res,
      contents: contents.docs.map(d => d.data()),
    }
  }

  async function updateItem(id, body) {
    collection
      .doc(id)
      .update({ ...body })
      .then(_ => {
        console.log('Document successfully updated!')
      })
      .catch(error => {
        // The document probably doesn't exist.
        console.error('Error updating document: ', error)
      })
  }

  async function deleteItem(id, cb) {
    collection
      .doc(id)
      .delete()
      .then(_ => {
        console.log('Document successfully deleted!')
        cb()
      })
      .catch(error => {
        console.error('Error removing document: ', error)
      })
  }

  async function getHeaderConfig() {
    let res = {}
    let doc = await collection.doc('header').get()
    if (doc.exists) {
      res = doc.data()
    }

    return res
  }

  return (
    <AppContext.Provider
      {...props}
      value={{
        state,
        edit: { editMode, setEditMode },
        reloadParent: { reload, setReload },
        addItem,
        getItem,
        updateItem,
        deleteItem,
        getHeaderConfig,
        months: [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December',
        ],
      }}
    />
  )
}

export function useApp() {
  return useContext(AppContext)
}
