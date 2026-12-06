import Image from 'next/image';
import { certifications } from '@/constants/certifications';
import { formatDate } from '@/lib/utils';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Certifications</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {certifications.map((cert) => (
          <article
            key={cert.name}
            className="rounded-xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3"
          >
            {cert.image && (
              <Image src={cert.image} alt={`${cert.name} badge`} width={80} height={80} />
            )}
            <h3 className="font-semibold">{cert.name}</h3>
            <p className="text-sm text-gray-400">{cert.issuer}</p>
            <p className="text-xs text-gray-500">
              {cert.status === 'in-progress'
                ? 'In progress'
                : `Earned ${formatDate(cert.earned)}`}
              {cert.expires && ` · Expires ${formatDate(cert.expires)}`}
            </p>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#b49bff] hover:underline mt-auto"
              >
                Verify credential →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}