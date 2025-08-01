import {
  Heart,
  Award,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
} from "lucide-react";
import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceCard from "@/components/ServiceCard";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getFeaturedServices } from "@/data/services";

export default function Home() {
  const featuredServices = getFeaturedServices();

  return (
    <div className="min-h-screen bg-gradient-elegant">
      <Nav />

      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl py-20 sm:py-0">
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-6 text-shadow-elegant">
                Dra. Mariana Dalmolin
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-4 font-light">
                Dermatologia Clínica & Estética
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Médica dermatologista (RQE 34184), membro da Sociedade
                Brasileira de Dermatologia. Profissionalismo, responsabilidade e
                compromisso com a verdade. Será um prazer em atendê-lo com
                clareza e empatia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <WhatsAppButton className="text-lg px-8 py-4">
                  Agendar Consulta
                </WhatsAppButton>
                <WhatsAppButton
                  variant="outline"
                  messageType="info"
                  className="text-lg px-8 py-4"
                >
                  Conhecer Serviços
                </WhatsAppButton>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-olive rounded-3xl p-8 shadow-soft overflow-hidden">
                {/* Dr. Mariana's professional photo */}
                <Image
                  src="/retrato.png"
                  alt="Dra. Mariana Dalmolin - Dermatologista"
                  width={500}
                  height={600}
                  className="w-full h-[500px] rounded-2xl object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
              Sobre Dra. Mariana Dalmolin
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Profissionalismo, responsabilidade e compromisso com a verdade em
              dermatologia
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="text-center bg-gradient-warm p-8 rounded-xl shadow-elegant">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                Formação Especializada
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Médica dermatologista com RQE 34184, membro da Sociedade
                Brasileira de Dermatologia, comprometida com a excelência no
                cuidado dermatológico.
              </p>
            </div>

            <div className="text-center bg-gradient-warm p-8 rounded-xl shadow-elegant">
              <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                Abordagem Humanizada
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Atendimento acolhedor, atencioso e educativo. Busco informar com
                clareza e acolher com empatia cada paciente.
              </p>
            </div>

            <div className="text-center bg-gradient-warm p-8 rounded-xl shadow-elegant">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                Compromisso com a Verdade
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Profissionalismo e responsabilidade em cada consulta, sempre
                priorizando o bem-estar e a saúde dos meus pacientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-gradient-olive">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
              Serviços Especializados
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Tratamentos dermatológicos com técnicas avançadas e cuidado
              personalizado
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.description}
                slug={service.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
              Depoimentos dos Pacientes
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A confiança e satisfação dos nossos pacientes são nossa maior
              recompensa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-gradient-warm p-6 rounded-xl shadow-elegant"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="w-5 h-5 text-gold fill-current"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit. Sed do eiusmod tempor incididunt ut labore et dolore
                  magna aliqua.&rdquo;
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-medium text-sm">P{i}</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Paciente {i}</p>
                    <p className="text-sm text-muted-foreground">
                      Tratamento realizado
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Section */}
      <section id="clinica" className="py-20 bg-gradient-elegant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
              Nossa Clínica
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Ambiente acolhedor e equipamentos modernos para seu conforto e
              segurança
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                Estrutura Moderna e Acolhedora
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">
                      Localização Privilegiada
                    </h4>
                    <p className="text-muted-foreground">
                      Endereço da clínica - Cidade, Estado
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">
                      Horários Flexíveis
                    </h4>
                    <p className="text-muted-foreground">
                      Segunda a sexta: 8h às 18h | Sábado: 8h às 12h
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">
                      Equipamentos Modernos
                    </h4>
                    <p className="text-muted-foreground">
                      Tecnologia de ponta para diagnóstico e tratamento
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
              <p className="text-gray-500 text-center">
                Espaço para fotos
                <br />
                da clínica
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-shadow-elegant">
              Entre em Contato
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Será um prazer em atendê-lo. Agende sua consulta e cuide da sua
              pele com excelência
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-medium text-foreground">Telefone</p>
                    <p className="text-muted-foreground">(00) 0000-0000</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-medium text-foreground">E-mail</p>
                    <p className="text-muted-foreground">
                      contato@marinadalmolin.com.br
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary mr-4 mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Endereço</p>
                    <p className="text-muted-foreground">
                      Rua Exemplo, 123
                      <br />
                      Bairro, Cidade - Estado
                      <br />
                      CEP: 00000-000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-warm p-8 rounded-xl shadow-elegant">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                Agende sua Consulta
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Entre em contato conosco através do WhatsApp para agendar sua
                consulta. Será um prazer em atendê-lo com todo cuidado e atenção
                que você merece.
              </p>
              <WhatsAppButton
                messageType="firstTime"
                variant="primary"
                className="w-full text-lg py-4"
              >
                Agendar pelo WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
