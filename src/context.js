import { createContext, useContext, useState } from 'react'

const firebase = window['firebase']
const AppContext = createContext(null)

export function AppProvider(props) {
  const state = {
    user: localStorage.getItem('auth') ? JSON.parse(localStorage.getItem('auth')) : null,
  }
  const [editMode, setEditMode] = useState(false)
  const [reload, setReload] = useState(false)

  if (firebase && firebase.apps.length === 0) {
    // Initialize Firebase
    firebase.initializeApp({
      apiKey: 'AIzaSyBIhN5343bYZMfh5opFOjD3mjDNthDgiwY',
      authDomain: 'zuperkulblog-10ae9.firebaseapp.com',
      projectId: 'zuperkulblog-10ae9',
      storageBucket: 'zuperkulblog-10ae9.appspot.com',
      messagingSenderId: '278599995083',
      appId: '1:278599995083:web:0d82deff8c0552ec4ad54e',
      measurementId: 'G-PSNBYEMSFM',
    })
  }

  const db = firebase.firestore()
  const collection = db.collection('matter')

  const id = _ =>
    'xxyxxxxyxxyxxxxy4xxxyxxxyxxxxyxxyxxxyxxx'
      .replace(/[xy]/g, c => {
        var r = (Math.random() * 1000) | 0,
          v = c === 'x' ? r : (r & 0x3) | 0x8
        return v.toString(16)
      })
      .substr(0, 67)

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

    let contents = await collection
      .where('parent_id', '==', id) /*.orderBy('created_at', 'desc')*/
      .get()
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
        db: firebase.firestore(),
        firebase,
      }}
    />
  )
}

export function useApp() {
  return useContext(AppContext)
}
