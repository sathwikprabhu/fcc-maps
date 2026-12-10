export interface Marker {
  id: number;
  title: string;
  latitude: number | null;
  longitude: number | null;
  hasCoordinates?: boolean;
  url: string;
  postUrl?: string;
  category?: string;
  country?: string;
  location?: string;
  greyBookUrl?: string;
  tags?: string[];
  imageUrl?: string;
}

export interface Settings {
  wpApiUrl: string;
  authEnabled: boolean;
  username?: string;
  password?: string;
  syncIntervalMinutes: number;
  defaultLat: number;
  defaultLng: number;
  defaultZoom: number;
  enableClustering: boolean;
  logoUrl?: string;
  appTitle?: string;
  description?: string;
  faviconUrl?: string;
  baseMapUrl?: string;
  baseMapStyle?: string;
  enableBorders?: boolean;
  filterTags?: string[];
  filterCategories?: string[];
  hasCredentials?: boolean;
  mapTilerApiKey?: string;
  logoCollapsedUrl?: string;
}

export interface SyncStats {
  markerCount: number;
  allPostsCount: number;
  invalidPostsCount: number;
  duplicateCoordinatesCount: number;
  jsonFileSize: number;
}

export interface SyncStatus {
  lastSyncTime: string | null;
  lastUpdatedTime?: string | null;
  nextSyncTime: string | null;
  status: 'idle' | 'syncing' | 'failed';
  lastError: string | null;
  stats: SyncStats;
}

export interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  details?: string;
}
