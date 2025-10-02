import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { QrCode, Scan, CheckCircle, AlertCircle, Camera, Upload } from 'lucide-react';
import { mockSocieties } from '../data/mockData';

export const QRScanner: React.FC = () => {
  const [scannedCode, setScannedCode] = useState('');
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    society?: typeof mockSocieties[0];
    message: string;
  } | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate scanning delay
    setTimeout(() => {
      // Mock QR code scan - randomly select a society
      const randomSociety = mockSocieties[Math.floor(Math.random() * mockSocieties.length)];
      setScannedCode(randomSociety.qrCode);
      setScanResult({
        success: true,
        society: randomSociety,
        message: 'QR Code scanned successfully!'
      });
      setIsScanning(false);
    }, 2000);
  };

  const handleManualInput = () => {
    if (!scannedCode) {
      setScanResult({
        success: false,
        message: 'Please enter a QR code'
      });
      return;
    }

    const society = mockSocieties.find(s => s.qrCode === scannedCode);
    if (society) {
      setScanResult({
        success: true,
        society,
        message: 'Society found successfully!'
      });
    } else {
      setScanResult({
        success: false,
        message: 'Invalid QR code. Society not found.'
      });
    }
  };

  const handleMarkCollection = () => {
    // Simulate marking collection as complete
    setScanResult({
      success: true,
      society: scanResult?.society,
      message: 'Collection marked as completed successfully!'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">QR Code Scanner</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">Scan society QR codes for waste collection verification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Scanner Section */}
        <Card title="QR Code Scanner" className="h-fit">
          <div className="space-y-4 sm:space-y-6">
            {/* Camera View */}
            <div className="w-full h-48 sm:h-64 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              {isScanning ? (
                <div className="text-center">
                  <div className="animate-spin w-8 h-8 sm:w-12 sm:h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-sm sm:text-base text-gray-600">Scanning QR Code...</p>
                </div>
              ) : (
                <div className="text-center">
                  <Camera className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm sm:text-base text-gray-600 mb-2">Camera View</p>
                  <p className="text-xs sm:text-sm text-gray-500">Point camera at QR code to scan</p>
                </div>
              )}
            </div>

            {/* Scan Button */}
            <button
              onClick={handleScan}
              disabled={isScanning}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors flex items-center justify-center space-x-2 touch-manipulation ${
                isScanning 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              <Scan className="w-5 h-5" />
              <span>{isScanning ? 'Scanning...' : 'Start Scan'}</span>
            </button>

            {/* Manual Input */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Manual Entry</h3>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <input
                  type="text"
                  placeholder="Enter QR code manually"
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm touch-manipulation"
                />
                <button
                  onClick={handleManualInput}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm touch-manipulation"
                >
                  Verify
                </button>
              </div>
            </div>

            {/* Upload QR Image */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Upload Image</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-xs sm:text-sm text-gray-600 mb-2">Drop image here or click to upload</p>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium touch-manipulation">
                  Choose File
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Section */}
        <Card title="Scan Results" className="h-fit">
          {scanResult ? (
            <div className="space-y-4">
              {/* Status */}
              <div className={`p-4 rounded-lg ${
                scanResult.success ? 'bg-green-50' : 'bg-red-50'
              }`}>
                <div className="flex items-center space-x-2">
                  {scanResult.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span className={`font-medium text-sm sm:text-base ${
                    scanResult.success ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {scanResult.message}
                  </span>
                </div>
              </div>

              {/* Society Details */}
              {scanResult.success && scanResult.society && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">Society Information</h3>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">{scanResult.society.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">QR Code:</span>
                        <span className="font-medium">{scanResult.society.qrCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Contact:</span>
                        <span className="font-medium">{scanResult.society.contactPerson}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-medium">{scanResult.society.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          scanResult.society.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {scanResult.society.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Penalty Points:</span>
                        <span className={`font-medium ${
                          scanResult.society.penaltyPoints > 10 ? 'text-red-600' :
                          scanResult.society.penaltyPoints > 5 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {scanResult.society.penaltyPoints}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Address</h4>
                    <p className="text-xs sm:text-sm text-gray-600">{scanResult.society.address}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 sm:space-y-3">
                    <button
                      onClick={handleMarkCollection}
                      className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 text-sm touch-manipulation"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Mark Collection Complete</span>
                    </button>
                    <button className="w-full py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm touch-manipulation">
                      View Collection History
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <QrCode className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No QR Code Scanned</h3>
              <p className="text-sm sm:text-base text-gray-500">
                Scan a QR code or enter it manually to see society information
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Recent Scans */}
      <Card title="Recent Scans" subtitle="Your recent QR code scan history">
        <div className="space-y-3">
          {mockSocieties.slice(0, 3).map((society, index) => (
            <div key={society.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg space-y-2 sm:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm sm:text-base">{society.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">QR: {society.qrCode}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs sm:text-sm text-gray-500">
                  {index === 0 ? '2 hours ago' : index === 1 ? '1 day ago' : '3 days ago'}
                </p>
                <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  Completed
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};