import { CheckCircle2, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { pillarById } from '../../content/pillars';
import { areasOfInterest } from '../../content/taxonomy';
import { submitContact } from '../../services/formsService';
import { validateContact } from '../../utils/validation';
import Button from '../common/Button';
import Field, { Input, Select, Textarea } from './Field';

const FIELD_ORDER = ['fullName', 'email', 'company', 'areaOfInterest', 'service', 'description'];
const FIELD_LABELS = {
  fullName: 'Full name',
  email: 'Email',
  company: 'Company / organisation',
  areaOfInterest: 'Area of interest',
  service: 'Service required',
  description: 'Project description',
};

const emptyValues = (areaOfInterest = '') => ({
  fullName: '',
  email: '',
  company: '',
  areaOfInterest,
  service: '',
  description: '',
});

function servicesFor(area) {
  const pillar = pillarById[area];
  if (!pillar) return [];
  return pillar.serviceGroups.map((group) => ({ label: group.title, items: group.items }));
}

export default function ContactForm({ initialArea = '' }) {
  const validInitial = areasOfInterest.some((a) => a.value === initialArea) ? initialArea : '';
  const [values, setValues] = useState(() => emptyValues(validInitial));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');
  const summaryRef = useRef(null);
  const successRef = useRef(null);

  const serviceGroups = useMemo(() => servicesFor(values.areaOfInterest), [values.areaOfInterest]);

  const update = (name) => (event) => {
    const next = { ...values, [name]: event.target.value };
    if (name === 'areaOfInterest') next.service = '';
    setValues(next);
    if (touched[name]) setErrors(validateContact(next));
  };

  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateContact(values));
  };

  const visibleErrors = status === 'invalid' || status === 'error'
    ? errors
    : Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key]));

  const onSubmit = async (event) => {
    event.preventDefault();
    const clientErrors = validateContact(values);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    setErrors(clientErrors);

    if (Object.keys(clientErrors).length > 0) {
      setStatus('invalid');
      setServerMessage('');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus('loading');
    setServerMessage('');
    try {
      const res = await submitContact(values);
      setStatus('success');
      setServerMessage(res.message);
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (err) {
      setErrors(err.fields ?? {});
      setStatus('error');
      setServerMessage(err.message);
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  };

  const reset = () => {
    setValues(emptyValues());
    setErrors({});
    setTouched({});
    setStatus('idle');
    setServerMessage('');
  };

  const errorEntries = FIELD_ORDER.filter((f) => visibleErrors[f]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'success' ? (
        <motion.div
          key="success"
          ref={successRef}
          tabIndex={-1}
          role="status"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-lg border border-line bg-surface p-8 focus:outline-none md:p-10"
        >
          <CheckCircle2 aria-hidden="true" className="size-8 text-success" />
          <h2 className="mt-5 text-h3">Message sent</h2>
          <p className="mt-3 max-w-md text-muted">
            {serverMessage} We read every enquiry and will reply to {values.email} as soon as we can.
          </p>
          <Button variant="secondary" className="mt-8" onClick={reset}>
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          className="space-y-7"
        >
          {(errorEntries.length > 0 || status === 'error') && (status === 'invalid' || status === 'error') && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-lg border border-danger/50 bg-danger/5 p-5 focus:outline-none focus-visible:outline-2 focus-visible:outline-danger"
            >
              <p className="font-medium">
                {status === 'error' && errorEntries.length === 0
                  ? 'Your message wasn’t sent.'
                  : 'Check these fields before sending:'}
              </p>
              {status === 'error' && errorEntries.length === 0 && (
                <p className="mt-1 text-sm text-muted">{serverMessage} Your answers are still here.</p>
              )}
              {errorEntries.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm">
                  {errorEntries.map((field) => (
                    <li key={field}>
                      <a href={`#${field}`} className="text-danger underline underline-offset-4">
                        {FIELD_LABELS[field]}: {visibleErrors[field]}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="grid gap-7 sm:grid-cols-2">
            <Field id="fullName" label="Full name" required error={visibleErrors.fullName}>
              {(props) => (
                <Input {...props} autoComplete="name" value={values.fullName} onChange={update('fullName')} onBlur={blur('fullName')} />
              )}
            </Field>
            <Field id="email" label="Email" required error={visibleErrors.email}>
              {(props) => (
                <Input
                  {...props}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={update('email')}
                  onBlur={blur('email')}
                />
              )}
            </Field>
          </div>

          <Field id="company" label="Company / organisation" error={visibleErrors.company}>
            {(props) => (
              <Input {...props} autoComplete="organization" value={values.company} onChange={update('company')} onBlur={blur('company')} />
            )}
          </Field>

          <div className="grid gap-7 sm:grid-cols-2">
            <Field id="areaOfInterest" label="Area of interest" required error={visibleErrors.areaOfInterest}>
              {(props) => (
                <Select {...props} value={values.areaOfInterest} onChange={update('areaOfInterest')} onBlur={blur('areaOfInterest')}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {areasOfInterest.map((area) => (
                    <option key={area.value} value={area.value}>
                      {area.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            <Field
              id="service"
              label="Service required"
              hint={serviceGroups.length === 0 ? 'Pick an area of interest first, or skip this.' : undefined}
              error={visibleErrors.service}
            >
              {(props) => (
                <Select {...props} value={values.service} onChange={update('service')} disabled={serviceGroups.length === 0}>
                  <option value="">Not sure yet</option>
                  {serviceGroups.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.items.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </Select>
              )}
            </Field>
          </div>

          <Field
            id="description"
            label="Project description"
            required
            hint="What are you trying to do, and where are you stuck? A few sentences is plenty."
            error={visibleErrors.description}
          >
            {(props) => (
              <Textarea {...props} value={values.description} onChange={update('description')} onBlur={blur('description')} maxLength={4000} />
            )}
          </Field>

          <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-subtle">We only use these details to reply to you.</p>
            <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
              {status === 'loading' && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
              {status === 'loading' ? 'Sending message' : 'Send message'}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
