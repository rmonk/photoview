import { gql, useMutation } from '@apollo/client'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { isNil } from '../../../helpers/utils'
import Modal from '../../../primitives/Modal'
import { ProtectedImage } from '../../../components/photoGallery/ProtectedMedia'
import { TextField } from '../../../primitives/form/Input'
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from '../../../primitives/Table'
import { MY_FACES_QUERY } from '../PeoplePage'
import {
  myFaces_myFaceGroups,
  myFaces_myFaceGroups_imageFaces,
} from '../__generated__/myFaces'
import {
  singleFaceGroup_faceGroup,
  singleFaceGroup_faceGroup_imageFaces,
} from './__generated__/singleFaceGroup'
import {
  setFaceGroupCover,
  setFaceGroupCoverVariables,
} from './__generated__/setFaceGroupCover'
import {
  resetFaceGroupCover,
  resetFaceGroupCoverVariables,
} from './__generated__/resetFaceGroupCover'
import { SINGLE_FACE_GROUP } from './SingleFaceGroup'

export const SET_FACE_GROUP_COVER_MUTATION = gql`
  mutation setFaceGroupCover($faceGroupID: ID!, $imageFaceID: ID!) {
    setFaceGroupCover(faceGroupID: $faceGroupID, imageFaceID: $imageFaceID) {
      id
      coverFace {
        id
      }
    }
  }
`

export const RESET_FACE_GROUP_COVER_MUTATION = gql`
  mutation resetFaceGroupCover($faceGroupID: ID!) {
    resetFaceGroupCover(faceGroupID: $faceGroupID) {
      id
      coverFace {
        id
      }
    }
  }
`

const SelectImagePreview = styled(ProtectedImage)`
  max-width: 120px;
  max-height: 80px;
`

type SetFaceCoverModalProps = {
  open: boolean
  setOpen(open: boolean): void
  faceGroup: myFaces_myFaceGroups | singleFaceGroup_faceGroup
}

const SetFaceCoverModal = ({
  open,
  setOpen,
  faceGroup,
}: SetFaceCoverModalProps) => {
  const { t } = useTranslation()
  const [selectedFace, setSelectedFace] = useState<
    | myFaces_myFaceGroups_imageFaces
    | singleFaceGroup_faceGroup_imageFaces
    | null
  >(null)
  const [searchValue, setSearchValue] = useState('')

  const refetchQueries = [
    {
      query: MY_FACES_QUERY,
    },
    {
      query: SINGLE_FACE_GROUP,
      variables: {
        id: faceGroup?.id,
        limit: 200,
        offset: 0,
      },
    },
  ]

  const [setCoverMutation, { loading: setCoverLoading }] = useMutation<
    setFaceGroupCover,
    setFaceGroupCoverVariables
  >(SET_FACE_GROUP_COVER_MUTATION, {
    refetchQueries,
  })

  const [resetCoverMutation, { loading: resetCoverLoading }] = useMutation<
    resetFaceGroupCover,
    resetFaceGroupCoverVariables
  >(RESET_FACE_GROUP_COVER_MUTATION, {
    refetchQueries,
  })

  useEffect(() => {
    if (open) {
      const currentCover =
        faceGroup?.coverFace ??
        (faceGroup?.imageFaces && faceGroup.imageFaces.length > 0
          ? faceGroup.imageFaces[0]
          : null)
      setSelectedFace(currentCover)
      setSearchValue('')
    }
  }, [open, faceGroup])

  if (!open || isNil(faceGroup)) return null

  const handleSave = () => {
    if (!selectedFace) return
    setCoverMutation({
      variables: {
        faceGroupID: faceGroup.id,
        imageFaceID: selectedFace.id,
      },
    }).then(() => {
      setOpen(false)
    })
  }

  const handleReset = () => {
    resetCoverMutation({
      variables: {
        faceGroupID: faceGroup.id,
      },
    }).then(() => {
      setOpen(false)
    })
  }

  const imageFaces = faceGroup.imageFaces ?? []
  const filteredFaces = imageFaces.filter(
    face =>
      searchValue === '' ||
      face.media.title.toLowerCase().includes(searchValue.toLowerCase())
  )

  return (
    <Modal
      title={t('people_page.modal.set_cover.title', 'Change Cover Photo')}
      description={t(
        'people_page.modal.set_cover.description',
        'Choose a photo to use as the profile icon for this person'
      )}
      actions={[
        {
          key: 'cancel',
          label: t('general.action.cancel', 'Cancel'),
          onClick: () => setOpen(false),
        },
        {
          key: 'reset',
          label: t(
            'people_page.modal.set_cover.action.reset',
            'Reset to default'
          ),
          variant: 'danger',
          disabled: resetCoverLoading || setCoverLoading,
          onClick: handleReset,
        },
        {
          key: 'save',
          label: t('general.action.save', 'Save'),
          variant: 'positive',
          disabled: !selectedFace || setCoverLoading || resetCoverLoading,
          onClick: handleSave,
        },
      ]}
      onClose={() => setOpen(false)}
      open={open}
    >
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHeaderCell colSpan={2}>
              <TextField
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                placeholder={t(
                  'people_page.tableselect_image_faces.search_images_placeholder',
                  'Search images...'
                )}
                fullWidth
              />
            </TableHeaderCell>
          </TableRow>
        </TableHeader>
      </Table>
      <div className="overflow-auto max-h-[500px] mt-2">
        <Table>
          <TableBody>
            {filteredFaces.map(face => {
              const isSelected = selectedFace?.id === face.id
              const isCover = faceGroup.coverFace?.id === face.id
              return (
                <TableRow
                  key={face.id}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-30'
                      : ''
                  }`}
                  onClick={() => setSelectedFace(face)}
                >
                  <TableCell className="w-32">
                    <SelectImagePreview
                      src={face.media.thumbnail?.url}
                      className={
                        isSelected ? 'ring-2 ring-blue-500 rounded' : 'rounded'
                      }
                    />
                  </TableCell>
                  <TableCell className="w-full">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {face.media.title}
                      </span>
                      {isCover && (
                        <span className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-full font-semibold ml-2">
                          {t(
                            'people_page.face_group.current_cover',
                            'Current Cover'
                          )}
                        </span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </Modal>
  )
}

export default SetFaceCoverModal
