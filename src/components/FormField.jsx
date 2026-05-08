function FormField({
  label,
  id,
  name,
  value,
  onChange,
  as = 'input',
  ...rest
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>

      {as === 'textarea' ? (
        <textarea id={id} name={name} value={value} onChange={onChange} {...rest} />
      ) : (
        <input id={id} name={name} type='text' value={value} onChange={onChange} {...rest} />
      )}
    </div>
  )
}

export default FormField