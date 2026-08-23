export default function Contact() {
  return (
    <section id="contact" className="section-surface border-t border-[var(--border)] pb-24 pt-8">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="card-elevated overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--navy-brand)_6%,var(--brand-bg))] p-8 lg:border-b-0 lg:border-r lg:p-10">
              <p className="section-label mb-3">Contact</p>
              <h2 className="section-title text-3xl">Start a conversation</h2>
              <p className="section-body mt-4 text-[14px]">
                Initial consultations are confidential and without obligation.
                Tell us about your goals and we will respond promptly.
              </p>
              <div className="mt-8 space-y-3 text-[13px]">
                <p>
                  <span className="font-semibold text-[var(--navy-brand)]">David Cano</span>
                  {" · "}
                  <a href="tel:7262054385" className="font-medium text-[var(--gold-600)] hover:underline">
                    726-205-4385
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:j.david.cm@outlook.com"
                    className="font-medium text-[var(--navy-brand)] hover:text-[var(--gold-600)] hover:underline"
                  >
                    j.david.cm@outlook.com
                  </a>
                </p>
              </div>
            </div>

            <div className="p-8 lg:p-10">
              <form
                className="space-y-4"
                action="mailto:j.david.cm@outlook.com"
                method="post"
                encType="text/plain"
              >
                <div>
                  <label htmlFor="name" className="field-label">
                    Full name
                  </label>
                  <input id="name" name="name" type="text" required className="field-input" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className="field-input" placeholder="you@company.com" />
                </div>
                <div>
                  <label htmlFor="message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="field-input resize-none"
                    placeholder="Tell us about your goals..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full rounded-sm py-3.5 text-[13px] font-bold uppercase tracking-wide">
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
