/** What the results map needs per home (kept small: it's sent to the browser). */
export interface MapHome {
  href: string;
  lat: number;
  lng: number;
  price: string;
  address: string;
  image: string;
  beds: number;
  baths: number;
}
