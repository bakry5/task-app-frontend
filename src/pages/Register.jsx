import { Link, useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import toast from 'react-hot-toast';
import { signup } from '../api/auth';
import { registerSchema } from '../utils/validationSchemas';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { saveUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const res = await signup(values);
      saveUser(res.data.data);
      toast.success('Account created');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-primary p-10 text-white lg:flex">
        <span className="font-display text-3xl font-semibold">bakry</span>
        <div>
          <p className="font-display text-4xl leading-tight">
            Start your
            <br /> own record.
          </p>
          <p className="mt-4 max-w-sm text-sm text-white/70">
            One place for every task, tagged by status and priority.
          </p>
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-white/50">est. task register</span>
      </div>

      <div className="flex flex-1 items-center justify-center bg-canvas px-6 py-12">
        <div className="w-full max-w-sm">
          <span className="font-display text-2xl font-semibold text-ink lg:hidden">bakry</span>
          <h1 className="mt-6 font-display text-2xl font-semibold text-ink">Create your account</h1>
          <p className="mt-1 text-sm text-muted">It only takes a moment.</p>

          <Formik
            initialValues={{ name: '', email: '', password: '' }}
            validationSchema={registerSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">Name</label>
                  <Field
                    name="name"
                    className="w-full rounded-md border border-ink/15 bg-panel px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                    placeholder="Your name"
                  />
                  <ErrorMessage name="name" component="p" className="mt-1 text-xs text-high" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">Email</label>
                  <Field
                    name="email"
                    type="email"
                    className="w-full rounded-md border border-ink/15 bg-panel px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                    placeholder="you@example.com"
                  />
                  <ErrorMessage name="email" component="p" className="mt-1 text-xs text-high" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">
                    Password
                  </label>
                  <Field
                    name="password"
                    type="password"
                    className="w-full rounded-md border border-ink/15 bg-panel px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                    placeholder="At least 6 characters"
                  />
                  <ErrorMessage name="password" component="p" className="mt-1 text-xs text-high" />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
                >
                  Create account
                </button>
              </Form>
            )}
          </Formik>

          <p className="mt-6 text-sm text-muted">
            Already registered?{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
