import { useRef, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { prescriptionService } from '../services';
import './UploadPrescription.css';

export default function UploadPrescription() {
  const { user }  = useAuthStore();
  const [file, setFile]       = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId]     = useState('');
  const [form, setForm]       = useState({ name: user?.name || '', phone: user?.phone || '', notes: '' });
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true); setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('name', form.name);
      formData.append('phone', form.phone);
      formData.append('notes', form.notes);
      const data = await prescriptionService.upload(formData);
      setRefId(data.prescription._id.slice(-6).toUpperCase());
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rx-success">
        <div className="success-icon">&#10003;</div>
        <h2>Prescription Uploaded!</h2>
        <p>Our pharmacist will review your prescription and contact you within 30 minutes.</p>
        <p className="rx-ref">Reference ID: RX{refId}</p>
        <button className="upload-another-btn" onClick={() => { setSubmitted(false); setFile(null); setPreview(null); }}>
          Upload Another
        </button>
      </div>
    );
  }

  return (
    <div className="rx-page">
      <div className="rx-header">
        <h1>Upload Prescription</h1>
        <p>Upload your doctor&apos;s prescription and get medicines delivered at your doorstep</p>
      </div>

      <div className="rx-layout">
        <form className="rx-form" onSubmit={handleSubmit}>
          <div
            className={`drop-zone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => inputRef.current?.click()}
            role="button" tabIndex={0} aria-label="Upload prescription file"
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          >
            <input ref={inputRef} type="file" accept="image/*,.pdf" hidden onChange={(e) => handleFile(e.target.files[0])} />
            {preview
              ? <img src={preview} alt="Preview" className="rx-preview" />
              : (<><div className="upload-icon-art" /><p>{file ? file.name : 'Drag & drop or click to upload'}</p><span>JPG, PNG, PDF (max 5MB)</span></>)
            }
          </div>

          {file && (
            <div className="file-info">
              <span>&#128196; {file.name}</span>
              <button type="button" onClick={() => { setFile(null); setPreview(null); }} aria-label="Remove file">&#10005;</button>
            </div>
          )}

          {error && <div className="rx-error" role="alert">&#9888; {error}</div>}

          <div className="form-group">
            <label htmlFor="rx-name">Your Name</label>
            <input id="rx-name" type="text" placeholder="Patient name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label htmlFor="rx-phone">Phone Number</label>
            <input id="rx-phone" type="tel" placeholder="10-digit mobile number" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>
          <div className="form-group">
            <label htmlFor="rx-notes">Additional Notes (optional)</label>
            <textarea id="rx-notes" placeholder="Any specific instructions..." value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} />
          </div>

          <button type="submit" className="rx-submit-btn" disabled={!file || loading}>
            {loading ? 'Uploading...' : 'Submit Prescription'}
          </button>
        </form>

        <div className="rx-info">
          <h3>How it works</h3>
          <div className="rx-steps">
            {[
              { num: 1, title: 'Upload Prescription', desc: 'Take a clear photo or upload PDF' },
              { num: 2, title: 'Pharmacist Review',   desc: 'Our pharmacist reviews within 30 minutes' },
              { num: 3, title: 'Order Confirmation',  desc: 'We call you to confirm medicines and pricing' },
              { num: 4, title: 'Fast Delivery',       desc: 'Medicines delivered to your doorstep' },
            ].map((s) => (
              <div className="rx-step" key={s.num}>
                <span className="rx-step-num">{s.num}</span>
                <div><strong>{s.title}</strong><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="rx-note">
            <strong>&#9888; Important</strong>
            <p>Only valid prescriptions from registered medical practitioners are accepted.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
