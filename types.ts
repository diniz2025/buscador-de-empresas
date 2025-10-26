export interface GeolocationPosition {
  latitude: number;
  longitude: number;
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        uri: string;
        title: string;
      }[];
    }[];
  };
  web?: {
    uri: string;
    title: string;
  };
}

export interface CompanyData {
  textContent: string;
  sources: GroundingChunk[];
}

export interface MonitoredCompany {
  name: string;
}

export interface SearchFilters {
  cnae: string;
  activity: string;
}
