'use client';

import Image from 'next/image';

export default function Donate() {
  return (
    <main className="min-h-screen py-20" style={{ backgroundColor: '#000000' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <svg className="w-12 h-12 md:w-16 md:h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Donate Now
            </h1>
          </div>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Your support helps us make a difference in our community. Choose your preferred donation method below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* M-Pesa */}
          <div className="bg-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-32 h-16 flex items-center justify-center mx-auto mb-4">
                <Image
                  src="/mpesa.png"
                  alt="M-Pesa"
                  width={128}
                  height={64}
                  className="object-contain"
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">M-Pesa</h2>
              <p className="text-gray-600 text-sm">Pay via M-Pesa</p>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Paybill Number</p>
                <p className="text-xl font-bold text-gray-800">12345</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Account Number</p>
                <p className="text-xl font-bold text-gray-800">034000031479</p>
              </div>
              <button className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
                Donate via M-Pesa
              </button>
            </div>
          </div>

          {/* Cooperative Bank */}
          <div className="bg-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-32 h-16 flex items-center justify-center mx-auto mb-4">
                <Image
                  src="/Family Bank.png"
                  alt="Family Bank"
                  width={128}
                  height={64}
                  className="object-contain"
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Family Bank</h2>
              <p className="text-gray-600 text-sm">Bank Transfer</p>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Account Name</p>
                <p className="text-lg font-bold text-gray-800">Cecilia Kiogora Foundation</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Account Number</p>
                <p className="text-xl font-bold text-gray-800">034000031479</p>

              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Bank Code</p>
                <p className="text-xl font-bold text-gray-800">11</p>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                Donate via Bank Transfer
              </button>
            </div>
          </div>

          {/* Visa/Card */}
          <div className="bg-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-32 h-16 flex items-center justify-center mx-auto mb-4">
                <Image
                  src="/Visacard and mastercard logo.webp"
                  alt="Visa and Mastercard"
                  width={128}
                  height={64}
                  className="object-contain"
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Visa / Mastercard</h2>
              <p className="text-gray-600 text-sm">Credit or Debit Card</p>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">We Accept</p>
                <div className="flex gap-2 mt-2">
                  <div className="bg-blue-800 text-white px-3 py-1 rounded text-xs font-bold">VISA</div>
                  <div className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold">MasterCard</div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Currency</p>
                <p className="text-lg font-bold text-gray-800">KES / USD</p>
              </div>
              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                Donate with Card
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gray-800 rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">Need Help?</h3>
            <p className="text-gray-300 mb-4">
              If you have any questions about donating, please contact us.
            </p>
            <a href="/contact" className="inline-block bg-white text-gray-800 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
