import React from 'react'
import { useFormikContext } from 'formik'
import { isEmpty } from 'lodash-es'

function FormErrors() {
  const { errors } = useFormikContext()

  if (isEmpty(errors)) return null

  return (
    <ul className="error-messages">
      {Object.entries(errors).map(([key, messages]) => {
        const messageArray = Array.isArray(messages) ? messages : [messages]
        return messageArray.map((message) => (
          <li key={`${key} ${message}`}>
            {key} {message}
          </li>
        ))
      })}
    </ul>
  )
}

export default FormErrors
