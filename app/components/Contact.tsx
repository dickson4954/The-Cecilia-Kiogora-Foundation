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
    <main className="min-h-screen bg-[#F8F4E8]">
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out and let's make a difference together."
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Get in Touch.webp"
      />

      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#D2AD70]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#183C32]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#A88957]">
              <span className="h-px w-10 bg-[#A88957]" />
              We'd love to hear from you
            </p>

            <h2 className="font-serif text-4xl font-medium leading-tight text-[#183C32] sm:text-5xl lg:text-6xl">
              Every meaningful connection
              <span className="italic text-[#A88957]"> starts with a conversation.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#5F625A] sm:text-lg">
              Whether you would like to support our work, explore a partnership,
              volunteer or simply learn more, our team would be delighted to hear from you.
            </p>
          </div>

          <div className="grid items-stretch gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:gap-9">

            {/* CONTACT INFORMATION */}
            <section className="relative isolate flex min-h-[720px] flex-col overflow-hidden rounded-[2rem] bg-[#183C32] shadow-[0_25px_70px_rgba(24,60,50,0.16)]">
              <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/Get in Touch 1.webp')" }}
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#102D25]/90 via-[#183C32]/85 to-[#102D25]/95" />

              <div className="relative flex flex-1 flex-col p-7 sm:p-9 lg:p-11">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D2AD70]/40 bg-[#D2AD70]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8D1A8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D2AD70]" />
                    Let's connect
                  </span>

                  <h2 className="mt-7 max-w-md font-serif text-4xl leading-tight text-[#F8F4E8] sm:text-5xl">
                    Get in
                    <span className="block italic text-[#D2AD70]">touch with us.</span>
                  </h2>

                  <p className="mt-5 max-w-sm text-sm leading-7 text-white/75 sm:text-base">
                    We believe meaningful change happens when people come together.
                    We look forward to hearing from you.
                  </p>
                </div>

                <div className="mt-10 space-y-7">

                  {/* EMAIL */}
                  <div className="flex items-start gap-4 border-b border-white/15 pb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D2AD70]/40 bg-[#D2AD70]/10 text-[#E8D1A8]">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2AD70]">
                        Email us
                      </p>

                      <button
                        type="button"
                        onClick={() => handleCopyEmail('info@ceciliakiogorafoundation.org')}
                        className="group flex max-w-full items-center gap-2 text-left text-sm text-white transition-colors hover:text-[#E8D1A8] sm:text-base"
                        aria-label="Copy foundation email address"
                      >
                        <span className="break-all">info@ceciliakiogorafoundation.org</span>
                        <svg aria-hidden="true" className="h-4 w-4 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="8" y="8" width="13" height="13" rx="2" />
                          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                        </svg>
                      </button>

                      <p aria-live="polite" className="mt-1 min-h-5 text-xs text-[#E8D1A8]">
                        {emailCopied ? 'Email address copied!' : 'Click the address to copy'}
                      </p>
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="flex items-start gap-4 border-b border-white/15 pb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D2AD70]/40 bg-[#D2AD70]/10 text-[#E8D1A8]">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 2.5a2 2 0 0 1-.6 1.9L8.1 11a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.9-.5l2.5.5a2 2 0 0 1 1.6 1.8Z" />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2AD70]">
                        Call us
                      </p>

                      <p className="text-base text-white">(+254) 0119009000</p>

                      <button
                        type="button"
                        onClick={handlePhoneCall}
                        className="mt-3 inline-flex items-center gap-2 border-b border-[#D2AD70]/60 pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#E8D1A8] transition-colors hover:text-white"
                      >
                        Call the foundation
                        <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </div>

                  {/* LOCATION */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D2AD70]/40 bg-[#D2AD70]/10 text-[#E8D1A8]">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2AD70]">
                        Visit us
                      </p>

                      <p className="text-sm leading-7 text-white/90">
                        Spurmall, off Thika Superhighway
                        <br />
                        First Floor F29
                        <br />
                        Nairobi, Kenya
                      </p>

                      <button
                        type="button"
                        onClick={handleOpenInMaps}
                        className="mt-3 inline-flex items-center gap-2 border-b border-[#D2AD70]/60 pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#E8D1A8] transition-colors hover:text-white"
                      >
                        Get directions
                        <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* MAP */}
                <div className="mt-9 overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1.5">
                  <div className="relative h-56 overflow-hidden rounded-xl sm:h-64">
                    <iframe
                      src="https://maps.google.com/maps?q=Spur+Mall+Ruiru+Thika+Superhighway&t=&z=13&ie=UTF8&iwloc=&output=embed"
                      title="Map showing the Cecilia Kiogora Foundation location"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>

                <div className="mt-7 border-t border-white/15 pt-6">
                  <p className="font-serif text-xl italic text-[#E8D1A8]">
                    Together, we can make a difference.
                  </p>
                  <p className="mt-2 text-xs tracking-wide text-white/55">
                    The Cecilia Kiogora Foundation
                  </p>
                </div>
              </div>
            </section>

            {/* CONTACT FORM */}
            <section className="rounded-[2rem] border border-[#E8E0D0] bg-[#FFFDF8] p-6 shadow-[0_25px_70px_rgba(48,43,32,0.07)] sm:p-9 lg:p-11">
              <div className="mb-9 border-b border-[#E9E2D5] pb-7">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A88957]">
                  Your voice matters
                </p>

                <h2 className="font-serif text-3xl font-medium text-[#183C32] sm:text-4xl">
                  Send us a message
                </h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-[#77766D]">
                  Have a question or an idea? Tell us a little about how we can connect.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    Your full name <span className="text-[#A88957]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`w-full rounded-xl border bg-[#FAF8F2] px-4 py-3.5 text-sm text-[#252A27] outline-none transition-all placeholder:text-[#A5A297] focus:border-[#A88957] focus:bg-white focus:ring-4 focus:ring-[#D2AD70]/10 ${
                      errors.name ? 'border-red-400' : 'border-[#E5E0D5]'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-2 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    Email address <span className="text-[#A88957]">*</span>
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
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#FAF8F2] px-4 py-3.5 text-sm text-[#252A27] outline-none transition-all placeholder:text-[#A5A297] focus:border-[#A88957] focus:bg-white focus:ring-4 focus:ring-[#D2AD70]/10 ${
                      errors.email ? 'border-red-400' : 'border-[#E5E0D5]'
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
                    <p id="email-error" role="alert" className="mt-2 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}

                  {showEmailSuggestions && !errors.email && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {emailSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => handleEmailSuggestion(suggestion)}
                          className="rounded-full border border-[#E5E0D5] bg-white px-3 py-1.5 text-xs text-[#526054] transition-colors hover:border-[#A88957] hover:bg-[#F8F4E8]"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    Phone number <span className="font-normal normal-case tracking-normal text-[#99958A]">(Optional)</span>
                  </label>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div ref={countryDropdownRef} className="relative w-full sm:w-[155px] sm:shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                        aria-label={`Select country code, currently +${selectedCountry.dialCode}`}
                        aria-expanded={isCountryDropdownOpen}
                        aria-haspopup="true"
                        className="flex w-full items-center justify-between rounded-xl border border-[#E5E0D5] bg-[#FAF8F2] px-3 py-3.5 text-sm text-[#252A27] outline-none transition-all hover:border-[#A88957] focus:border-[#A88957] focus:ring-4 focus:ring-[#D2AD70]/10"
                      >
                        <span className="flex items-center gap-2">
                          <ReactCountryFlag countryCode={selectedCountry.code} svg className="h-5 w-5" />
                          +{selectedCountry.dialCode}
                        </span>
                        <svg className={`h-4 w-4 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      {isCountryDropdownOpen && (
                        <div className="absolute left-0 top-full z-50 mt-2 w-full min-w-[260px] overflow-hidden rounded-xl border border-[#E5E0D5] bg-white shadow-2xl">
                          <div className="border-b border-[#EEE9DF] bg-[#FAF8F2] p-3">
                            <input
                              type="text"
                              placeholder="Search country..."
                              aria-label="Search country"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full rounded-lg border border-[#E5E0D5] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#A88957]"
                            />
                          </div>

                          <div className="max-h-64 overflow-y-auto">
                            {filteredCountries.length > 0 ? filteredCountries.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => {
                                  setFormData(prev => ({ ...prev, countryCode: country.dialCode }));
                                  setIsCountryDropdownOpen(false);
                                  setSearchTerm('');
                                }}
                                className="flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-[#F8F4E8]"
                              >
                                <ReactCountryFlag countryCode={country.code} svg className="h-5 w-5 shrink-0" />
                                <span className="min-w-0 flex-1 truncate text-sm text-[#35443B]">{country.name}</span>
                                <span className="text-xs text-[#99958A]">+{country.dialCode}</span>
                              </button>
                            )) : (
                              <p className="px-4 py-5 text-center text-sm text-[#77766D]">
                                No countries found.
                              </p>
                            )}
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
                      autoComplete="tel-national"
                      className="min-w-0 flex-1 rounded-xl border border-[#E5E0D5] bg-[#FAF8F2] px-4 py-3.5 text-sm text-[#252A27] outline-none transition-all placeholder:text-[#A5A297] focus:border-[#A88957] focus:bg-white focus:ring-4 focus:ring-[#D2AD70]/10"
                      placeholder={getPhonePlaceholder(formData.countryCode)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    Subject <span className="text-[#A88957]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-xl border border-[#E5E0D5] bg-[#FAF8F2] px-4 py-3.5 text-sm text-[#252A27] outline-none transition-all placeholder:text-[#A5A297] focus:border-[#A88957] focus:bg-white focus:ring-4 focus:ring-[#D2AD70]/10"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    How can we help? <span className="text-[#A88957]">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-xl border border-[#E5E0D5] bg-[#FAF8F2] px-4 py-3.5 text-sm text-[#35443B] outline-none transition-all focus:border-[#A88957] focus:bg-white focus:ring-4 focus:ring-[#D2AD70]/10"
                  >
                    <option value="">Select an inquiry type</option>
                    <option value="general">General Inquiry</option>
                    <option value="donation">Donation</option>
                    <option value="volunteer">Volunteer Opportunity</option>
                    <option value="partnership">Partnership</option>
                    <option value="media">Media & Press</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#35443B]">
                    Your message
                  </label>

                  <div className="contact-quill min-h-[170px] overflow-hidden rounded-xl border border-[#E5E0D5] bg-[#FAF8F2] transition-all focus-within:border-[#A88957] focus-within:ring-4 focus-within:ring-[#D2AD70]/10">
                    <div ref={quillRef} />
                  </div>
                </div>

                <div className="border-t border-[#E9E2D5] pt-6">
                  <p className="mb-4 text-xs leading-6 text-[#888579]">
                    Fields marked with <span className="font-semibold text-[#A88957]">*</span> are required.
                    We appreciate you taking the time to connect with us.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#183C32] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F4E8] shadow-lg shadow-[#183C32]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245343] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <svg aria-hidden="true" className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Preparing message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                      </>
                    )}
                  </button>

                  {isSubmitting && (
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E9E2D5]">
                      <div
                        className="h-full rounded-full bg-[#A88957] transition-all duration-100 ease-linear"
                        style={{ width: `${submitProgress}%` }}
                      />
                    </div>
                  )}
                </div>

                {showSubmittedPopup && (
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="contact-demo-title"
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102D25]/70 p-4 backdrop-blur-sm"
                  >
                    <div className="w-full max-w-md rounded-3xl border border-[#D2AD70]/30 bg-[#FFFDF8] p-8 text-center shadow-2xl sm:p-10">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#183C32] text-[#D2AD70]">
                        <svg aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m5 13 4 4L19 7" />
                        </svg>
                      </div>

                      <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A88957]">
                        Thank you
                      </p>

                      <h3 id="contact-demo-title" className="mt-2 font-serif text-3xl text-[#183C32]">
                        Message prepared
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[#77766D]">
                        This is currently a design preview. Your message has not been delivered.
                        We will connect the contact form to the foundation's messaging service later.
                      </p>

                      <button
                        type="button"
                        onClick={() => setShowSubmittedPopup(false)}
                        className="mt-7 rounded-xl bg-[#183C32] px-8 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#245343]"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </section>
          </div>
        </div>
      </section>
    </main>
  );

}