import { useState } from 'react'
import './UserForm.css'

const INITIAL = {
  firstName: '', lastName: '', email: '',
  phone: '', dob: '', gender: '', address: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[\+\d][\d\s\-\(\)]{7,14}$/

export default function UserForm() {
  const [fields,   setFields]   = useState(INITIAL)
  const [errors,   setErrors]   = useState({})
  const [success,  setSuccess]  = useState(false)

  function onChange(e) {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    // clear error as user types
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!fields.firstName.trim())        errs.firstName = 'First name is required'
    if (!fields.lastName.trim())         errs.lastName  = 'Last name is required'
    if (!fields.email.trim())            errs.email     = 'Email is required'
    else if (!EMAIL_RE.test(fields.email)) errs.email   = 'Enter a valid email (e.g. user@domain.com)'
    if (!fields.phone.trim())            errs.phone     = 'Phone number is required'
    else if (!PHONE_RE.test(fields.phone)) errs.phone   = 'Enter a valid phone number'
    if (!fields.dob)                     errs.dob       = 'Date of birth is required'
    if (!fields.gender)                  errs.gender    = 'Please select a gender'
    if (!fields.address.trim())          errs.address   = 'Address is required'
    return errs
  }

  function onSubmit() {
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSuccess(true)
  }

  function onReset() {
    setFields(INITIAL)
    setErrors({})
    setSuccess(false)
  }

  if (success) {
    return (
      <div className="form-card">
        <div className="success-box">
          <div className="success-icon">✓</div>
          <h2>Submitted Successfully!</h2>
          <p>Hello <strong>{fields.firstName} {fields.lastName}</strong>, your information has been recorded.</p>
          <button className="btn-primary" onClick={onReset}>Submit Another Response</button>
        </div>
      </div>
    )
  }

  function fieldClass(name) {
    if (errors[name]) return 'field error'
    if (fields[name]) return 'field ok'
    return 'field'
  }

  return (
    <div className="form-card">
      <h2 className="form-title">Personal Information</h2>
      <p className="form-subtitle">Fill in all fields and click Submit.</p>

      <div className="form-row">
        <div className={fieldClass('firstName')}>
          <label>First Name</label>
          <input name="firstName" value={fields.firstName} onChange={onChange} placeholder="John" />
          {errors.firstName && <span className="err">{errors.firstName}</span>}
        </div>
        <div className={fieldClass('lastName')}>
          <label>Last Name</label>
          <input name="lastName" value={fields.lastName} onChange={onChange} placeholder="Doe" />
          {errors.lastName && <span className="err">{errors.lastName}</span>}
        </div>
      </div>

      <div className={fieldClass('email')}>
        <label>Email Address</label>
        <input name="email" type="email" value={fields.email} onChange={onChange} placeholder="john@example.com" />
        {errors.email && <span className="err">{errors.email}</span>}
      </div>

      <div className={fieldClass('phone')}>
        <label>Phone Number</label>
        <input name="phone" type="tel" value={fields.phone} onChange={onChange} placeholder="+91 98765 43210" />
        {errors.phone && <span className="err">{errors.phone}</span>}
      </div>

      <div className="form-row">
        <div className={fieldClass('dob')}>
          <label>Date of Birth</label>
          <input name="dob" type="date" value={fields.dob} onChange={onChange} />
          {errors.dob && <span className="err">{errors.dob}</span>}
        </div>
        <div className={fieldClass('gender')}>
          <label>Gender</label>
          <select name="gender" value={fields.gender} onChange={onChange}>
            <option value="">Select…</option>
            <option>Male</option>
            <option>Female</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
          {errors.gender && <span className="err">{errors.gender}</span>}
        </div>
      </div>

      <div className={fieldClass('address')}>
        <label>Address</label>
        <textarea name="address" value={fields.address} onChange={onChange} rows={3} placeholder="123 Main Street, City, State" />
        {errors.address && <span className="err">{errors.address}</span>}
      </div>

      <button className="btn-primary submit-full" onClick={onSubmit}>Submit</button>
    </div>
  )
}
