export default function Contact() {
    return (
    <>
    <h1 className="text-3xl font-semibold">Contact</h1>
    <form
    className="mt-6 grid gap-3 max-w-md"
    action="mailto:you@example.com"
    method="post"
    encType="text/plain"
    >
    <input
    className="border rounded-lg p-2"
    name="name"
    placeholder="Your name"
    required
    />
    <input
    className="border rounded-lg p-2"
    name="email"
    type="email"
    placeholder="Your email"
    required
    />
    <textarea
    className="border rounded-lg p-2 min-h-32"
    name="message"
    placeholder="Your message"
    required
    />
    <button className="border rounded-lg p-2 hover:bg-black/5" type="submit">
    Send
    </button>
    </form>
    <p className="opacity-70 text-sm mt-2">
    Prefer email? <a className="underline" href="mailto:you@example.com">you@example.com</a>
    </p>
    </>
    );
    }