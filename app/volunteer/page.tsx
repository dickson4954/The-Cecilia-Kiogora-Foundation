'use client';

import { useState, useEffect, useRef } from 'react';
import ReactCountryFlag from 'react-country-flag';
import 'quill/dist/quill.snow.css';
import PageHero from '../components/PageHero';
import Image from 'next/image';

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

const phoneFormats: { [key: string]: string } = {
  "254": "7XX XXX XXX",
  "93": "XXX XXX XXXX",
  "355": "XXX XXX XXXX",
  "213": "XXX XXX XXXX",
  "376": "XXX XXX",
  "244": "XXX XXX XXX",
  "54": "XXX XXX XXXX",
  "374": "XXX XXX XXX",
  "61": "XXX XXX XXXX",
  "43": "XXX XXX XXXX",
  "994": "XXX XXX XXXX",
  "1-242": "XXX XXXX",
  "973": "XXX XXXXX",
  "880": "XXX XXX XXXX",
  "1-246": "XXX XXXX",
  "375": "XX XXX XXXX",
  "32": "XXX XX XX XX",
  "501": "XXX XXXX",
  "229": "XX XX XX XX",
  "975": "XX XX XX XX",
  "591": "X XXX XXXX",
  "387": "XX XXX XXX",
  "267": "XXX XXX XXX",
  "55": "XX XXXXX XXXX",
  "673": "XXX XXXX",
  "359": "XXX XXX XXX",
  "226": "XX XX XX XX",
  "257": "XX XX XX XX",
  "855": "XX XXX XXXX",
  "237": "XX XX XX XX",
  "1": "XXX XXX XXXX",
  "238": "XXX XXXX",
  "236": "XX XX XX XX",
  "235": "XX XX XX XX",
  "56": "X XXX XXXX",
  "86": "XXX XXXX XXXX",
  "57": "XXX XXX XXXX",
  "269": "XXX XXXX",
  "506": "XXXX XXXX",
  "385": "XX XXX XXXX",
  "53": "X XXX XXXX",
  "357": "XX XXXXXX",
  "420": "XXX XXX XXX",
  "45": "XX XX XX XX",
  "253": "XX XX XX XX",
  "1-809": "XXX XXXX",
  "593": "XX XXX XXXX",
  "20": "XX XXXX XXXX",
  "503": "XX XX XX XX",
  "372": "XXX XXXX",
  "251": "XX XXX XXXX",
  "679": "XXX XXXX",
  "358": "XX XXX XXXX",
  "33": "X XX XX XX XX",
  "241": "XX XX XX XX",
  "220": "XXX XXXX",
  "995": "XXX XXX XXX",
  "49": "XXX XXX XXXX",
  "233": "XX XXX XXXX",
  "30": "XXX XXX XXXX",
  "502": "X XXX XXXX",
  "224": "XX XX XX XX",
  "592": "XXX XXXX",
  "509": "XX XX XX XX",
  "504": "XXXX XXXX",
  "852": "XXXX XXXX",
  "36": "XX XXX XXX",
  "354": "XXX XXXX",
  "91": "XXXXX XXXXX",
  "62": "XXX XXXX XXXX",
  "98": "XXX XXX XXXX",
  "964": "XXX XXX XXXX",
  "353": "XX XXX XXXX",
  "972": "XX XXX XXXX",
  "39": "XXX XXX XXXX",
  "1-876": "XXX XXXX",
  "81": "XX XXXX XXXX",
  "962": "X XXX XXXX",
  "7": "XXX XXX XXXX",
  "965": "XXXX XXXX",
  "996": "XXX XXX XXX",
  "856": "XX XXX XXXX",
  "371": "XX XXX XXXX",
  "961": "XX XXX XXXX",
  "266": "XX XXX XXX",
  "231": "XX XXX XXXX",
  "218": "XX XXX XXXX",
  "370": "XXX XXXXX",
  "352": "XX XX XX",
  "261": "XX XX XX XX",
  "265": "XX XXX XXXX",
  "60": "XX XXX XXXX",
  "960": "XXX XXXX",
  "223": "XX XX XX XX",
  "356": "XXXX XXXX",
  "222": "XX XX XX XX",
  "230": "XXX XXXX",
  "52": "XX XXXX XXXX",
  "373": "XX XXX XXXX",
  "377": "XX XX XX XX",
  "976": "XX XXX XXXX",
  "382": "XX XXX XXX",
  "212": "XX XXX XXXX",
  "258": "XX XXX XXXX",
  "95": "XX XXX XXXX",
  "264": "XX XXX XXXX",
  "977": "XX XXX XXXX",
  "31": "XX XXX XXXX",
  "64": "XX XXX XXXX",
  "505": "XXXX XXXX",
  "227": "XX XX XX XX",
  "234": "XXX XXX XXXX",
  "850": "XXX XXX XXXX",
  "389": "XX XXX XXXX",
  "47": "XXX XX XXX",
  "968": "XXXX XXXX",
  "92": "XXX XXX XXXX",
  "507": "XXX XXXX",
  "595": "XXX XXX XXX",
  "51": "XXX XXX XXX",
  "63": "XXX XXX XXXX",
  "48": "XX XXX XXXX",
  "351": "XXX XXX XXXX",
  "974": "XXXX XXXX",
  "40": "XX XXX XXXX",
  "250": "XXX XXX XXXX",
  "966": "XX XXX XXXX",
  "221": "XX XX XX XX",
  "381": "XX XXX XXXX",
  "232": "XX XXX XXXX",
  "65": "XXXX XXXX",
  "421": "XX XXX XXXX",
  "386": "XX XXX XXXX",
  "27": "XX XXX XXXX",
  "82": "XX XXXX XXXX",
  "211": "XX XXX XXXX",
  "34": "XXX XXX XXXX",
  "94": "XX XXX XXXX",
  "249": "XX XXX XXXX",
  "597": "XXX XXXX",
  "46": "XX XXX XXXX",
  "41": "XX XXX XXXX",
  "963": "XX XXX XXXX",
  "886": "XX XXXX XXXX",
  "992": "XX XXX XXXX",
  "255": "XX XXX XXXX",
  "66": "XX XXX XXXX",
  "228": "XX XX XX XX",
  "1-868": "XXX XXXX",
  "216": "XX XXX XXXX",
  "90": "XXX XXX XXXX",
  "256": "XXX XXX XXXX",
  "380": "XX XXX XXXX",
  "971": "XX XXX XXXX",
  "44": "XXX XXXX XXXX",
  "598": "XXX XXX XXX",
  "998": "XX XXX XXXX",
  "58": "XXX XXX XXXX",
  "84": "XX XXX XXXX",
  "967": "XX XXX XXXX",
  "260": "XX XXX XXXX",
  "263": "XX XXX XXXX"
};

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '254',
    skills: '',
    availability: '',
    motivation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [showSubmittedPopup, setShowSubmittedPopup] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
      console.log('Volunteer form submitted:', formData);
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
        skills: '',
        availability: '',
        motivation: ''
      });
      if (quillInstance.current) {
        quillInstance.current.root.innerHTML = '';
      }
    }, 1000);
  };

  const selectedCountry = countries.find(c => c.dialCode === formData.countryCode) || countries[0];

  const getPhonePlaceholder = (dialCode: string): string => {
    const baseDialCode = dialCode.split('-')[0];
    const format = phoneFormats[dialCode] || phoneFormats[baseDialCode] || "XXX XXX XXXX";
    return format;
  };

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.dialCode.includes(searchTerm) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let mounted = true;

    const initializeQuill = async () => {
      if (!mounted || !quillRef.current) return;

      if (quillInstance.current) {
        quillInstance.current.off('text-change');
        quillInstance.current = null;
      }

      if (quillRef.current) {
        quillRef.current.innerHTML = '';
      }

      const QuillModule = await import('quill');
      const Quill = QuillModule.default;
      
      if (!mounted || !quillRef.current) return;

      quillInstance.current = new Quill(quillRef.current, {
        theme: 'snow',
        placeholder: 'Share your motivation for volunteering with us...',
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

      if (quillInstance.current && mounted) {
        quillInstance.current.on('text-change', () => {
          if (quillInstance.current && mounted) {
            const sanitizedContent = sanitizeHTML(quillInstance.current.root.innerHTML);
            setFormData(prev => ({
              ...prev,
              motivation: sanitizedContent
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Become a Volunteer"
        subtitle="Join our community of dedicated volunteers making a real difference. Your time and skills can help transform lives and build stronger communities."
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Volunteer.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Side */}
            <div className="hidden md:block relative h-64 md:h-auto min-h-[400px]">
              <Image
                src="/element-1777100284-1787773015255.webp"
                alt="Volunteer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="eager"
              />
            </div>
            
            {/* Form Side */}
            <div className="p-4 sm:p-6 md:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-6">
                Volunteer Application
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label htmlFor="name" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-base sm:text-lg"
                placeholder="Your full name"
              />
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
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-base sm:text-lg"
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
            </div>

            <div>
              <label htmlFor="phone" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Phone Number
              </label>
              <div className="flex gap-2 flex-col sm:flex-row">
                <div ref={countryDropdownRef} className="relative w-full sm:w-auto sm:min-w-[120px]">
                  <button
                    type="button"
                    onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                    className="w-full px-2 sm:px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <ReactCountryFlag countryCode={selectedCountry.code} svg className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="text-base sm:text-base">+{selectedCountry.dialCode}</span>
                    </span>
                    <svg className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isCountryDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto w-full sm:w-auto">
                      <div className="p-2 border-b border-gray-200">
                        <input
                          type="text"
                          placeholder="Search country..."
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
              <label htmlFor="skills" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Skills & Experience
              </label>
              <textarea
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-base sm:text-lg resize-none"
                placeholder="Tell us about your skills, experience, and how you'd like to contribute..."
              />
            </div>

            <div>
              <label htmlFor="availability" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Availability
              </label>
              <select
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white text-base sm:text-lg"
              >
                <option value="">Select your availability</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="flexible">Flexible</option>
                <option value="specific">Specific times (please specify in motivation)</option>
              </select>
            </div>

            <div>
              <label htmlFor="motivation" className="block text-base sm:text-lg font-medium text-black mb-1 sm:mb-2">
                Why do you want to volunteer?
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
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Volunteer Application'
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
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">Submitted!</h3>
                  <p className="text-gray-600 mb-4">Your volunteer application has been sent successfully.</p>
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

      {/* Media CTA Section */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 max-w-6xl mx-auto text-center">
          <p className="text-lg md:text-xl text-gray-700 mb-4">See our recent works</p>
          <a
            href="/media"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
          >
            View Our Media Gallery
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
      </div>
    </main>
  );
}
