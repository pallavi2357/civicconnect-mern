import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { issueApi } from '../api/endpoints';
import { toast } from '../components/Toaster.jsx';

const FALLBACK = ['Pothole', 'Garbage', 'Streetlight', 'Water Leakage', 'Damaged Road', 'Drainage', 'Other'];

export default function Report() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(FALLBACK);
  const [form, setForm] = useState({ title: '', description: '', category: '', locationText: '' });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    issueApi.categories().then((d) => setCategories(d.categories)).catch(() => {});
  }, []);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onFile = (e) => {
    const f = e.target.files?.[0];
    setPhoto(f || null);
    setPreview(f ? URL.createObjectURL(f) : '');
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return toast('Geolocation not supported', 'error');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setForm((f) => ({ ...f, locationText: `Lat ${latitude.toFixed(5)}, Lng ${longitude.toFixed(5)}` }));
      },
      () => toast('Could not get your location', 'error')
    );
  };

  const validate = () => {
    const e = {};
    if (form.title.trim().length < 4) e.title = 'A short, clear title please';
    if (form.description.trim().length < 10) e.description = 'Describe the problem (min 10 chars)';
    if (!form.category) e.category = 'Choose a category';
    if (form.locationText.trim().length < 3) e.locationText = 'Tell us where this is';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      const { issue } = await issueApi.create(fd);
      toast('Reported. Thank you!', 'success');
      navigate(`/issues/${issue._id}`);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page__title">Report a new issue</h1>
      <p className="page__sub">Be specific. Authorities act faster on clear reports.</p>

      <form className="card form" onSubmit={submit} noValidate>
        <Field label="Title" error={errors.title}>
          <input name="title" value={form.title} onChange={onChange} placeholder="e.g. Large pothole near city library" />
        </Field>

        <Field label="Category" error={errors.category}>
          <select name="category" value={form.category} onChange={onChange}>
            <option value="">— Select —</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Description" error={errors.description}>
          <textarea name="description" rows="5" value={form.description} onChange={onChange}
            placeholder="What's wrong? How bad is it? Any safety concerns?" />
        </Field>

        <Field label="Location" error={errors.locationText} hint="Street + landmark, or use your GPS">
          <div className="row">
            <input name="locationText" value={form.locationText} onChange={onChange} placeholder="e.g. 5th Ave, opposite the bus stop" />
            <button type="button" className="btn btn--ghost" onClick={useMyLocation}>Use my location</button>
          </div>
        </Field>

        <Field label="Photo (optional)">
          <input type="file" accept="image/*" onChange={onFile} />
          {preview && <img src={preview} alt="preview" className="form__preview" />}
        </Field>

        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? 'Submitting…' : 'Submit report'}
        </button>
      </form>
    </div>
  );
}
