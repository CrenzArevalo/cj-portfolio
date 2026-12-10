import Button from '../components/common/Button.jsx';
export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-xl place-items-center px-5 text-center">
      <div>
        <h1 className="text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted">That page doesn't exist or has moved.</p>
        <Button to="/" className="mt-8">Back to home</Button>
      </div>
    </section>
  );
}
