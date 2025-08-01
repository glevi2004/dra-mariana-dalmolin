# Dra. Mariana Dalmolin - Website

Website profissional para a Dra. Mariana Dalmolin, médica dermatologista (RQE 34184), membro da Sociedade Brasileira de Dermatologia.

## 🎨 Identidade Visual

### Paleta de Cores

- **Tons elegantes e suaves**: off-white, verde oliva, cinza claro, marrom quente e dourado
- **Cores principais**:
  - Primary: `#8b7355` (marrom quente)
  - Olive: `#9bb076` (verde oliva)
  - Gold: `#efc441` (dourado)
  - Background: `#fafafa` (off-white)

### Tipografia

- **Títulos**: Playfair Display (fonte serifada moderna)
- **Textos**: Inter (fonte sans-serif limpa)
- **Estilo**: Sofisticação com clareza e acessibilidade

### Logotipo

- Monograma estilizado com as letras "DM"
- Minimalista e sofisticado
- Posicionado de forma elegante e coesa

## 🩺 Posicionamento Profissional

- **Especialidade**: Médica dermatologista (RQE 34184)
- **Abordagem**: Profissionalismo, responsabilidade e compromisso com a verdade
- **Tom de comunicação**: Acolhedor, atencioso e educativo
- **Frase característica**: "Será um prazer em atendê-lo"

## 🚀 Tecnologias

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Tipografia**: Google Fonts (Playfair Display + Inter)
- **Ícones**: Lucide React
- **Linguagem**: TypeScript

## 📱 Funcionalidades

- ✅ Design responsivo e elegante
- ✅ Integração com WhatsApp
- ✅ Páginas dinâmicas para serviços
- ✅ Botão flutuante do WhatsApp
- ✅ Navegação suave entre seções
- ✅ SEO otimizado
- ✅ Performance otimizada

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── servicos/[slug]/
│   │   └── page.tsx        # Páginas dinâmicas dos serviços
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Homepage
│   └── globals.css         # Estilos globais
├── components/
│   ├── Nav.tsx             # Navegação
│   ├── Footer.tsx          # Rodapé
│   ├── ServiceCard.tsx     # Card de serviço
│   ├── WhatsAppButton.tsx  # Botão WhatsApp
│   └── WhatsAppFloat.tsx   # Botão flutuante WhatsApp
├── data/
│   └── services.ts         # Dados dos serviços
└── lib/
    └── whatsapp.ts         # Utilitários WhatsApp
```

## 📋 Seções do Website

1. **Hero Section** - Apresentação da Dra. Mariana com espaço para foto profissional
2. **Sobre** - Formação, abordagem humanizada e compromisso profissional
3. **Serviços** - Cards dos tratamentos especializados
4. **Depoimentos** - Feedback dos pacientes
5. **Clínica** - Estrutura e localização
6. **Contato** - Informações e agendamento via WhatsApp

## 🛠️ Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar produção
npm start
```

## 📝 Personalização

### Atualizar Informações da Dra. Mariana

1. **WhatsApp**: Editar `src/lib/whatsapp.ts` com o número real
2. **Serviços**: Modificar `src/data/services.ts` com os tratamentos reais
3. **Imagens**: Adicionar fotos profissionais em `public/`
4. **Contato**: Atualizar informações em `src/app/page.tsx`

### Cores e Estilo

As cores podem ser ajustadas em `tailwind.config.ts` mantendo a elegância e sofisticação da identidade visual.

## 🌟 Características da Marca

- **Atmosfera**: Feminina, confiável, elegante e profissional
- **Público-alvo**: Pessoas que valorizam excelência clínica e cuidado estético
- **Diferencial**: Combinação de profissionalismo médico com atendimento humanizado

---

_Website desenvolvido com foco na excelência, elegância e profissionalismo que caracterizam a Dra. Mariana Dalmolin._
# dra-mariana-dalmolin
