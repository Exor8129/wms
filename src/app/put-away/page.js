'use client';

import { useState, useRef } from 'react';
import { QrCodeIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { CheckIcon } from '@heroicons/react/24/solid';
import { pendingPutAwayItems, permanentBins } from '../../data/put-away';

const getStatusColor = (status) => {
  switch (status) {
    case 'success':
      return 'text-green-600 bg-green-100';
    case 'error':
      return 'text-red-600 bg-red-100';
    case 'warning':
      return 'text-yellow-600 bg-yellow-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'success':
      return <CheckCircleIcon className="h-5 w-5" />;
    case 'error':
      return <XCircleIcon className="h-5 w-5" />;
    case 'warning':
      return <ExclamationTriangleIcon className="h-5 w-5" />;
    default:
      return null;
  }
};

export default function PutAway() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedBin, setSelectedBin] = useState('');
  const [putAwayQuantity, setPutAwayQuantity] = useState('');
  const [binScan, setBinScan] = useState('');
  const [validationMessage, setValidationMessage] = useState('');
  const [validationType, setValidationType] = useState(''); // 'success', 'error', 'warning'
  const [completedItems, setCompletedItems] = useState(new Set());
  const binScanRef = useRef(null);

  const handleItemSelect = (item) => {
    setSelectedItem(item);
    setSelectedBin('');
    setPutAwayQuantity(item.quantity.toString());
    setBinScan('');
    setValidationMessage('');
    setValidationType('');
  };

  const handleBinScan = (value) => {
    setBinScan(value);
    const bin = permanentBins.find(b => b.id === value);
    if (bin) {
      setSelectedBin(bin.id);
      validateBinSelection(bin, putAwayQuantity);
    } else {
      setValidationMessage('Bin not found');
      setValidationType('error');
    }
  };

  const validateBinSelection = (bin, quantity) => {
    const qty = parseInt(quantity) || 0;

    if (bin.status === 'blocked') {
      setValidationMessage('This bin is blocked and cannot be used');
      setValidationType('error');
      return false;
    }

    if (bin.status === 'full') {
      setValidationMessage('This bin is already full');
      setValidationType('error');
      return false;
    }

    const availableSpace = bin.capacity - bin.currentStock;
    if (qty > availableSpace) {
      setValidationMessage(`Bin can only hold ${availableSpace} more items. Quantity exceeds available space.`);
      setValidationType('warning');
      return false;
    }

    setValidationMessage(`Bin available. ${availableSpace - qty} spaces remaining after put-away.`);
    setValidationType('success');
    return true;
  };

  const handleBinChange = (binId) => {
    setSelectedBin(binId);
    const bin = permanentBins.find(b => b.id === binId);
    if (bin) {
      validateBinSelection(bin, putAwayQuantity);
    }
  };

  const handleQuantityChange = (quantity) => {
    setPutAwayQuantity(quantity);
    if (selectedBin) {
      const bin = permanentBins.find(b => b.id === selectedBin);
      if (bin) {
        validateBinSelection(bin, quantity);
      }
    }
  };

  const simulateBinScan = () => {
    const availableBins = permanentBins.filter(bin => bin.status === 'available');
    const randomBin = availableBins[Math.floor(Math.random() * availableBins.length)];
    if (randomBin && binScanRef.current) {
      binScanRef.current.value = randomBin.id;
      handleBinScan(randomBin.id);
    }
  };

  const handleSubmit = () => {
    if (!selectedItem || !selectedBin || !putAwayQuantity) {
      setValidationMessage('Please fill all required fields');
      setValidationType('error');
      return;
    }

    const bin = permanentBins.find(b => b.id === selectedBin);
    if (!validateBinSelection(bin, putAwayQuantity)) {
      return;
    }

    // Simulate put-away process
    setCompletedItems(prev => new Set([...prev, selectedItem.id]));
    setValidationMessage('Item successfully put away!');
    setValidationType('success');

    // Reset form after 2 seconds
    setTimeout(() => {
      setSelectedItem(null);
      setSelectedBin('');
      setPutAwayQuantity('');
      setBinScan('');
      setValidationMessage('');
      setValidationType('');
    }, 2000);
  };

  const availableBins = permanentBins.filter(bin => bin.status === 'available');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Put-Away</h1>
        <p className="text-gray-600 mt-1">Move items from temporary bins to permanent storage locations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Pending Items Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Items Pending Put-Away</h2>
            <p className="text-sm text-gray-600 mt-1">
              {pendingPutAwayItems.filter(item => !completedItems.has(item.id)).length} items waiting
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Batch</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Temp Bin</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pendingPutAwayItems
                  .filter(item => !completedItems.has(item.id))
                  .map((item) => (
                  <tr
                    key={item.id}
                    className={`hover:bg-gray-50 cursor-pointer ${
                      selectedItem?.id === item.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                    onClick={() => handleItemSelect(item)}
                  >
                    <td className="px-4 py-3 text-sm">
                      <div>
                        <div className="font-medium text-gray-900">{item.product}</div>
                        <div className="text-gray-500">{item.sku}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.batch}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{item.quantity}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.tempBin}</td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleItemSelect(item);
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pendingPutAwayItems.filter(item => !completedItems.has(item.id)).length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No items pending put-away
            </div>
          )}
        </div>

        {/* Right Side: Put-Away Form */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Put-Away Form</h2>
            {selectedItem && (
              <p className="text-sm text-gray-600 mt-1">
                Putting away: {selectedItem.product} ({selectedItem.quantity} units)
              </p>
            )}
          </div>

          <div className="p-6 space-y-6">
            {!selectedItem ? (
              <div className="text-center py-8 text-gray-500">
                <p>Select an item from the table to begin put-away process</p>
              </div>
            ) : (
              <>
                {/* Bin Scan Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Scan Bin Location *
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        ref={binScanRef}
                        type="text"
                        placeholder="Scan bin barcode..."
                        value={binScan}
                        onChange={(e) => handleBinScan(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <QrCodeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    </div>
                    <button
                      type="button"
                      onClick={simulateBinScan}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                    >
                      <QrCodeIcon className="h-4 w-4" />
                      Scan
                    </button>
                  </div>
                </div>

                {/* Bin Selection Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or Select Bin *
                  </label>
                  <select
                    value={selectedBin}
                    onChange={(e) => handleBinChange(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a bin...</option>
                    {availableBins.map(bin => (
                      <option key={bin.id} value={bin.id}>
                        {bin.id} - {bin.location} (Available: {bin.capacity - bin.currentStock})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity Confirmation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity to Put Away *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={selectedItem?.quantity}
                    value={putAwayQuantity}
                    onChange={(e) => handleQuantityChange(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Maximum: {selectedItem?.quantity} units
                  </p>
                </div>

                {/* Validation Message */}
                {validationMessage && (
                  <div className={`p-3 rounded-md flex items-center gap-2 ${getStatusColor(validationType)}`}>
                    {getStatusIcon(validationType)}
                    <span className="text-sm">{validationMessage}</span>
                  </div>
                )}

                {/* Bin Details */}
                {selectedBin && (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className="font-medium text-gray-900 mb-2">Bin Details</h4>
                    {(() => {
                      const bin = permanentBins.find(b => b.id === selectedBin);
                      return bin ? (
                        <div className="text-sm space-y-1">
                          <p><strong>Location:</strong> {bin.location}</p>
                          <p><strong>Capacity:</strong> {bin.capacity} units</p>
                          <p><strong>Current Stock:</strong> {bin.currentStock} units</p>
                          <p><strong>Available Space:</strong> {bin.capacity - bin.currentStock} units</p>
                        </div>
                      ) : null;
                    })()}
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedBin || !putAwayQuantity || validationType === 'error'}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                  >
                    Confirm Put-Away
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}