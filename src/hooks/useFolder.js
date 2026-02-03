import { useReducer, useEffect } from 'react'
import { api } from '../services/api'

const ACTIONS = {
    SELECT_FOLDER: 'select-folder',
    UPDATE_FOLDER: 'update-folder',
    SET_CHILD_FOLDERS: 'set-child-folders',
    SET_CHILD_FILES: 'set-child-files',
}

const ROOT_FOLDER = { name: 'My Cloud', id: null, path: [] }

function reducer(state, { type, payload }) {
    switch (type) {
        case ACTIONS.SELECT_FOLDER:
            return {
                folderId: payload.folderId,
                folder: payload.folder,
                childFiles: [],
                childFolders: [],
                path: [], // <--- THIS LINE WAS MISSING
                loading: true
            }
        case ACTIONS.UPDATE_FOLDER:
            return {
                ...state,
                folder: payload.folder,
                path: payload.path,
                loading: false
            }
        case ACTIONS.SET_CHILD_FOLDERS:
            return {
                ...state,
                childFolders: payload.childFolders,
            }
        case ACTIONS.SET_CHILD_FILES:
            return {
                ...state,
                childFiles: payload.childFiles,
            }
        default:
            return state
    }
}

export function useFolder(folderId = null, folder = null) {
    // Determine the initial state. 
    // If we have a folderId, we are loading. If not, we are at root.
    const [state, dispatch] = useReducer(reducer, {
        folderId,
        folder,
        childFolders: [],
        childFiles: [],
        path: [], // Initial path is empty
        loading: true
    })

    // Reset state when folderId changes
    useEffect(() => {
        dispatch({ type: ACTIONS.SELECT_FOLDER, payload: { folderId, folder } })
    }, [folderId, folder])

    // Fetch data from API
    useEffect(() => {
        const folderIdStr = folderId === 'null' ? null : folderId; // specific check if URL param is string "null"

        api.getFolder(folderIdStr).then(data => {
            dispatch({
                type: ACTIONS.UPDATE_FOLDER,
                payload: { folder: data.folder, path: data.path }
            })
            dispatch({
                type: ACTIONS.SET_CHILD_FOLDERS,
                payload: { childFolders: data.childFolders }
            })
            dispatch({
                type: ACTIONS.SET_CHILD_FILES,
                payload: { childFiles: data.childFiles }
            })
        }).catch(e => {
            console.error(e)
            // Optional: Handle error state here
        })
    }, [folderId])

    return { ...state, dispatch, ACTIONS }
}