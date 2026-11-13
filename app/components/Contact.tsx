'use client';

import { useState, useEffect, useRef } from 'react';
import ReactCountryFlag from 'react-country-flag';
import 'quill/dist/quill.snow.css';
import PageHero from './PageHero';

interface Country {
  name: string;
  dialCode: string;
  code: string;
}

const countries: Country[] = [
  { name: "Kenya", dialCode: "254", code: "KE" },
  { name: "Afghanistan", dialCode: "93", code: "AF" },
  { name: "Albania", dialCode: "355", code: "AL" },
  { name: "Algeria", dialCode: "213", code: "DZ" },
  { name: "Andorra", dialCode: "376", code: "AD" },
  { name: "Angola", dialCode: "244", code: "AO" },
  { name: "Argentina", dialCode: "54", code: "AR" },
  { name: "Armenia", dialCode: "374", code: "AM" },
  { name: "Australia", dialCode: "61", code: "AU" },
  { name: "Austria", dialCode: "43", code: "AT" },
  { name: "Azerbaijan", dialCode: "994", code: "AZ" },
  { name: "Bahamas", dialCode: "1-242", code: "BS" },
  { name: "Bahrain", dialCode: "973", code: "BH" },
  { name: "Bangladesh", dialCode: "880", code: "BD" },
  { name: "Barbados", dialCode: "1-246", code: "BB" },
  { name: "Belarus", dialCode: "375", code: "BY" },
  { name: "Belgium", dialCode: "32", code: "BE" },
  { name: "Belize", dialCode: "501", code: "BZ" },
  { name: "Benin", dialCode: "229", code: "BJ" },
  { name: "Bhutan", dialCode: "975", code: "BT" },
  { name: "Bolivia", dialCode: "591", code: "BO" },
  { name: "Bosnia and Herzegovina", dialCode: "387", code: "BA" },
  { name: "Botswana", dialCode: "267", code: "BW" },
  { name: "Brazil", dialCode: "55", code: "BR" },
  { name: "Brunei", dialCode: "673", code: "BN" },
  { name: "Bulgaria", dialCode: "359", code: "BG" },
  { name: "Burkina Faso", dialCode: "226", code: "BF" },
  { name: "Burundi", dialCode: "257", code: "BI" },
  { name: "Cambodia", dialCode: "855", code: "KH" },
  { name: "Cameroon", dialCode: "237", code: "CM" },
  { name: "Canada", dialCode: "1", code: "CA" },
  { name: "Cape Verde", dialCode: "238", code: "CV" },
  { name: "Central African Republic", dialCode: "236", code: "CF" },
  { name: "Chad", dialCode: "235", code: "TD" },
  { name: "Chile", dialCode: "56", code: "CL" },
  { name: "China", dialCode: "86", code: "CN" },
  { name: "Colombia", dialCode: "57", code: "CO" },
  { name: "Comoros", dialCode: "269", code: "KM" },
  { name: "Costa Rica", dialCode: "506", code: "CR" },
  { name: "Croatia", dialCode: "385", code: "HR" },
  { name: "Cuba", dialCode: "53", code: "CU" },
  { name: "Cyprus", dialCode: "357", code: "CY" },
  { name: "Czech Republic", dialCode: "420", code: "CZ" },
  { name: "Denmark", dialCode: "45", code: "DK" },
  { name: "Djibouti", dialCode: "253", code: "DJ" },
  { name: "Dominican Republic", dialCode: "1-809", code: "DO" },
  { name: "Ecuador", dialCode: "593", code: "EC" },
  { name: "Egypt", dialCode: "20", code: "EG" },
  { name: "El Salvador", dialCode: "503", code: "SV" },
  { name: "Estonia", dialCode: "372", code: "EE" },
  { name: "Ethiopia", dialCode: "251", code: "ET" },
  { name: "Fiji", dialCode: "679", code: "FJ" },
  { name: "Finland", dialCode: "358", code: "FI" },
  { name: "France", dialCode: "33", code: "FR" },
  { name: "Gabon", dialCode: "241", code: "GA" },
  { name: "Gambia", dialCode: "220", code: "GM" },
  { name: "Georgia", dialCode: "995", code: "GE" },
  { name: "Germany", dialCode: "49", code: "DE" },
  { name: "Ghana", dialCode: "233", code: "GH" },
  { name: "Greece", dialCode: "30", code: "GR" },
  { name: "Guatemala", dialCode: "502", code: "GT" },
  { name: "Guinea", dialCode: "224", code: "GN" },
  { name: "Guyana", dialCode: "592", code: "GY" },
  { name: "Haiti", dialCode: "509", code: "HT" },
  { name: "Honduras", dialCode: "504", code: "HN" },
  { name: "Hong Kong", dialCode: "852", code: "HK" },
  { name: "Hungary", dialCode: "36", code: "HU" },
  { name: "Iceland", dialCode: "354", code: "IS" },
  { name: "India", dialCode: "91", code: "IN" },
  { name: "Indonesia", dialCode: "62", code: "ID" },
  { name: "Iran", dialCode: "98", code: "IR" },
  { name: "Iraq", dialCode: "964", code: "IQ" },
  { name: "Ireland", dialCode: "353", code: "IE" },
  { name: "Israel", dialCode: "972", code: "IL" },
  { name: "Italy", dialCode: "39", code: "IT" },
  { name: "Jamaica", dialCode: "1-876", code: "JM" },
  { name: "Japan", dialCode: "81", code: "JP" },
  { name: "Jordan", dialCode: "962", code: "JO" },
  { name: "Kazakhstan", dialCode: "7", code: "KZ" },
  { name: "Kuwait", dialCode: "965", code: "KW" },
  { name: "Kyrgyzstan", dialCode: "996", code: "KG" },
  { name: "Laos", dialCode: "856", code: "LA" },
  { name: "Latvia", dialCode: "371", code: "LV" },
  { name: "Lebanon", dialCode: "961", code: "LB" },
  { name: "Lesotho", dialCode: "266", code: "LS" },
  { name: "Liberia", dialCode: "231", code: "LR" },
  { name: "Libya", dialCode: "218", code: "LY" },
  { name: "Lithuania", dialCode: "370", code: "LT" },
  { name: "Luxembourg", dialCode: "352", code: "LU" },
  { name: "Madagascar", dialCode: "261", code: "MG" },
  { name: "Malawi", dialCode: "265", code: "MW" },
  { name: "Malaysia", dialCode: "60", code: "MY" },
  { name: "Maldives", dialCode: "960", code: "MV" },
  { name: "Mali", dialCode: "223", code: "ML" },
  { name: "Malta", dialCode: "356", code: "MT" },
  { name: "Mauritania", dialCode: "222", code: "MR" },
  { name: "Mauritius", dialCode: "230", code: "MU" },
  { name: "Mexico", dialCode: "52", code: "MX" },
  { name: "Moldova", dialCode: "373", code: "MD" },
  { name: "Monaco", dialCode: "377", code: "MC" },
  { name: "Mongolia", dialCode: "976", code: "MN" },
  { name: "Montenegro", dialCode: "382", code: "ME" },
  { name: "Morocco", dialCode: "212", code: "MA" },
  { name: "Mozambique", dialCode: "258", code: "MZ" },
  { name: "Myanmar", dialCode: "95", code: "MM" },
  { name: "Namibia", dialCode: "264", code: "NA" },
  { name: "Nepal", dialCode: "977", code: "NP" },
  { name: "Netherlands", dialCode: "31", code: "NL" },
  { name: "New Zealand", dialCode: "64", code: "NZ" },
  { name: "Nicaragua", dialCode: "505", code: "NI" },
  { name: "Niger", dialCode: "227", code: "NE" },
  { name: "Nigeria", dialCode: "234", code: "NG" },
  { name: "North Korea", dialCode: "850", code: "KP" },
  { name: "North Macedonia", dialCode: "389", code: "MK" },
  { name: "Norway", dialCode: "47", code: "NO" },
  { name: "Oman", dialCode: "968", code: "OM" },
  { name: "Pakistan", dialCode: "92", code: "PK" },
  { name: "Panama", dialCode: "507", code: "PA" },
  { name: "Paraguay", dialCode: "595", code: "PY" },
  { name: "Peru", dialCode: "51", code: "PE" },
  { name: "Philippines", dialCode: "63", code: "PH" },
  { name: "Poland", dialCode: "48", code: "PL" },
  { name: "Portugal", dialCode: "351", code: "PT" },
  { name: "Qatar", dialCode: "974", code: "QA" },
  { name: "Romania", dialCode: "40", code: "RO" },
  { name: "Russia", dialCode: "7", code: "RU" },
  { name: "Rwanda", dialCode: "250", code: "RW" },
  { name: "Saudi Arabia", dialCode: "966", code: "SA" },
  { name: "Senegal", dialCode: "221", code: "SN" },
  { name: "Serbia", dialCode: "381", code: "RS" },
  { name: "Sierra Leone", dialCode: "232", code: "SL" },
  { name: "Singapore", dialCode: "65", code: "SG" },
  { name: "Slovakia", dialCode: "421", code: "SK" },
  { name: "Slovenia", dialCode: "386", code: "SI" },
  { name: "South Africa", dialCode: "27", code: "ZA" },
  { name: "South Korea", dialCode: "82", code: "KR" },
  { name: "South Sudan", dialCode: "211", code: "SS" },
  { name: "Spain", dialCode: "34", code: "ES" },
  { name: "Sri Lanka", dialCode: "94", code: "LK" },
  { name: "Sudan", dialCode: "249", code: "SD" },
  { name: "Suriname", dialCode: "597", code: "SR" },
  { name: "Sweden", dialCode: "46", code: "SE" },
  { name: "Switzerland", dialCode: "41", code: "CH" },
  { name: "Syria", dialCode: "963", code: "SY" },
  { name: "Taiwan", dialCode: "886", code: "TW" },
  { name: "Tajikistan", dialCode: "992", code: "TJ" },
  { name: "Tanzania", dialCode: "255", code: "TZ" },
  { name: "Thailand", dialCode: "66", code: "TH" },
  { name: "Togo", dialCode: "228", code: "TG" },
  { name: "Trinidad and Tobago", dialCode: "1-868", code: "TT" },
  { name: "Tunisia", dialCode: "216", code: "TN" },
  { name: "Turkey", dialCode: "90", code: "TR" },
  { name: "Uganda", dialCode: "256", code: "UG" },
  { name: "Ukraine", dialCode: "380", code: "UA" },
  { name: "United Arab Emirates", dialCode: "971", code: "AE" },
  { name: "United Kingdom", dialCode: "44", code: "GB" },
  { name: "United States", dialCode: "1", code: "US" },
  { name: "Uruguay", dialCode: "598", code: "UY" },
  { name: "Uzbekistan", dialCode: "998", code: "UZ" },
  { name: "Venezuela", dialCode: "58", code: "VE" },
  { name: "Vietnam", dialCode: "84", code: "VN" },
  { name: "Yemen", dialCode: "967", code: "YE" },
  { name: "Zambia", dialCode: "260", code: "ZM" },
  { name: "Zimbabwe", dialCode: "263", code: "ZW" }
];

// Phone number format patterns by country dial code
const phoneFormats: { [key: string]: string } = {
  "254": "7XX XXX XXX", // Kenya
  "93": "XXX XXX XXXX", // Afghanistan
  "355": "XXX XXX XXXX", // Albania
  "213": "XXX XXX XXXX", // Algeria
  "376": "XXX XXX", // Andorra
  "244": "XXX XXX XXX", // Angola
  "54": "XXX XXX XXXX", // Argentina
  "374": "XXX XXX XXX", // Armenia
  "61": "XXX XXX XXXX", // Australia
  "43": "XXX XXX XXXX", // Austria
  "994": "XXX XXX XXXX", // Azerbaijan
  "1-242": "XXX XXXX", // Bahamas
  "973": "XXX XXXXX", // Bahrain
  "880": "XXX XXX XXXX", // Bangladesh
  "1-246": "XXX XXXX", // Barbados
  "375": "XX XXX XXXX", // Belarus
  "32": "XXX XX XX XX", // Belgium
  "501": "XXX XXXX", // Belize
  "229": "XX XX XX XX", // Benin
  "975": "XX XX XX XX", // Bhutan
  "591": "X XXX XXXX", // Bolivia
  "387": "XX XXX XXX", // Bosnia and Herzegovina
  "267": "XXX XXX XXX", // Botswana
  "55": "XX XXXXX XXXX", // Brazil
  "673": "XXX XXXX", // Brunei
  "359": "XXX XXX XXX", // Bulgaria
  "226": "XX XX XX XX", // Burkina Faso
  "257": "XX XX XX XX", // Burundi
  "855": "XX XXX XXXX", // Cambodia
  "237": "XX XX XX XX", // Cameroon
  "1": "XXX XXX XXXX", // Canada/US
  "238": "XXX XXXX", // Cape Verde
  "236": "XX XX XX XX", // Central African Republic
  "235": "XX XX XX XX", // Chad
  "56": "X XXX XXXX", // Chile
  "86": "XXX XXXX XXXX", // China
  "57": "XXX XXX XXXX", // Colombia
  "269": "XXX XXXX", // Comoros
  "506": "XXXX XXXX", // Costa Rica
  "385": "XX XXX XXXX", // Croatia
  "53": "X XXX XXXX", // Cuba
  "357": "XX XXXXXX", // Cyprus
  "420": "XXX XXX XXX", // Czech Republic
  "45": "XX XX XX XX", // Denmark
  "253": "XX XX XX XX", // Djibouti
  "1-809": "XXX XXXX", // Dominican Republic
  "593": "XX XXX XXXX", // Ecuador
  "20": "XX XXXX XXXX", // Egypt
  "503": "XX XX XX XX", // El Salvador
  "372": "XXX XXXX", // Estonia
  "251": "XX XXX XXXX", // Ethiopia
  "679": "XXX XXXX", // Fiji
  "358": "XX XXX XXXX", // Finland
  "33": "X XX XX XX XX", // France
  "241": "XX XX XX XX", // Gabon
  "220": "XXX XXXX", // Gambia
  "995": "XXX XXX XXX", // Georgia
  "49": "XXX XXX XXXX", // Germany
  "233": "XX XXX XXXX", // Ghana
  "30": "XXX XXX XXXX", // Greece
  "502": "X XXX XXXX", // Guatemala
  "224": "XX XX XX XX", // Guinea
  "592": "XXX XXXX", // Guyana
  "509": "XX XX XX XX", // Haiti
  "504": "XXXX XXXX", // Honduras
  "852": "XXXX XXXX", // Hong Kong
  "36": "XX XXX XXX", // Hungary
  "354": "XXX XXXX", // Iceland
  "91": "XXXXX XXXXX", // India
  "62": "XXX XXXX XXXX", // Indonesia
  "98": "XXX XXX XXXX", // Iran
  "964": "XXX XXX XXXX", // Iraq
  "353": "XX XXX XXXX", // Ireland
  "972": "XX XXX XXXX", // Israel
  "39": "XXX XXX XXXX", // Italy
  "1-876": "XXX XXXX", // Jamaica
  "81": "XX XXXX XXXX", // Japan
  "962": "X XXX XXXX", // Jordan
  "7": "XXX XXX XXXX", // Kazakhstan/Russia
  "965": "XXXX XXXX", // Kuwait
  "996": "XXX XXX XXX", // Kyrgyzstan
  "856": "XX XXX XXXX", // Laos
  "371": "XX XXX XXXX", // Latvia
  "961": "XX XXX XXXX", // Lebanon
  "266": "XX XXX XXX", // Lesotho
  "231": "XX XXX XXXX", // Liberia
  "218": "XX XXX XXXX", // Libya
  "370": "XXX XXXXX", // Lithuania
  "352": "XX XX XX", // Luxembourg
  "261": "XX XX XX XX", // Madagascar
  "265": "XX XXX XXXX", // Malawi
  "60": "XX XXX XXXX", // Malaysia
  "960": "XXX XXXX", // Maldives
  "223": "XX XX XX XX", // Mali
  "356": "XXXX XXXX", // Malta
  "222": "XX XX XX XX", // Mauritania
  "230": "XXX XXXX", // Mauritius
  "52": "XX XXXX XXXX", // Mexico
  "373": "XX XXX XXXX", // Moldova
  "377": "XX XX XX XX", // Monaco
  "976": "XX XXX XXXX", // Mongolia
  "382": "XX XXX XXX", // Montenegro
  "212": "XX XXX XXXX", // Morocco
  "258": "XX XXX XXXX", // Mozambique
  "95": "XX XXX XXXX", // Myanmar
  "264": "XX XXX XXXX", // Namibia
  "977": "XX XXX XXXX", // Nepal
  "31": "XX XXX XXXX", // Netherlands
  "64": "XX XXX XXXX", // New Zealand
  "505": "XXXX XXXX", // Nicaragua
  "227": "XX XX XX XX", // Niger
  "234": "XXX XXX XXXX", // Nigeria
  "850": "XXX XXX XXXX", // North Korea
  "389": "XX XXX XXXX", // North Macedonia
  "47": "XXX XX XXX", // Norway
  "968": "XXXX XXXX", // Oman
  "92": "XXX XXX XXXX", // Pakistan
  "507": "XXX XXXX", // Panama
  "595": "XXX XXX XXX", // Paraguay
  "51": "XXX XXX XXX", // Peru
  "63": "XXX XXX XXXX", // Philippines
  "48": "XX XXX XXXX", // Poland
  "351": "XXX XXX XXXX", // Portugal
  "974": "XXXX XXXX", // Qatar
  "40": "XX XXX XXXX", // Romania
  "250": "XXX XXX XXXX", // Rwanda
  "966": "XX XXX XXXX", // Saudi Arabia
  "221": "XX XX XX XX", // Senegal
  "381": "XX XXX XXXX", // Serbia
  "232": "XX XXX XXXX", // Sierra Leone
  "65": "XXXX XXXX", // Singapore
  "421": "XX XXX XXXX", // Slovakia
  "386": "XX XXX XXXX", // Slovenia
  "27": "XX XXX XXXX", // South Africa
  "82": "XX XXXX XXXX", // South Korea
  "211": "XX XXX XXXX", // South Sudan
  "34": "XXX XXX XXXX", // Spain
  "94": "XX XXX XXXX", // Sri Lanka
  "249": "XX XXX XXXX", // Sudan
  "597": "XXX XXXX", // Suriname
  "46": "XX XXX XXXX", // Sweden
  "41": "XX XXX XXXX", // Switzerland
  "963": "XX XXX XXXX", // Syria
  "886": "XX XXXX XXXX", // Taiwan
  "992": "XX XXX XXXX", // Tajikistan
  "255": "XX XXX XXXX", // Tanzania
  "66": "XX XXX XXXX", // Thailand
  "228": "XX XX XX XX", // Togo
  "1-868": "XXX XXXX", // Trinidad and Tobago
  "216": "XX XXX XXXX", // Tunisia
  "90": "XXX XXX XXXX", // Turkey
  "256": "XXX XXX XXXX", // Uganda
  "380": "XX XXX XXXX", // Ukraine
  "971": "XX XXX XXXX", // United Arab Emirates
  "44": "XXX XXXX XXXX", // United Kingdom
  "598": "XXX XXX XXX", // Uruguay
  "998": "XX XXX XXXX", // Uzbekistan
  "58": "XXX XXX XXXX", // Venezuela
  "84": "XX XXX XXXX", // Vietnam
  "967": "XX XXX XXXX", // Yemen
  "260": "XX XXX XXXX", // Zambia
  "263": "XX XXX XXXX" // Zimbabwe
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '254',
    subject: '',
    category: '',
    message: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    email: ''
  });
  const [showEmailSuggestions, setShowEmailSuggestions] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<HTMLDivElement>(null);
  
  // Define Quill instance interface
  interface QuillInstance {
    on: (event: string, handler: () => void) => void;
    off: (event: string, handler?: () => void) => void;
    root: HTMLElement;
  }
  
  const quillInstance = useRef<QuillInstance | null>(null);

  // Sanitize HTML to prevent XSS attacks
  const sanitizeHTML = (html: string): string => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    // Remove dangerous elements
    const dangerousTags = ['script', 'iframe', 'object', 'embed', 'form', 'input', 'button'];
    dangerousTags.forEach(tag => {
      const elements = tempDiv.getElementsByTagName(tag);
      while (elements[0]) {
        elements[0].remove();
      }
    });

    // Remove dangerous attributes from all elements
    const allElements = tempDiv.querySelectorAll('*');
    const dangerousAttributes = ['onclick', 'onerror', 'onload', 'onmouseover', 'onmouseout', 'onfocus', 'onblur', 'onkeydown', 'onkeyup', 'onsubmit', 'onchange', 'oninput', 'onreset', 'onselect', 'ondblclick', 'oncontextmenu', 'ondrag', 'ondrop', 'href', 'src', 'data-*'];
    allElements.forEach(element => {
      dangerousAttributes.forEach(attr => {
        if (attr === 'data-*') {
          // Remove all data attributes
          Array.from(element.attributes).forEach(attribute => {
            if (attribute.name.startsWith('data-')) {
              element.removeAttribute(attribute.name);
            }
          });
        } else {
          element.removeAttribute(attr);
        }
      });
    });

    return tempDiv.innerHTML;
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [showSubmittedPopup, setShowSubmittedPopup] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Initialize Quill editor
  useEffect(() => {
    let mounted = true;

    const initializeQuill = async () => {
      if (!mounted || !quillRef.current) return;

      // Properly destroy existing Quill instance
      if (quillInstance.current) {
        quillInstance.current.off('text-change');
        quillInstance.current = null;
      }

      // Clear the container completely
      if (quillRef.current) {
        quillRef.current.innerHTML = '';
      }

      const QuillModule = await import('quill');
      const Quill = QuillModule.default;
      
      if (!mounted || !quillRef.current) return;

      quillInstance.current = new Quill(quillRef.current, {
        theme: 'snow',
        placeholder: 'Write your message here...',
        modules: {
          toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            [{ 'color': [] }, { 'background': [] }],
            ['clean']
          ]
        }
      });

      if (quillInstance.current) {
        quillInstance.current.root.setAttribute('aria-label', 'Message');
        quillInstance.current.root.setAttribute('aria-multiline', 'true');
      }

      if (quillInstance.current && mounted) {
        quillInstance.current.on('text-change', () => {
          if (quillInstance.current && mounted) {
            const sanitizedContent = sanitizeHTML(quillInstance.current.root.innerHTML);
            setFormData(prev => ({
              ...prev,
              message: sanitizedContent
            }));
          }
        });
      }
    };

    initializeQuill();

    return () => {
      mounted = false;
      if (quillInstance.current) {
        quillInstance.current.off('text-change');
        quillInstance.current = null;
      }
    };
  }, []);

  const selectedCountry = countries.find(c => c.dialCode === formData.countryCode) || countries[0];

  // Get phone format placeholder based on selected country
  const getPhonePlaceholder = (dialCode: string): string => {
    // Handle dial codes with area codes (e.g., "1-242" -> "1")
    const baseDialCode = dialCode.split('-')[0];
    const format = phoneFormats[dialCode] || phoneFormats[baseDialCode] || "XXX XXX XXXX";
    return format;
  };

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.dialCode.includes(searchTerm) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // List of common disposable email domains
  const disposableEmailDomains = [
    'tempmail.com', 'throwawaymail.com', 'guerrillamail.com', 'mailinator.com',
    '10minutemail.com', 'yopmail.com', 'trashmail.com', 'sharklasers.com',
    'getairmail.com', 'temp-mail.org', 'fakeinbox.com', 'tempmail.de',
    'mytempemail.com', 'incognitomail.com', 'spambox.us', 'maildrop.cc',
    'temp-mail.ru', 'dispostable.com', 'mailtemp.com', 'mailnesia.com',
    'binqmail.com', 'flashmail.org', 'tempmailaddress.com', 'tmail.com',
    'tempmail.co', 'e4ward.com', 'spamex.com', 'spamgourmet.com',
    'spoofmail.com', 'trbvm.com', 'zipsendmail.com', 'zippymail.info',
    'xmail.com', 'jetable.org', 'pookmail.com', 'tempmail.net',
    '6hop.com', 'deadaddress.com', 'deadspam.com', 'dontreg.com',
    'e-mail.com', 'emailias.com', 'eufora.com', 'fakeinbox.com',
    'filzmail.com', 'getonemail.com', 'ghosttexter.com', 'gishpuppy.com',
    'h-mail.us', 'haltospam.com', 'hulapla.de', 'inboxalias.com',
    'inboxclean.com', 'inboxclean.org', 'inboxduck.com', 'inboxzero.info',
    'junk1e.com', 'kasmail.com', 'keemail.me', 'killmail.com',
    'kleemail.com', 'letthemeatspam.com', 'lifebyfood.com', 'lookugly.com',
    'mailinator.com', 'mailinator2.com', 'mailed.ro', 'mailinater.com',
    'mailme.lv', 'mailnator.com', 'mailtemp.info', 'mailtemporaire.com',
    'mailzilla.com', 'makemetheking.com', 'megamail.de', 'meltmail.com',
    'messagebeamer.de', 'mt2009.com', 'mytrashmail.com', 'nepwk.com',
    'nervmich.net', 'nurfuerspam.de', 'onewaymail.com', 'pimpedupmyspace.com',
    'politikerclub.de', 'privatdemail.net', 'prtnx.com', 'putthisinyourspamdatabase.com',
    'quickinbox.com', 'rcpt.at', 'reliable-mail.com', 'rhyker.com',
    'rmqkr.net', 'safersignup.com', 'safetymail.info', 'safetypost.de',
    'sandelf.de', 'saynotospams.com', 'selfdestructingmail.com', 'sharklasers.com',
    'slushmail.com', 'smellfear.com', 'snakemail.com', 'sofort-mail.de',
    'sogetthis.com', 'spam.la', 'spamail.de', 'spambob.com',
    'spambog.com', 'spambox.us', 'spamcannon.com', 'spamcannon.net',
    'spamday.com', 'spamex.com', 'spamfree24.com', 'spamfree24.de',
    'spamfree24.eu', 'spamfree24.info', 'spamfree24.net', 'spamfree24.org',
    'spamgourmet.com', 'spamgourmet.net', 'spamgourmet.org', 'spamherelots.com',
    'spamhole.com', 'spamhole.eu', 'spamify.com', 'spaminator.de',
    'spamkill.info', 'spaml.com', 'spaml.de', 'spammotel.com',
    'spamobox.com', 'spamoff.de', 'spamsafe.de', 'spamslicer.com',
    'spamspot.com', 'spamthis.co.uk', 'spamthisplease.com', 'spamtrail.com',
    'speed.1blu.de', 'spoofmail.de', 'sry.li', 'stop-my-spam.com',
    'supergirlmail.com', 'supermailer.jp', 'supermail.jp', 'temp-mail.com',
    'temp-mail.de', 'temp-mail.org', 'tempmail.co', 'tempmail.com',
    'tempmail.de', 'tempmail.eu', 'tempmail.net', 'tempmail.org',
    'tempmail2.com', 'tempmaildemo.com', 'tempmailer.com', 'tempmailer.de',
    'tempomail.fr', 'temporarily.de', 'temporaryemail.com', 'temporarymail.com',
    'thankyou2010.com', 'thisisnotmyrealemail.com', 'throwawayemailaddress.com',
    'trash2009.com', 'trashemail.de', 'trashmail.com', 'trashmail.de',
    'trashmail.me', 'trashmail.net', 'trashmail.org', 'trashmail.ws',
    'trillianpro.com', 'tyldd.com', 'uggsrock.com', 'unmail.com',
    'uploadnugget.com', 'venompen.com', 'veryrealemail.com', 'vidchart.com',
    'webmail.24hcmail.com', 'wegwerfemail.de', 'wegwerfmail.de', 'wegwerfmail.net',
    'wegwerfmail.org', 'wetrainbayarea.com', 'wh4f.org', 'whyspam.me',
    'willselfdestruct.com', 'wuzupmail.net', 'xagloo.com', 'xmail.com',
    'yopmail.com', 'yopmail.fr', 'yopmail.net', 'yourdomain.com',
    'zehnminutenmail.de', 'zeromail.xyz', 'zippymail.info', 'zoemail.com'
  ];

  // Function to validate name (minimum two names and no vulgar language)
  const validateName = (name: string): { isValid: boolean; error: string } => {
    if (!name.trim()) {
      return { isValid: false, error: 'Name is required' };
    }

    // Check for minimum two names
    const nameParts = name.trim().split(/\s+/);
    if (nameParts.length < 2) {
      return { isValid: false, error: 'Must be at least two names' };
    }

    // Check for vulgar language (basic profanity filter)
    const vulgarWords = [
      'fuck', 'shit', 'damn', 'bastard', 'bitch', 'ass', 'asshole',
      'dick', 'pussy', 'cock', 'whore', 'slut', 'crap', 'bullshit',
      'hell', 'piss', 'damn', 'goddamn', 'fag', 'nigger', 'nigga',
      'retard', 'idiot', 'stupid', 'dumbass', 'jackass', 'motherfucker',
      'sonofabitch', 'twat', 'cunt', 'wanker', 'prick', 'douche',
      'wtf', 'ffs', 'omfg', 'wank', 'shag', 'boner', 'fudge'
    ];

    const lowerName = name.toLowerCase();
    for (const vulgarWord of vulgarWords) {
      if (lowerName.includes(vulgarWord)) {
        return { isValid: false, error: 'Please use appropriate language' };
      }
    }

    return { isValid: true, error: '' };
  };

  // Function to validate email (format and disposable domain check)
  const validateEmail = (email: string): { isValid: boolean; error: string } => {
    if (!email.trim()) {
      return { isValid: false, error: 'Email is required' };
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, error: 'Please enter a valid email address' };
    }

    // Check for disposable email domain
    const domain = email.split('@')[1].toLowerCase();
    if (disposableEmailDomains.includes(domain)) {
      return { isValid: false, error: 'Disposable email addresses are not allowed' };
    }

    return { isValid: true, error: '' };
  };

  // Function to check if email contains @ symbol
  const hasAtSymbol = (email: string): boolean => {
    return email.includes('@');
  };

  // Email domain suggestions
  const emailSuggestions = ['@gmail.com', '@outlook.com', '@hotmail.com', '@yahoo.com'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const nameValidation = validateName(formData.name);
    const emailValidation = validateEmail(formData.email);
    
    setErrors({
      name: nameValidation.error,
      email: emailValidation.error
    });

    if (!nameValidation.isValid || !emailValidation.isValid) {
      return;
    }

    setIsSubmitting(true);
    setSubmitProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setSubmitProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    // Simulate form submission
    setTimeout(() => {
      const fullPhoneNumber = `+${formData.countryCode} ${formData.phone}`;
      console.log('Form submitted:', { ...formData, fullPhoneNumber });
      setIsSubmitting(false);
      setShowSubmittedPopup(true);
      
      // Hide popup after 200ms
      setTimeout(() => {
        setShowSubmittedPopup(false);
      }, 200);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        countryCode: '254',
        subject: '',
        category: '',
        message: ''
      });
      if (quillInstance.current) {
        quillInstance.current.root.innerHTML = '';
      }
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData({
      ...formData,
      [name]: value
    });

    // Real-time validation for name
    if (name === 'name') {
      const validation = validateName(value);
      setErrors(prev => ({ ...prev, name: validation.error }));
    }

    // Real-time validation for email
    if (name === 'email') {
      const validation = validateEmail(value);
      setErrors(prev => ({ ...prev, email: validation.error }));
      
      // Show suggestions when user types @
      setShowEmailSuggestions(hasAtSymbol(value));
    }
  };

  const handleEmailSuggestion = (suggestion: string) => {
    const currentEmail = formData.email;
    const [localPart] = currentEmail.split('@');
    const newEmail = localPart + suggestion;
    
    setFormData({
      ...formData,
      email: newEmail
    });
    
    const validation = validateEmail(newEmail);
    setErrors(prev => ({ ...prev, email: validation.error }));
    setShowEmailSuggestions(false);
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  const handlePhoneCall = () => {
    window.location.href = 'tel:0119009000';
  };

  const handleOpenInMaps = () => {
    window.open('https://maps.app.goo.gl/KtBeyraNogpvyycs8', '_blank');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out and let's make a difference together."
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Get in Touch.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        {/* Get in Touch Card */}
        <div className="bg-[url('/Get in Touch 1.webp')] bg-cover bg-center rounded-lg shadow-lg p-4 sm:p-6 md:p-8 lg:p-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
            Get in Touch
          </h2>
          
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#87CEEB" strokeWidth="2" className="flex-shrink-0 mt-1">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <div className="flex-1">
                <h3 className="font-semibold text-black mb-1 text-lg sm:text-lg">Email</h3>
                <div className="flex items-center gap-2">
                  <span 
                    onClick={() => handleCopyEmail('info@ceciliakiogorafoundation.org')}
                    className="text-black text-base sm:text-base hover:text-black transition-colors break-all cursor-pointer flex items-center gap-2"
                  >
                    info@ceciliakiogorafoundation.org
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </span>
                  {emailCopied && (
                    <span className="text-white text-sm font-medium animate-pulse">Copied!</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" className="flex-shrink-0 mt-1">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <div className="flex-1">
                <h3 className="font-semibold text-black mb-1 text-lg sm:text-lg">Phone</h3>
                <div className="flex items-center gap-2">
                  <span className="text-black text-base sm:text-base transition-colors">
                    (+254) 0119009000
                  </span>
                  <button
                    onClick={handlePhoneCall}
                    className="flex items-center gap-1 bg-black hover:bg-gray-800 text-white px-3 py-1 rounded-md transition-colors text-sm font-medium"
                  >
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Call
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" className="flex-shrink-0 mt-1">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <div className="flex-1">
                <h3 className="font-semibold text-black mb-1 text-lg sm:text-lg">Location</h3>
                <p className="text-black text-base sm:text-base mb-2">
                  Spurmall, off Thika Superhighway<br />
                  First Floor F29<br />
                  Nairobi, Kenya
                </p>
                <button
                  onClick={handleOpenInMaps}
                  className="flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md transition-colors text-sm font-medium mb-4"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                  </svg>
                  Open in Maps
                </button>
                <div className="w-full h-64 sm:h-72 md:h-80 rounded-lg overflow-hidden border-2 border-gray-200">
                  <iframe
                    src="https://maps.google.com/maps?q=Spur+Mall+Ruiru+Thika+Superhighway&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    title="Map showing the Cecilia Kiogora Foundation location in Nairobi"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 lg:p-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
            Send us a Message
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-5">
            <div>
              <label htmlFor="name" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all text-base sm:text-lg ${
                  errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-black'
                }`}
                placeholder="Your name"
              />
              {errors.name && (
                <p className="mt-1 text-base sm:text-base text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                autoComplete="email"
                list="email-providers"
                className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all text-base sm:text-lg ${
                  errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-black'
                }`}
                placeholder="your@email.com"
              />
              <datalist id="email-providers">
                <option value="@gmail.com" />
                <option value="@hotmail.com" />
                <option value="@yahoo.com" />
                <option value="@outlook.com" />
                <option value="@icloud.com" />
                <option value="@protonmail.com" />
                <option value="@aol.com" />
                <option value="@live.com" />
                <option value="@msn.com" />
                <option value="@ymail.com" />
              </datalist>
              {errors.email && (
                <p className="mt-1 text-base sm:text-base text-red-600">{errors.email}</p>
              )}
              {showEmailSuggestions && !errors.email && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {emailSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => handleEmailSuggestion(suggestion)}
                      className="px-2 py-1 sm:px-3 sm:py-1 bg-gray-100 hover:bg-gray-200 text-base sm:text-base rounded transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-base sm:text-base font-medium text-black mb-1 sm:mb-2">
                Phone Number
              </label>
              <div className="flex gap-2 flex-col sm:flex-row">
                <div ref={countryDropdownRef} className="relative w-full sm:w-auto sm:min-w-[120px]">
                  <button
                    type="button"
                    onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                    aria-label={`Select country code, currently +${selectedCountry.dialCode}`}
                    aria-expanded={isCountryDropdownOpen}
                    aria-haspopup="true"
                    className="w-full px-2 sm:px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <ReactCountryFlag countryCode={selectedCountry.code} svg className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="text-base sm:text-base">+{selectedCountry.dialCode}</span>
                    </span>
                    <svg className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isCountryDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto w-full sm:w-auto">
                      <div className="p-2 border-b border-gray-200">
                        <input
                          type="text"
                          placeholder="Search country..."
                          aria-label="Search country"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full px-2 sm:px-3 py-1 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none text-base sm:text-base"
                        />
                      </div>
                      <div className="max-h-48 overflow-y-auto">
                        {filteredCountries.map((country) => (
                          <button
                            key={country.code}
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, countryCode: country.dialCode });
                              setIsCountryDropdownOpen(false);
                              setSearchTerm('');
                            }}
                            className="w-full px-3 py-2 hover:bg-gray-100 flex items-center gap-2 text-left transition-colors"
                          >
                            <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded flex-shrink-0">
                              <ReactCountryFlag countryCode={country.code} svg className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-base truncate">{country.name}</div>
                              <div className="text-sm text-gray-500">+{country.dialCode}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="flex-1 w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-base sm:text-lg"
                  placeholder={getPhonePlaceholder(formData.countryCode)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-base sm:text-base font-medium text-black mb-1 sm:mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-base sm:text-lg"
                placeholder="Message subject"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-base sm:text-base font-medium text-black mb-1 sm:mb-2">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white text-base sm:text-lg"
              >
                <option value="">Select a category</option>
                <option value="general">General Inquiry</option>
                <option value="donation">Donation</option>
                <option value="volunteer">Volunteer Opportunity</option>
                <option value="partnership">Partnership</option>
                <option value="media">Media & Press</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-base sm:text-base font-medium text-black mb-1 sm:mb-2">
                Message
              </label>
              <div className="min-h-[120px] sm:min-h-[150px] md:min-h-[180px]">
                <div ref={quillRef} className="bg-white border border-gray-300 rounded-lg"></div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-2 sm:py-3 md:py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg aria-hidden="true" className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {/* Progress Bar */}
            {isSubmitting && (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-black h-2 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${submitProgress}%` }}
                ></div>
              </div>
            )}

            {/* Submitted Popup */}
            {showSubmittedPopup && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-sm mx-4 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg aria-hidden="true" className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">Submitted!</h3>
                  <p className="text-gray-600 mb-4">Your message has been sent successfully.</p>
                  <button
                    onClick={() => setShowSubmittedPopup(false)}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}