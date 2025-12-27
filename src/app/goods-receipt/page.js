'use client';

import { useState, useRef } from 'react';
import { QrCodeIcon, PlusIcon, TrashIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { warehouses } from '../../data/warehouse';
import { suppliers, products, availableBins } from '../../data/goods-receipt';

export default function GoodsReceipt() {
  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [receiptItems, setReceiptItems] = useState([
    {
      id: 1,
      barcode: '',
      product: null,
      batch: '',
      expiryDate: '',
      quantity: '',
      tempBin: '',
      errors: {}
    }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const barcodeInputRef = useRef(null);

  const addNewItem = () => {
    const newItem = {
      id: receiptItems.length + 1,
      barcode: '',
      product: null,
      batch: '',
      expiryDate: '',
      quantity: '',
      tempBin: '',
      errors: {}
    };
    setReceiptItems([...receiptItems, newItem]);
  };

  const removeItem = (itemId) => {
    if (receiptItems.length > 1) {
      setReceiptItems(receiptItems.filter(item => item.id !== itemId));
    }
  };

  const updateItem = (itemId, field, value) => {
    setReceiptItems(receiptItems.map(item => {
      if (item.id === itemId) {
        const updatedItem = { ...item, [field]: value };

        // Auto-fill product when barcode is scanned/entered
        if (field === 'barcode' && value) {
          const foundProduct = products.find(p => p.barcode === value);
          if (foundProduct) {
            updatedItem.product = foundProduct;
          } else {
            updatedItem.product = null;
          }
        }

        // Clear errors when field is updated
        if (updatedItem.errors[field]) {
          updatedItem.errors = { ...updatedItem.errors };
          delete updatedItem.errors[field];
        }

        return updatedItem;
      }
      return item;
    }));
  };

  const validateItem = (item) => {
    const errors = {};

    if (!item.barcode) {
      errors.barcode = 'Barcode is required';
    } else if (!item.product) {
      errors.barcode = 'Invalid barcode - product not found';
    }

    if (!item.batch) {
      errors.batch = 'Batch number is required';
    }

    if (!item.expiryDate) {
      errors.expiryDate = 'Expiry date is required';
    } else {
      const expiryDate = new Date(item.expiryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (expiryDate <= today) {
        errors.expiryDate = 'Expiry date must be in the future';
      }
    }

    if (!item.quantity || item.quantity <= 0) {
      errors.quantity = 'Valid quantity is required';
    }

    if (!item.tempBin) {
      errors.tempBin = 'Temporary bin assignment is required';
    }

    return errors;
  };

  const validateForm = () => {
    let hasErrors = false;
    const updatedItems = receiptItems.map(item => {
      const errors = validateItem(item);
      if (Object.keys(errors).length > 0) {
        hasErrors = true;
      }
      return { ...item, errors };
    });

    setReceiptItems(updatedItems);
    return !hasErrors && selectedWarehouse && selectedSupplier;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Submitting goods receipt:', {
      warehouse: selectedWarehouse,
      supplier: selectedSupplier,
      items: receiptItems
    });

    setSubmitSuccess(true);
    setIsSubmitting(false);

    // Reset form after successful submission
    setTimeout(() => {
      setSubmitSuccess(false);
      setSelectedWarehouse('');
      setSelectedSupplier('');
      setReceiptItems([{
        id: 1,
        barcode: '',
        product: null,
        batch: '',
        expiryDate: '',
        quantity: '',
        tempBin: '',
        errors: {}
      }]);
    }, 3000);
  };

  const simulateBarcodeScan = () => {
    // Simulate scanning a random product barcode
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    if (barcodeInputRef.current) {
      barcodeInputRef.current.value = randomProduct.barcode;
      updateItem(receiptItems[0].id, 'barcode', randomProduct.barcode);
      barcodeInputRef.current.focus();
    }
  };

  if (submitSuccess) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Goods Receipt Successful!</h2>
            <p className="text-green-700">
              {receiptItems.length} item{receiptItems.length > 1 ? 's' : ''} have been received and assigned to temporary bins.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Goods Receipt (Inward)</h1>
        <p className="text-gray-600 mt-1">Receive and process incoming goods into the warehouse</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        {/* Header Information */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Warehouse *
              </label>
              <select
                value={selectedWarehouse}
                onChange={(e) => setSelectedWarehouse(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Warehouse</option>
                {warehouses.map(warehouse => (
                  <option key={warehouse.id} value={warehouse.name}>
                    {warehouse.name} - {warehouse.location}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supplier / Source *
              </label>
              <select
                value={selectedSupplier}
                onChange={(e) => setSelectedSupplier(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Supplier</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.code}>
                    {supplier.name} ({supplier.code})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Receipt Items */}
        <div className="space-y-6">
          {receiptItems.map((item, index) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Item {index + 1}</h3>
                {receiptItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Barcode Scan Field - Prominent placement */}
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Product Barcode (1D/QR) *
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        ref={index === 0 ? barcodeInputRef : null}
                        type="text"
                        placeholder="Scan or enter barcode..."
                        value={item.barcode}
                        onChange={(e) => updateItem(item.id, 'barcode', e.target.value)}
                        className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                          item.errors.barcode
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 focus:ring-blue-500'
                        }`}
                      />
                      <QrCodeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    </div>
                    <button
                      type="button"
                      onClick={simulateBarcodeScan}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                    >
                      <QrCodeIcon className="h-4 w-4" />
                      Scan
                    </button>
                  </div>
                  {item.errors.barcode && (
                    <p className="text-red-600 text-sm mt-1">{item.errors.barcode}</p>
                  )}
                  {item.product && (
                    <p className="text-green-600 text-sm mt-1">
                      ✓ {item.product.name} ({item.product.sku})
                    </p>
                  )}
                </div>

                {/* Batch Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Batch Number *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter batch number"
                    value={item.batch}
                    onChange={(e) => updateItem(item.id, 'batch', e.target.value)}
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                      item.errors.batch
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  />
                  {item.errors.batch && (
                    <p className="text-red-600 text-sm mt-1">{item.errors.batch}</p>
                  )}
                </div>

                {/* Expiry Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date *
                  </label>
                  <input
                    type="date"
                    value={item.expiryDate}
                    onChange={(e) => updateItem(item.id, 'expiryDate', e.target.value)}
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                      item.errors.expiryDate
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  />
                  {item.errors.expiryDate && (
                    <p className="text-red-600 text-sm mt-1">{item.errors.expiryDate}</p>
                  )}
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter quantity"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                      item.errors.quantity
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  />
                  {item.errors.quantity && (
                    <p className="text-red-600 text-sm mt-1">{item.errors.quantity}</p>
                  )}
                </div>

                {/* Temporary Bin Assignment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Temporary Bin *
                  </label>
                  <select
                    value={item.tempBin}
                    onChange={(e) => updateItem(item.id, 'tempBin', e.target.value)}
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                      item.errors.tempBin
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  >
                    <option value="">Select Bin</option>
                    {availableBins.map(bin => (
                      <option key={bin} value={bin}>{bin}</option>
                    ))}
                  </select>
                  {item.errors.tempBin && (
                    <p className="text-red-600 text-sm mt-1">{item.errors.tempBin}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Another Product Button */}
        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={addNewItem}
            className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            Add Another Product
          </button>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Processing...' : 'Submit Goods Receipt'}
          </button>
        </div>
      </form>
    </div>
  );
}