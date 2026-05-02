import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Upload, Loader2, CheckCircle, AlertCircle, Leaf, X, Volume2, VolumeX } from 'lucide-react';

// ── Severity colour helper ──────────────────────────────────────────────────
const getSeverityBg = (severity) => {
  switch (severity?.toLowerCase()) {
    case 'low':    return 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/20';
    case 'medium': return 'bg-amber-400/15 text-amber-400 border border-amber-400/20';
    case 'high':   return 'bg-red-400/15 text-red-400 border border-red-400/20';
    default:       return 'bg-white/8 text-white/50 border border-white/10';
  }
};

// ── Voice assistant helpers ──────────────────────────────────────────────────
const SEVERITY_EN  = { none:'None', low:'Low', medium:'Medium', high:'High' };

const buildEnglishSpeech = (result) => {
  const sev = result.severity?.toLowerCase() || 'none';
  const parts = [
    `Your crop is ${result.crop}.`,
    result.disease === 'Healthy'
      ? 'Great news — the crop is healthy!'
      : `The detected disease is ${result.disease}.`,
    `Confidence is ${Math.round((result.confidence || 0) * 100)} percent.`,
    `Severity: ${SEVERITY_EN[sev] || result.severity}.`,
  ];
  if (result.disease !== 'Healthy') {
    if (Array.isArray(result.treatment)) {
      parts.push('Treatment suggestions: ' + result.treatment.join('. '));
    } else if (result.treatment) {
      parts.push('Treatment suggestions: ' + result.treatment);
    }
  }
  return parts.join(' ');
};

const LANG_CONFIGS = [
  { code: 'en', label: 'English',  bcp: 'en-IN', flag: '🇬🇧' },
  { code: 'te', label: 'తెలుగు',   bcp: 'te-IN', flag: '🌿' },
  { code: 'ta', label: 'தமிழ்',    bcp: 'ta-IN', flag: '🌾' },
];

// ── Voice Assistant Component ────────────────────────────────────────────────
const VoiceAssistant = ({ result }) => {
  const [speaking, setSpeaking] = useState(null); // lang code or null

  const speak = async (lang) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    if (speaking === lang) {
      setSpeaking(null);
      return;
    }

    setSpeaking(lang); // Set active immediately for UI feedback

    const enText = buildEnglishSpeech(result);
    let finalSpeech = enText;

    // Dynamically translate the entire English text to the target language
    if (lang !== 'en') {
      try {
        const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${lang}&dt=t&q=${encodeURIComponent(enText)}`);
        const data = await res.json();
        finalSpeech = data[0].map(x => x[0]).join('');
      } catch (err) {
        console.error("Translation error:", err);
      }
    }

    const utterance = new SpeechSynthesisUtterance(finalSpeech.replace(/([.?!])\s*(?=[A-Z])/g, "$1 ")); // add space after punctuation for clarity
    const bcp = LANG_CONFIGS.find(l => l.code === lang)?.bcp || 'en-IN';

    // Prioritize high-quality Premium or Google voices for clear pronunciation
    const voices = window.speechSynthesis.getVoices();
    const langVoices = voices.filter(v => v.lang.startsWith(bcp.split('-')[0]));
    
    let bestVoice = langVoices.find(v => v.name.includes('Google') || v.name.includes('Premium') || v.name.includes('Siri'));
    if (!bestVoice) bestVoice = langVoices[0]; // fallback to standard voice
    
    if (bestVoice) utterance.voice = bestVoice;
    
    utterance.lang = bcp;
    utterance.rate = 0.95; // Slower, clearer rate (0.88 can be too fast or muffled)
    utterance.pitch = 1.0;

    utterance.onstart = () => setSpeaking(lang);
    utterance.onend   = () => setSpeaking(null);
    utterance.onerror = () => setSpeaking(null);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      style={{ marginTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.1rem' }}
    >
      <p style={{
        color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif',
        fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em',
        textTransform: 'uppercase', marginBottom: '0.65rem',
        display: 'flex', alignItems: 'center', gap: '0.4rem',
      }}>
        <Volume2 size={11} /> Voice Assistant
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {LANG_CONFIGS.map(({ code, label, flag }) => {
          const isActive = speaking === code;
          return (
            <motion.button
              key={code}
              onClick={() => speak(code)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.4rem 0.85rem',
                border: isActive
                  ? '1px solid rgba(52,211,153,0.5)'
                  : '1px solid rgba(255,255,255,0.12)',
                borderRadius: 9999,
                background: isActive
                  ? 'rgba(52,211,153,0.12)'
                  : 'rgba(255,255,255,0.04)',
                color: isActive ? '#34d399' : 'rgba(255,255,255,0.5)',
                fontSize: '0.75rem', fontFamily: 'Barlow, sans-serif',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              <span>{flag}</span>
              {isActive
                ? <VolumeX size={12} />
                : <Volume2 size={12} />
              }
              <span>{label}</span>
              {isActive && (
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  style={{ width: 5, height: 5, borderRadius: '50%', background: '#34d399', display: 'inline-block' }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
      <p style={{
        color: 'rgba(255,255,255,0.18)', fontFamily: 'Barlow, sans-serif',
        fontSize: '0.65rem', marginTop: '0.5rem',
      }}>
        Click a language to hear the diagnosis read aloud
      </p>
    </motion.div>
  );
};

// ── Main Component ───────────────────────────────────────────────────────────
const UploadSection = () => {
  const [image, setImage]     = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState(null);
  const [errCode, setErrCode] = useState(null);   // 'BLURRY' | 'INVALID_IMAGE' | 'SERVER'
  const [dragging, setDrag]   = useState(false);
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImage(file); setResult(null); setError(null); setErrCode(null);
    const r = new FileReader();
    r.onloadend = () => setPreview(r.result);
    r.readAsDataURL(file);
  };

  const handleDrop = (e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); };
  const reset = () => {
    setPreview(null); setImage(null); setResult(null);
    setError(null); setErrCode(null);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true); setError(null); setErrCode(null); setResult(null);
    try {
      const fd = new FormData();
      fd.append('image', image);
      const res = await fetch('/predict', { method: 'POST', body: fd });
      const data = await res.json();

      if (!res.ok) {
        // Validation / server error
        setError(data.error || `Server error: ${res.status}`);
        setErrCode(data.code || 'SERVER');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Cannot reach backend. Make sure it is running on port 8000.');
      setErrCode('SERVER');
    } finally {
      setLoading(false);
    }
  };

  // Error icon + colour logic
  const errIcon = errCode === 'BLURRY'
    ? '📷'
    : errCode === 'INVALID_IMAGE'
    ? '🚫'
    : '⚠️';

  const errHint = errCode === 'BLURRY'
    ? 'Tip: Make sure the image is in focus and well-lit before uploading.'
    : errCode === 'INVALID_IMAGE'
    ? 'Tip: Only JPEG, PNG or WEBP image files are supported.'
    : null;

  return (
    <section id="upload" style={{ position: 'relative', padding: '7rem 1.5rem' }}>
      {/* Ambient glow */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)',
        }} />
      </div>

      {/* ── Centred wrapper ── */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '960px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ display: 'inline-flex', marginBottom: '1.25rem' }}
          >
            <span className="section-badge">Analyze</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-heading"
            style={{ textAlign: 'center', marginBottom: '0.875rem' }}
          >
            Upload. Analyze. Treat.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="section-body"
            style={{ textAlign: 'center', maxWidth: '26rem', margin: '0 auto' }}
          >
            Drop a crop photo and get an AI diagnosis — disease, confidence, and treatment in seconds.
          </motion.p>
        </div>

        {/* ── Two-panel grid ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

          {/* ── Left: Upload panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {/* Drop zone */}
            <div
              className={`liquid-glass rounded-2xl overflow-hidden cursor-pointer ${dragging ? 'ring-1 ring-emerald-400/40' : ''}`}
              style={{
                minHeight: 260,
                background: dragging ? 'rgba(34,197,94,0.04)' : undefined,
                transition: 'background 0.2s',
              }}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={handleDrop}
            >
              {preview ? (
                <div style={{ position: 'relative', minHeight: 260 }}>
                  <img src={preview} alt="Crop preview"
                    style={{ width: '100%', minHeight: 260, maxHeight: 320, objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
                  <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.7rem', fontFamily: 'Barlow, sans-serif', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>{image?.name}</p>
                    <button onClick={(e) => { e.stopPropagation(); reset(); }}
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '50%', width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', flexShrink: 0 }}>
                      <X size={12} />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '3.5rem 2rem', minHeight: 260 }}>
                  <div className="liquid-glass-strong" style={{
                    borderRadius: '50%', width: 52, height: 52,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: dragging ? '0 0 24px rgba(34,197,94,0.22)' : undefined,
                  }}>
                    <Upload size={20} style={{ color: dragging ? '#34d399' : 'rgba(255,255,255,0.35)' }} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Barlow, sans-serif', fontWeight: 500, fontSize: '0.875rem' }}>
                      {dragging ? 'Drop it here' : 'Drag & drop crop image'}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif', fontSize: '0.72rem', marginTop: '0.3rem' }}>
                      PNG, JPG, JPEG — up to 10 MB
                    </p>
                  </div>
                  <span style={{
                    border: '1px solid rgba(255,255,255,0.12)', borderRadius: 9999,
                    padding: '0.3rem 0.875rem', fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.4)', fontFamily: 'Barlow, sans-serif',
                  }}>Browse files</span>
                </div>
              )}
            </div>

            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }}
              onChange={(e) => handleFile(e.target.files[0])} />

            {/* Analyze button */}
            <motion.button
              onClick={handleAnalyze}
              disabled={!image || loading}
              whileHover={image && !loading ? { scale: 1.01 } : {}}
              whileTap={image && !loading ? { scale: 0.98 } : {}}
              className="btn-primary"
              style={{ width: '100%', marginTop: '0.875rem', padding: '0.75rem 1.5rem', fontSize: '0.85rem', justifyContent: 'center' }}
            >
              {loading
                ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /><span>Analyzing…</span></>
                : <><Leaf size={15} /><span>Analyze Crop</span><ArrowUpRight size={13} strokeWidth={2.5} /></>
              }
            </motion.button>
          </motion.div>

          {/* ── Right: Results panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.28 }}
            style={{ minHeight: 260 }}
          >
            <AnimatePresence mode="wait">

              {/* Loading */}
              {loading && (
                <motion.div key="loading"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="liquid-glass rounded-2xl"
                  style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="liquid-glass-strong" style={{ borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Loader2 size={15} className="animate-spin" style={{ color: 'rgba(255,255,255,0.45)' }} />
                    </div>
                    <div>
                      <p style={{ color: 'white', fontFamily: 'Barlow, sans-serif', fontWeight: 500, fontSize: '0.85rem' }}>Analyzing crop…</p>
                      <p style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Barlow, sans-serif', fontSize: '0.72rem', marginTop: 2 }}>Running AI diagnosis</p>
                    </div>
                  </div>
                  {[75, 55, 88, 45].map((w, i) => (
                    <div key={i} className="animate-pulse" style={{ height: 6, borderRadius: 4, background: 'rgba(255,255,255,0.06)', width: `${w}%` }} />
                  ))}
                </motion.div>
              )}

              {/* Validation / Server Error */}
              {error && !loading && (
                <motion.div key="error"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="liquid-glass rounded-2xl"
                  style={{ padding: '2rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div className="liquid-glass-strong" style={{ borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1.1rem' }}>
                      {errIcon}
                    </div>
                    <div>
                      <p style={{ color: 'white', fontFamily: 'Barlow, sans-serif', fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
                        {errCode === 'BLURRY'        ? 'Image Too Blurry'
                          : errCode === 'INVALID_IMAGE' ? 'Not a Valid Image File'
                          : 'Analysis Failed'}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Barlow, sans-serif', fontSize: '0.76rem', lineHeight: 1.6, marginBottom: errHint ? '0.75rem' : 0 }}>
                        {error}
                      </p>
                      {errHint && (
                        <p style={{
                          color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif',
                          fontSize: '0.7rem', lineHeight: 1.5,
                          borderTop: '1px solid rgba(255,255,255,0.06)',
                          paddingTop: '0.6rem',
                        }}>
                          {errHint}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Results */}
              {result && !loading && (
                <motion.div key="result"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="liquid-glass rounded-2xl"
                  style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  {/* Header row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="liquid-glass-strong" style={{ borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <CheckCircle size={15} style={{ color: '#34d399' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: 'white', fontFamily: 'Barlow, sans-serif', fontWeight: 500, fontSize: '0.85rem' }}>Analysis complete</p>
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif', fontSize: '0.7rem', marginTop: 2 }}>Results ready</p>
                    </div>
                    <span className={`${getSeverityBg(result.severity)}`} style={{ fontSize: '0.7rem', fontFamily: 'Barlow, sans-serif', fontWeight: 500, padding: '0.25rem 0.7rem', borderRadius: 9999, flexShrink: 0 }}>
                      {result.severity || 'Unknown'} Severity
                    </span>
                  </div>

                  {[
                    { label: 'Crop', value: result.crop || 'Unknown Crop' },
                    { label: 'Detected Disease', value: result.disease || 'Healthy' },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.06 }}>
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{item.label}</p>
                      <p style={{ color: 'white', fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1 }}>{item.value}</p>
                    </motion.div>
                  ))}

                  {/* Confidence bar */}
                  <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Confidence</p>
                      <p style={{ color: 'white', fontFamily: 'Barlow, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>
                        {result.confidence != null ? `${Math.round(result.confidence * 100)}%` : 'N/A'}
                      </p>
                    </div>
                    <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      <motion.div
                        style={{ height: '100%', borderRadius: 4, background: 'linear-gradient(90deg,#34d399,#6ee7b7)' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.round((result.confidence || 0) * 100)}%` }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>

                  {/* Treatment */}
                  {result.treatment && (
                    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.28 }}>
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Barlow, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Treatment</p>
                      {Array.isArray(result.treatment) ? (
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                          {result.treatment.map((tip, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Barlow, sans-serif' }}>
                              <span style={{ color: '#34d399', flexShrink: 0, marginTop: 1 }}>›</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Barlow, sans-serif', lineHeight: 1.6 }}>{result.treatment}</p>
                      )}
                    </motion.div>
                  )}

                  {/* 🔊 Voice Assistant */}
                  <VoiceAssistant result={result} />
                </motion.div>
              )}

              {/* Placeholder */}
              {!loading && !result && !error && (
                <motion.div key="placeholder"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="liquid-glass rounded-2xl"
                  style={{ minHeight: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}
                >
                  <div className="liquid-glass-strong" style={{ borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Leaf size={18} style={{ color: 'rgba(255,255,255,0.18)' }} />
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.22)', fontFamily: 'Barlow, sans-serif', fontSize: '0.8rem' }}>
                    Upload an image to see AI results
                  </p>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UploadSection;
