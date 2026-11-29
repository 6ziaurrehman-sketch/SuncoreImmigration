export interface CountryOption {
  name: string;
  code: string;
  displayName: string;
  rotatorName?: string;
}

export const COUNTRIES: CountryOption[] = [
  { name: "Asia", code: "ASIA", displayName: "Asia", rotatorName: "Asia" },
  { name: "Philippines", code: "PH", displayName: "Philippines", rotatorName: "the Philippines" },
  { name: "Bangladesh", code: "BD", displayName: "Bangladesh", rotatorName: "Bangladesh" },
  { name: "Gulf", code: "GULF", displayName: "Gulf", rotatorName: "the Gulf" },
  { name: "Pakistan", code: "PK", displayName: "Pakistan", rotatorName: "Pakistan" },
  { name: "World", code: "WORLD", displayName: "World", rotatorName: "the World" },
];
