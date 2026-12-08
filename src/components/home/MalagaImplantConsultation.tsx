import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';

const clinics = [
  { name: 'Bocaboca Ayala', address: 'Calle Ayala, 80', postal: '29002 Málaga' },
  { name: 'Bocaboca Martínez Maldonado', address: 'Calle Martínez Maldonado, 65', postal: '29007 Málaga' },
  { name: 'Bocaboca Velázquez', address: 'Avenida de Velázquez, 73', postal: '29004 Málaga' },
];

const MalagaImplantConsultation = () => (
  <section className="section-padding bg-background" aria-labelledby="implantes-malaga-consulta">
    <div className="container-wide">
      <div className="max-w-3xl mb-10">
        <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
          Implantología en Málaga capital
        </span>
        <h2 id="implantes-malaga-consulta" className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-5">
          ¿Dónde pedir una valoración de implantes dentales en Málaga?
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Bocaboca dispone de tres clínicas en Málaga capital. En una consulta de valoración
          se revisan la salud de las encías, el hueso disponible y las opciones de rehabilitación
          para estudiar si los implantes son adecuados en cada caso. El plan de tratamiento y
          el presupuesto dependen del diagnóstico individual.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {clinics.map((clinic) => (
          <article key={clinic.name} className="bg-card border border-border rounded-2xl p-6">
            <MapPin className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-foreground mb-2">{clinic.name}</h3>
            <p className="text-muted-foreground">{clinic.address}</p>
            <p className="text-muted-foreground mb-5">{clinic.postal}</p>
            <Link to="/contacto" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              Consultar ubicación y pedir cita <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <div className="bg-muted rounded-2xl p-6 md:p-8">
        <h3 className="font-display text-2xl font-bold text-foreground mb-3">¿Cuánto cuesta un implante dental?</h3>
        <p className="text-muted-foreground mb-5">
          El presupuesto varía según el número de dientes que haya que reponer, el tipo de prótesis,
          el estado del hueso y las pruebas necesarias. Evitamos dar un precio cerrado sin valorar
          primero el caso. Puedes consultar los factores del coste y las fases del tratamiento en
          nuestra guía de implantes dentales.
        </p>
        <div className="flex flex-wrap gap-5">
          <Link to="/implantes-dentales#precio" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            Consultar los factores del precio <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a href="tel:+34951178110" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar al 951 178 110
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default MalagaImplantConsultation;
