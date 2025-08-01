import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, MapPin, CheckCircle, ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceCard from "@/components/ServiceCard";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import {
  getServiceBySlug,
  getRelatedServices,
  services,
} from "@/data/services";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Serviço não encontrado",
    };
  }

  return {
    title: `${service.title} - Dra. Mariana Dalmolin`,
    description: service.description,
    openGraph: {
      title: `${service.title} - Dra. Mariana Dalmolin`,
      description: service.description,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, service.category, 2);

  return (
    <div className="min-h-screen bg-gradient-elegant">
      <Nav currentPage="servicos" />

      {/* Breadcrumb */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <span>/</span>
            <Link
              href="/#servicos"
              className="hover:text-primary transition-colors"
            >
              Serviços
            </Link>
            <span>/</span>
            <span className="text-foreground">{service.title}</span>
          </div>
        </div>
      </section>

      {/* Service Header */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight text-shadow-elegant">
              {service.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <WhatsAppButton
                messageType="service"
                customMessage={`Olá, Dra. Mariana! Gostaria de saber mais sobre ${service.title} e agendar uma consulta.`}
                className="text-lg px-8 py-4"
              >
                Agendar Consulta
              </WhatsAppButton>
              <WhatsAppButton
                variant="outline"
                messageType="info"
                customMessage={`Olá, Dra. Mariana! Gostaria de receber mais informações sobre ${service.title}.`}
                className="text-lg px-8 py-4"
              >
                Mais Informações
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Service Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-12">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6 text-shadow-elegant">
                  Sobre o Tratamento
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                  {service.detailedDescription.split("\n").map(
                    (paragraph, index) =>
                      paragraph.trim() && (
                        <p key={index} className="mb-4">
                          {paragraph.trim()}
                        </p>
                      )
                  )}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-12">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6 text-shadow-elegant">
                  Benefícios do Tratamento
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="mb-12">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6 text-shadow-elegant">
                  Como Funciona o Processo
                </h2>
                <div className="space-y-6">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-white font-bold text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Service Info */}
                <div className="bg-gradient-warm p-6 rounded-xl shadow-elegant">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                    Informações do Serviço
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-primary mr-3" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Duração
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {service.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-primary mr-3" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Local
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {service.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-primary/20">
                    <h4 className="text-sm font-medium text-foreground mb-2">
                      Inclui:
                    </h4>
                    <ul className="space-y-1">
                      {service.includes.map((item, index) => (
                        <li
                          key={index}
                          className="text-sm text-muted-foreground flex items-start"
                        >
                          <span className="w-1 h-1 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Schedule Appointment */}
                <div className="bg-primary text-white p-6 rounded-xl shadow-elegant">
                  <h3 className="font-serif text-xl font-bold mb-4">
                    Agende Sua Consulta
                  </h3>
                  <p className="text-primary-50 mb-4 text-sm">
                    Será um prazer em atendê-lo. Receba orientação especializada
                    em dermatologia.
                  </p>
                  <WhatsAppButton
                    messageType="consultation"
                    customMessage={`Olá, Dra. Mariana! Gostaria de agendar ${service.title}.`}
                    variant="outline"
                    className="w-full justify-center py-3 text-sm border-white text-white hover:bg-white hover:text-primary"
                  >
                    Agendar Agora
                  </WhatsAppButton>
                </div>

                {/* Emergency */}
                <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                  <h3 className="font-serif text-lg font-bold text-red-800 mb-4">
                    Emergência?
                  </h3>
                  <p className="text-red-700 mb-4 text-sm">
                    Em caso de emergência dermatológica, procure imediatamente
                    atendimento médico especializado.
                  </p>
                  <div className="text-sm text-red-600">
                    <p className="font-semibold">SAMU: 192</p>
                    <p className="font-semibold">Bombeiros: 193</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-gradient-olive">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
                Outros Serviços
              </h2>
              <p className="text-xl text-muted-foreground">
                Conheça outros tratamentos especializados em dermatologia
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedServices.map((relatedService) => (
                <ServiceCard
                  key={relatedService.slug}
                  title={relatedService.title}
                  description={relatedService.description}
                  slug={relatedService.slug}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif font-bold mb-6">
              Transforme Sua Pele com Cuidado Especializado
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Agende sua consulta e receba orientações personalizadas com
              profissionalismo, responsabilidade e compromisso com a verdade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppButton
                messageType="consultation"
                variant="outline"
                className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-primary"
              >
                Agendar Consulta
              </WhatsAppButton>
              <Link
                href="/#servicos"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium bg-white/10 border border-white/30 rounded-full hover:bg-white/20 transition-colors duration-200"
              >
                Ver Todos os Serviços
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
