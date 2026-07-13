export type CountryCode = {
  iso: string;
  name: string;
  dial: string;
  flag: string;
  minDigits: number;
  maxDigits: number;
};

export const COUNTRY_CODES: CountryCode[] = [
  { iso: "US", name: "United States", dial: "+1", flag: "🇺🇸", minDigits: 10, maxDigits: 10 },
  { iso: "CA", name: "Canada", dial: "+1", flag: "🇨🇦", minDigits: 10, maxDigits: 10 },
  { iso: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧", minDigits: 10, maxDigits: 10 },
  { iso: "IN", name: "India", dial: "+91", flag: "🇮🇳", minDigits: 10, maxDigits: 10 },
  { iso: "AU", name: "Australia", dial: "+61", flag: "🇦🇺", minDigits: 9, maxDigits: 9 },
  { iso: "DE", name: "Germany", dial: "+49", flag: "🇩🇪", minDigits: 10, maxDigits: 11 },
  { iso: "FR", name: "France", dial: "+33", flag: "🇫🇷", minDigits: 9, maxDigits: 9 },
  { iso: "AE", name: "United Arab Emirates", dial: "+971", flag: "🇦🇪", minDigits: 9, maxDigits: 9 },
  { iso: "SG", name: "Singapore", dial: "+65", flag: "🇸🇬", minDigits: 8, maxDigits: 8 },
  { iso: "PH", name: "Philippines", dial: "+63", flag: "🇵🇭", minDigits: 10, maxDigits: 10 },
  { iso: "MX", name: "Mexico", dial: "+52", flag: "🇲🇽", minDigits: 10, maxDigits: 10 },
];
