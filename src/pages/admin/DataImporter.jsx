import { useState } from 'react';
import axios from 'axios';

const DataImporter = () => {
  const [activeTab, setActiveTab] = useState('file'); // 'file', 'json', 'csv'
  const [file, setFile] = useState(null);
  const [jsonText, setJsonText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    // Validate file type
    const fileType = selectedFile.name.split('.').pop().toLowerCase();
    if (activeTab === 'json' && fileType !== 'json') {
      setMessage({
        type: 'error',
        text: 'Please select a valid JSON file'
      });
      return;
    }
    
    if (activeTab === 'csv' && fileType !== 'csv') {
      setMessage({
        type: 'error',
        text: 'Please select a valid CSV file'
      });
      return;
    }
    
    setFile(selectedFile);
    setMessage({ type: '', text: '' });
  };

  const handleJsonTextChange = (e) => {
    setJsonText(e.target.value);
    setMessage({ type: '', text: '' });
  };

  const validateJson = (jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      return { valid: true, data };
    } catch (error) {
      return { valid: false, error: error.message };
    }
  };

  const handleFileUpload = async () => {
    if (!file) {
      setMessage({
        type: 'error',
        text: 'Please select a file to upload'
      });
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Get token from localStorage
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setMessage({
          type: 'error',
          text: 'Authentication token missing. Please log in again.'
        });
        setIsLoading(false);
        return;
      }

      // API endpoint for file uploads
      const response = await axios.post(
        `/api/v1/admin/data/import/${activeTab === 'csv' ? 'csv' : 'json'}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        }
      );

      setMessage({
        type: 'success',
        text: response.data.message || 'File uploaded successfully!'
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Error uploading file. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleJsonSubmit = async () => {
    if (!jsonText.trim()) {
      setMessage({
        type: 'error',
        text: 'Please enter JSON data'
      });
      return;
    }

    // Validate JSON before sending
    const { valid, error } = validateJson(jsonText);
    if (!valid) {
      setMessage({
        type: 'error',
        text: `Invalid JSON: ${error}`
      });
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Get token from localStorage
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setMessage({
          type: 'error',
          text: 'Authentication token missing. Please log in again.'
        });
        setIsLoading(false);
        return;
      }

      // API endpoint for JSON text import
      const response = await axios.post(
        '/api/v1/admin/data/import/json-text',
        { data: jsonText },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );

      setMessage({
        type: 'success',
        text: response.data.message || 'JSON data imported successfully!'
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Error importing JSON data. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          className={`flex-1 py-3 text-sm font-medium text-center ${
            activeTab === 'file'
              ? 'text-[#ab0c2f] border-b-2 border-[#ab0c2f]'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('file')}
        >
          Upload Files
        </button>
        <button
          className={`flex-1 py-3 text-sm font-medium text-center ${
            activeTab === 'json'
              ? 'text-[#ab0c2f] border-b-2 border-[#ab0c2f]'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('json')}
        >
          JSON Import
        </button>
        <button
          className={`flex-1 py-3 text-sm font-medium text-center ${
            activeTab === 'csv'
              ? 'text-[#ab0c2f] border-b-2 border-[#ab0c2f]'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('csv')}
        >
          CSV Import
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {message.text && (
          <div
            className={`mb-4 p-4 rounded-md ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {activeTab === 'file' && (
          <div>
            <p className="text-gray-600 mb-4">
              Select whether you want to import a JSON or CSV file containing college data.
            </p>
            <div className="flex space-x-4 mb-6">
              <button
                className={`px-4 py-2 rounded-md border ${
                  activeTab === 'json'
                    ? 'bg-[#ab0c2f] text-white border-[#ab0c2f]'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setActiveTab('json')}
              >
                JSON File
              </button>
              <button
                className={`px-4 py-2 rounded-md border ${
                  activeTab === 'csv'
                    ? 'bg-[#ab0c2f] text-white border-[#ab0c2f]'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setActiveTab('csv')}
              >
                CSV File
              </button>
            </div>
          </div>
        )}

        {activeTab === 'json' && (
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload JSON File
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                    <p className="mb-1 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">JSON file only</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".json"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              {file && activeTab === 'json' && (
                <p className="mt-2 text-sm text-gray-600">
                  Selected file: {file.name}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Or Paste JSON Data
              </label>
              <textarea
                className="w-full h-48 border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-transparent"
                placeholder="Paste your JSON data here..."
                value={jsonText}
                onChange={handleJsonTextChange}
              ></textarea>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleFileUpload}
                disabled={!file || isLoading}
                className={`px-4 py-2 bg-[#ab0c2f] text-white rounded-md hover:bg-[#800920] focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:ring-offset-2 ${
                  (!file || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Uploading...' : 'Upload File'}
              </button>
              <button
                onClick={handleJsonSubmit}
                disabled={!jsonText.trim() || isLoading}
                className={`px-4 py-2 bg-[#ab0c2f] text-white rounded-md hover:bg-[#800920] focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:ring-offset-2 ${
                  (!jsonText.trim() || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Importing...' : 'Import JSON Text'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'csv' && (
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload CSV File
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                    <p className="mb-1 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">CSV file only</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".csv"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              {file && activeTab === 'csv' && (
                <p className="mt-2 text-sm text-gray-600">
                  Selected file: {file.name}
                </p>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={handleFileUpload}
                disabled={!file || isLoading}
                className={`px-4 py-2 bg-[#ab0c2f] text-white rounded-md hover:bg-[#800920] focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:ring-offset-2 ${
                  (!file || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Uploading...' : 'Upload CSV'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Help Info */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700">Format Guidelines:</h3>
        <ul className="mt-2 text-xs text-gray-600">
          {activeTab === 'json' && (
            <>
              <li className="flex items-start">
                <span className="mr-1.5">•</span>
                <span>JSON must be a valid array of college objects</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5">•</span>
                <span>Each college object should include name, location, and courses array</span>
              </li>
            </>
          )}
          {activeTab === 'csv' && (
            <>
              <li className="flex items-start">
                <span className="mr-1.5">•</span>
                <span>CSV must include headers in the first row</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5">•</span>
                <span>Required columns: name, location, website, ranking, etc.</span>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DataImporter;