import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import React from 'react'
import './Home.css'

const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Enter valid 10-digit phone number')
    .required('Phone number is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  age: Yup.number()
    .typeError('Age must be a number')
    .min(1, 'Age must be at least 1')
    .max(120, 'Enter valid age')
    .required('Age is required')
})

const Home = () => {
  return (
    <div className="home-container">
      <Formik
        initialValues={{
          name: '',
          phone: '',
          email: '',
          age: ''
        }}
        validationSchema={validationSchema}
        validateOnMount   /* 🔑 important */
        onSubmit={(values) => {
          console.log(values)
        }}
      >
        {({ isValid, dirty }) => (
          <Form className="form-container">
                 <img className='logoform' src='https://storage.googleapis.com/gd-prod/images/a910d418-7123-4bc4-aa3b-ef7e25e74ae6.60c498c559810aa0.webp'/>
            <div className="form-group">
              <Field name="name" placeholder=" " />
              <label>Name</label>
              <ErrorMessage name="name" component="div" className="error-text" />
            </div>

            <div className="form-group">
              <Field name="phone" placeholder=" " />
              <label>Phone</label>
              <ErrorMessage name="phone" component="div" className="error-text" />
            </div>

            <div className="form-group">
              <Field name="email" type="email" placeholder=" " />
              <label>Email</label>
              <ErrorMessage name="email" component="div" className="error-text" />
            </div>

            <div className="form-group">
              <Field name="age" type="number" placeholder=" " />
              <label>Age</label>
              <ErrorMessage name="age" component="div" className="error-text" />
            </div>

            {/* ✅ Disable logic */}
            <button
              type="submit"
              className="submit-btn"
              disabled={!(isValid && dirty)}
            >
              Submit
            </button>

          </Form>
        )}
      </Formik>
    </div>
  )
}

export default Home