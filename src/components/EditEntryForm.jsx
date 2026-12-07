import { useFormik } from 'formik';
import * as Yup from 'yup';
import { STATUSES } from '../stores/watchlistStore';

export default function EditEntryForm({ item, onSave, onCancel }) {
  const schema = Yup.object({
    status: Yup.string().oneOf(STATUSES).required('Pick a status'),
    episodesWatched: Yup.number()
      .typeError('Must be a number')
      .integer('Whole numbers only')
      .min(0, 'Cannot be negative')
      .max(item.totalEpisodes, `This show only has ${item.totalEpisodes} episodes`)
      .required('Required'),
    rating: Yup.number()
      .transform((value, original) => (original === '' ? undefined : value))
      .typeError('Must be a number')
      .min(1, 'Minimum is 1')
      .max(10, 'Maximum is 10'),
    notes: Yup.string().max(200, 'Keep it under 200 characters'),
  });

  const formik = useFormik({
    initialValues: {
      status: item.status,
      episodesWatched: item.episodesWatched,
      rating: item.rating,
      notes: item.notes,
    },
    validationSchema: schema,
    onSubmit: (values) => onSave(values),
  });

  const fieldClass = (name, base = 'form-control') =>
    `${base} ${formik.touched[name] && formik.errors[name] ? 'is-invalid' : ''}`;

  return (
    <div className="card mb-3 shadow-sm border-primary">
      <div className="card-body">
        <h5 className="card-title">Editing: {item.name}</h5>

        <form onSubmit={formik.handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Status</label>
              <select
                name="status"
                className={fieldClass('status', 'form-select')}
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <div className="invalid-feedback">{formik.errors.status}</div>
            </div>

            <div className="col-md-4">
              <label className="form-label">Episodes watched (of {item.totalEpisodes})</label>
              <input
                type="number"
                name="episodesWatched"
                className={fieldClass('episodesWatched')}
                value={formik.values.episodesWatched}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <div className="invalid-feedback">{formik.errors.episodesWatched}</div>
            </div>

            <div className="col-md-4">
              <label className="form-label">My rating (1–10)</label>
              <input
                type="number"
                name="rating"
                className={fieldClass('rating')}
                value={formik.values.rating}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <div className="invalid-feedback">{formik.errors.rating}</div>
            </div>

            <div className="col-12">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                rows="2"
                className={fieldClass('notes')}
                value={formik.values.notes}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              <div className="invalid-feedback">{formik.errors.notes}</div>
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-primary me-2">Save</button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}