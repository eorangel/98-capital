export default function Contact() {
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="card-glass overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-[var(--border)] bg-surface-muted/30 p-10 lg:border-b-0 lg:border-r lg:p-14">
              <p className="section-label mb-4">Contact</p>
              <h2 className="font-serif text-4xl font-semibold text-navy-deep">
                Let&apos;s discuss your financial goals.
              </h2>
              <p className="mt-5 leading-relaxed text-text-secondary">
                Whether you&apos;re looking to deploy capital, optimize cash reserves, or
                build a long-term wealth strategy, our team is ready to listen. Initial
                consultations are confidential and without obligation.
              </p>
              <div className="mt-10 space-y-4">
                <p className="text-sm text-text-secondary">
                  <span className="font-semibold text-navy-deep">Primary market:</span>{" "}
                  Texas — small business owners & entrepreneurs
                </p>
                <p className="text-sm text-text-secondary">
                  <span className="font-semibold text-navy-deep">Reach David directly:</span>{" "}
                  <a href="tel:7262054385" className="text-gold-600 hover:underline">
                    726-205-4385
                  </a>
                </p>
                <p className="text-sm text-text-secondary">
                  <span className="font-semibold text-navy-deep">Email:</span>{" "}
                  <a
                    href="mailto:j.david.cm@outlook.com"
                    className="text-gold-600 hover:underline"
                  >
                    j.david.cm@outlook.com
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-surface-elevated p-10 lg:p-14">
              <form
                className="space-y-5"
                action="mailto:j.david.cm@outlook.com"
                method="post"
                encType="text/plain"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-surface-base px-4 py-3 text-sm text-navy-deep outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-surface-base px-4 py-3 text-sm text-navy-deep outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-surface-base px-4 py-3 text-sm text-navy-deep outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                    placeholder="Tell us about your goals..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full rounded-full py-4 text-sm font-semibold tracking-wide"
                >
                  Send inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
