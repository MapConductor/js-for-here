// The framework-independent half of the HERE Maps API for JavaScript provider for
// MapConductor. A UI binding (`vue-for-here`, `react-for-here`) adds only its map
// view component on top. See VUE_PORT.md. Moved out of react-for-here without
// changes, except that the React view and `useHereViewState` (a React hook) stay
// with the React binding.
//
// Class and module names mirror the sibling Android SDK
// (`android-for-here/.../com/mapconductor/here/*`).

export { HereMapDesign } from './HereMapDesign';
export type { HereMapDesignType } from './HereMapDesign';

export { HereViewHolder } from './HereViewHolder';

export { HereViewState } from './HereViewState';
export type { HereViewStateInterface, HereViewStateParams } from './HereViewState';

export { HereProvider } from './HereProvider';
export type { HereConfig } from './HereProvider';

export { HereMapViewController, HereDesignId } from './HereMapViewController';
export type { HereMapDesignTypeChangeHandler } from './HereMapViewControllerInterface';
export type { HereMapViewControllerInterface } from './HereMapViewControllerInterface';

export { HereMapViewControllerStore, setHerePlatform, getHerePlatform } from './HereViewControllerStore';

export type {
  HereActualMarker,
  HereActualPolyline,
  HereActualPolygon,
  HereActualCircle,
  HereActualGroundImage,
} from './HereTypeAlias';

export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';
export {
  toHereDisplayCamera,
  toHereLookAtData,
  mapCameraPositionFrom,
  lookAtToMapCameraPosition,
} from './MapCameraPosition';
export { toGeoCoordinates, toGeoPoint, geoPointFromLatLng } from './GeoPoint';
export { toGeoRect, toGeoRectBounds } from './GeoRectBounds';
export { toMapImage, toAnchor2D } from './BitmapIcon';
export type { HereViewInitOptions } from './HereViewInitOptions';
