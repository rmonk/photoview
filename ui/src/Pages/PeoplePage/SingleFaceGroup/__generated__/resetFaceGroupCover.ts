/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: resetFaceGroupCover
// ====================================================

export interface resetFaceGroupCover_resetFaceGroupCover_coverFace {
  __typename: "ImageFace";
  id: string;
}

export interface resetFaceGroupCover_resetFaceGroupCover {
  __typename: "FaceGroup";
  id: string;
  /**
   * The cover face used as the icon/avatar for this person
   */
  coverFace: resetFaceGroupCover_resetFaceGroupCover_coverFace | null;
}

export interface resetFaceGroupCover {
  /**
   * Reset the cover for a face group back to the default first image
   */
  resetFaceGroupCover: resetFaceGroupCover_resetFaceGroupCover;
}

export interface resetFaceGroupCoverVariables {
  faceGroupID: string;
}
