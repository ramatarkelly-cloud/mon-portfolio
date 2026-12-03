
export function Contact() {
    return (
      <section id="contact" className="bg-[#F4F6FB] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
              Restons en contact
            </p>
  
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#113596] md:text-4xl">
              Vous avez un projet ou une opportunité ?
            </h2>
  
            <p className="mb-10 leading-7 text-[#5B6477]">
              Je serais ravie d’échanger avec vous autour de vos projets en
              marketing, communication, développement commercial et gestion
              de projets digitaux.
            </p>
          </div>
  
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#113596]/10 bg-white p-8 text-center">
              <h3 className="mb-3 text-lg font-semibold text-[#113596]">
                Par e-mail
              </h3>
  
              <p className="mb-6 break-all text-[#5B6477]">
                ramatakelly4@gmail.com
              </p>
  
              <a
                href="mailto:ramatakelly4@gmail.com"
                className="inline-flex rounded-full bg-[#113596] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0B2875]"
              >
                Envoyer un e-mail
              </a>
            </div>
  
            <div className="rounded-2xl border border-[#113596]/10 bg-white p-8 text-center">
              <h3 className="mb-3 text-lg font-semibold text-[#113596]">
                Par téléphone / WhatsApp
              </h3>
  
              <p className="mb-6 text-[#5B6477]">
                +221 78 413 68 88
              </p>
  
              <a
                href="https://wa.me/221784136888"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#F76706] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#D95400]"
              >
                Me contacter sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }
  