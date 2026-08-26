/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: setFaceGroupCover
// ====================================================

export interface setFaceGroupCover_setFaceGroupCover_coverFace {
  __typename: "ImageFace";
  id: string;
}

export interface setFaceGroupCover_setFaceGroupCover {
  __typename: "FaceGroup";
  id: string;
  /**
   * The cover face used as the icon/avatar for this person
   */
  coverFace: setFaceGroupCover_setFaceGroupCover_coverFace | null;
}

export interface setFaceGroupCover {
  /**
   * Set a specific ImageFace as the cover/icon for a face group
   */
  setFaceGroupCover: setFaceGroupCover_setFaceGroupCover;
}

export interface setFaceGroupCoverVariables {
  faceGroupID: string;
  imageFaceID: string;
}
