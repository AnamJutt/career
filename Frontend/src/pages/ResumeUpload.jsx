import React from "react";
import { useState } from "react";

import axios from "axios";


const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);


  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Handle drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // Upload resume to server
  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select or drop a file first!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const token = localStorage.getItem("token"); 
      const res = await axios.post("http://localhost:4000/api/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      setMessage(res.data.message || "Resume uploaded successfully!");
      setFile(null);
    } catch (err) {
      console.error(err);
      setMessage("Failed to upload resume. Please try again.");
    }

    setLoading(false);
  };



  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
      {/* Stepper */}
      <div className="flex items-center justify-center mb-10">
        {/* Step 1 */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white font-bold shadow">
            1
          </div>
          <p className="mt-2 text-sm font-medium text-gray-700">Upload Resume</p>
        </div>

        {/* Line */}
        <div className="w-20 h-0.5 bg-gray-300 mx-3"></div>

        {/* Step 2 */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold">
            2
          </div>
          <p className="mt-2 text-sm font-medium text-gray-700">Check ATS Score</p>
        </div>

        {/* Line */}
        <div className="w-20 h-0.5 bg-gray-300 mx-3"></div>

        {/* Step 3 */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold">
            3
          </div>
          <p className="mt-2 text-sm font-medium text-gray-700">View Results</p>
        </div>
      </div>

      {/* Upload Box */}
<div className="border-2 border-dashed border-blue-400 w-full max-w-3xl rounded-md bg-gray-50 shadow-md">
  <div className="bg-gray-100 border-b border-blue-400 px-6 py-3 text-gray-700 font-semibold text-sm">
    UPLOAD YOUR RESUME
  </div>

  <div className="flex flex-col items-center justify-center py-12 px-6">
    {/* Drag-and-drop area */}
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full max-w-lg p-10 border-2 border-dashed rounded-lg transition-colors duration-200 text-center ${
        dragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"
      }`}
    >
      <p className="text-gray-700 font-medium mb-2">
        {file ? `Selected file: ${file.name}` : "Drag & drop your resume here"}
      </p>
      <p className="text-gray-500 text-sm mb-6">
        or choose a file and upload
      </p>

      {/* Buttons in a row */}
      <div className="flex items-center gap-4 justify-center">
        {/* Choose File */}
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="cursor-pointer inline-block px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
        >
          Choose File
        </label>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md font-medium shadow-sm disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>

    {/* Message */}
    {message && (
      <p className="mt-4 text-center text-gray-700 font-medium">{message}</p>
    )}

    <p className="mt-3 text-sm text-gray-500">Accepted formats: .pdf, .doc, .docx</p>
  </div>
</div>


      {/* Upload Box */}
      {/* <div className="border-2 border-dashed border-blue-400 w-full max-w-3xl rounded-md bg-gray-50 shadow-md">
        <div className="bg-gray-100 border-b border-blue-400 px-6 py-3 text-gray-700 font-semibold text-sm">
          UPLOAD YOUR RESUME
        </div>
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Upload your resume to get started
          </h2>
          <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {message && <p className="mt-4 text-gray-700">{message}</p>}

          <p className="mt-3 text-sm text-gray-500">as .pdf or .docx file</p>
        </div>
      </div> */}
    </div>
  );
};

export default ResumeUpload;